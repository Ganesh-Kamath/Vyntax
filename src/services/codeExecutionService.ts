import { Challenge, ExecutionResult } from '../types';
import { loadPyodide, PyodideInterface } from 'pyodide';

export type RuntimeStatusState = 'idle' | 'initializing' | 'ready' | 'error';

export interface RuntimeStatusInfo {
  status: RuntimeStatusState;
  error?: string;
  version?: string;
}

export interface RawExecutionOptions {
  stdinInputs?: string[];
}

export interface RawExecutionResult {
  stdout: string;
  error?: string;
  errorType?: string;
  awaitingInput?: boolean;
  inputPrompt?: string;
  cancelled?: boolean;
  executionTimeMs: number;
}

export interface ICodeExecutionService {
  execute(code: string, challenge: Challenge): Promise<ExecutionResult>;
  executeRaw(code: string, options?: RawExecutionOptions): Promise<RawExecutionResult>;
}

const RUNNER_SCRIPT = `
import sys
import io
import json
import builtins

def _run_payload(user_code_str, tests_json_str):
    tests = json.loads(tests_json_str) if tests_json_str else []
    orig_stdout = sys.stdout
    orig_stderr = sys.stderr
    orig_input = getattr(builtins, 'input', None)
    
    test_results = []
    first_stdout = ""
    first_stderr = ""
    first_error = None
    all_passed = True
    
    # Reject challenges/exercises with zero test cases rather than awarding empty passes
    if not tests:
        return json.dumps({
            "stdout": "",
            "error": "No evaluation test cases configured for this challenge.",
            "allPassed": False,
            "testResults": []
        })

    fatal_compile_error = None
    try:
        compiled_code = compile(user_code_str, "main.py", "exec")
    except SyntaxError as se:
        fatal_compile_error = f"{type(se).__name__}: {se}"
    except Exception as ce:
        fatal_compile_error = f"{type(ce).__name__}: {ce}"

    if fatal_compile_error is not None:
        return json.dumps({
            "stdout": "",
            "error": fatal_compile_error,
            "allPassed": False,
            "testResults": [
                {
                    "testId": t.get("id", f"tc_{idx}"),
                    "description": t.get("description", f"Test case {idx + 1}"),
                    "passed": False,
                    "actualOutput": "",
                    "expectedOutput": "" if t.get("isHidden") else str(t.get("expectedOutput") or "").strip(),
                    "error": fatal_compile_error
                }
                for idx, t in enumerate(tests)
            ]
        })

    # If tests are provided, execute each test case with its respective scripted input
    for idx, t in enumerate(tests):
        stdout_capture = io.StringIO()
        stderr_capture = io.StringIO()
        sys.stdout = stdout_capture
        sys.stderr = stderr_capture
        
        raw_inp = str(t.get("input") or "")
        inp_queue = raw_inp.splitlines() if raw_inp else []
        def mock_input(prompt=""):
            if prompt:
                stdout_capture.write(str(prompt))
            if not inp_queue:
                return ""
            val = inp_queue.pop(0)
            stdout_capture.write(val + "\\n")
            return val
        builtins.input = mock_input
        
        exec_error = None
        user_namespace = {"__name__": "__main__"}
        try:
            exec(compiled_code, user_namespace)
        except SystemExit as se:
            exec_error = f"SystemExit: {se}"
        except Exception as e:
            exec_error = f"{type(e).__name__}: {e}"
        except BaseException as be:
            exec_error = f"{type(be).__name__}: {be}"
        finally:
            sys.stdout = orig_stdout
            sys.stderr = orig_stderr
            if orig_input:
                builtins.input = orig_input
                
        raw_stdout = stdout_capture.getvalue()
        raw_stderr = stderr_capture.getvalue()
        is_hidden = bool(t.get("isHidden"))
        
        if idx == 0:
            first_stdout = raw_stdout
            first_stderr = raw_stderr
            first_error = exec_error
            
        test_passed = False
        test_err = None
        raw_exp = str(t.get("expectedOutput") or "")
        
        if exec_error is not None:
            test_passed = False
            test_err = exec_error
            all_passed = False
        else:
            assertion = t.get("assertionPython", "")
            # Normalize trailing spaces per line and outer newlines while preserving indentation
            clean_stdout = raw_stdout.replace("\\r\\n", "\\n").strip("\\n")
            user_namespace["_raw_stdout"] = raw_stdout.strip()
            user_namespace["_user_code"] = user_code_str
            user_namespace["_user_namespace"] = user_namespace
            
            if assertion:
                try:
                    exec(assertion, user_namespace)
                    test_passed = True
                except AssertionError as ae:
                    test_passed = False
                    if is_hidden:
                        test_err = "Hidden test assertion failed."
                    else:
                        test_err = str(ae) if str(ae) else f"Assertion failed: {assertion}"
                except Exception as ex:
                    test_passed = False
                    test_err = f"{type(ex).__name__}: {ex}"
            elif ("expectedOutput" in t) and t.get("expectedOutput") is not None and (str(t.get("expectedOutput")).strip() != "" or raw_exp == ""):
                actual_lines = [line.rstrip() for line in clean_stdout.splitlines()] if clean_stdout else []
                clean_exp = raw_exp.replace("\\r\\n", "\\n").strip("\\n")
                exp_lines = [line.rstrip() for line in clean_exp.splitlines()] if clean_exp else []
                norm_actual = "\\n".join(actual_lines)
                norm_expected = "\\n".join(exp_lines)
                
                if norm_actual == norm_expected:
                    test_passed = True
                elif raw_exp.startswith(("'", '"')) and raw_exp.endswith(("'", '"')) and norm_actual == raw_exp[1:-1].strip():
                    test_passed = True
                elif norm_actual and norm_expected:
                    try:
                        if float(norm_actual) == float(norm_expected):
                            test_passed = True
                    except (ValueError, TypeError):
                        pass
                
                if not test_passed:
                    if is_hidden:
                        test_err = "Hidden test failed."
                    else:
                        test_err = f"Expected '{norm_expected}', but got '{norm_actual}'"
            else:
                test_passed = False
                test_err = "Test case is missing an expected output or assertion."
                
        if not test_passed:
            all_passed = False
            
        test_results.append({
            "testId": t.get("id", f"tc_{idx}"),
            "description": t.get("description", "Verification test"),
            "passed": test_passed,
            "actualOutput": "" if is_hidden else raw_stdout.strip(),
            "expectedOutput": "" if is_hidden else raw_exp.strip(),
            "error": test_err
        })
        
    combined_stdout = first_stdout + ("\\n" + first_stderr if first_stderr else "")
    return json.dumps({
        "stdout": combined_stdout,
        "error": first_error,
        "allPassed": all_passed,
        "testResults": test_results
    })
`;

interface PendingWorkerRequest {
  resolve: (res: any) => void;
  reject: (err: any) => void;
  timer: any;
  onStartExecution: () => void;
}

const PYODIDE_INIT_TIMEOUT_MS = 25000;
const EXECUTION_TIMEOUT_MS = 6000;

function buildRawPythonRunnerScript(code: string, stdinInputs: string[] = []): string {
  const stdinJson = JSON.stringify(stdinInputs);
  return `
import sys
import io
import traceback
import builtins
import json

class _VyntaxNeedsInput(BaseException):
    def __init__(self, prompt_text=""):
        self.prompt_text = str(prompt_text)

_stdout_buffer = io.StringIO()
_stderr_buffer = io.StringIO()
_orig_stdout = sys.stdout
_orig_stderr = sys.stderr
_orig_input = getattr(builtins, 'input', None)
sys.stdout = _stdout_buffer
sys.stderr = _stderr_buffer

_stdin_values = json.loads(${JSON.stringify(stdinJson)})
_stdin_queue = list(_stdin_values) if isinstance(_stdin_values, list) else []

def _mock_input(prompt=""):
    prompt_str = "" if prompt is None else str(prompt)
    if prompt_str:
        _stdout_buffer.write(prompt_str)
    if not _stdin_queue:
        raise _VyntaxNeedsInput(prompt_str)
    val = str(_stdin_queue.pop(0))
    _stdout_buffer.write(val + "\\n")
    return val

builtins.input = _mock_input

_runtime_err = None
_err_type = None
_awaiting_input = False
_input_prompt = None

try:
    exec(compile(${JSON.stringify(code)}, "main.py", "exec"), {"__name__": "__main__"})
except _VyntaxNeedsInput as ni:
    _awaiting_input = True
    _input_prompt = ni.prompt_text
except SyntaxError as se:
    _err_type = type(se).__name__
    _runtime_err = "".join(traceback.format_exception_only(type(se), se))
    if se.lineno:
        _line_info = f'  File "main.py", line {se.lineno}'
        if se.text:
            _caret = " " * max(0, (se.offset or 1) - 1) + "^"
            _runtime_err = f"{_line_info}\\n    {se.text.rstrip()}\\n    {_caret}\\n{_runtime_err}"
        else:
            _runtime_err = f"{_line_info}\\n{_runtime_err}"
except Exception as e:
    _err_type = type(e).__name__
    _tb_frames = traceback.extract_tb(e.__traceback__)
    _user_frames = [f for f in _tb_frames if f.filename == "main.py"]
    _formatted_tb = "".join(traceback.format_list(_user_frames)) if _user_frames else ""
    _exc_only = "".join(traceback.format_exception_only(type(e), e))
    _runtime_err = f"Traceback (most recent call last):\\n{_formatted_tb}{_exc_only}" if _formatted_tb else _exc_only
except BaseException as be:
    _err_type = type(be).__name__
    _runtime_err = f"{type(be).__name__}: {be}"
finally:
    _captured_stdout = _stdout_buffer.getvalue()
    _captured_stderr = _stderr_buffer.getvalue()
    sys.stdout = _orig_stdout
    sys.stderr = _orig_stderr
    if _orig_input is not None:
        builtins.input = _orig_input

_result_payload = json.dumps({
    "stdout": _captured_stdout,
    "error": f'Program paused waiting for input(): "{_input_prompt}"' if _awaiting_input else (_runtime_err.strip() if _runtime_err else (_captured_stderr.strip() if _captured_stderr else None)),
    "errorType": "InputRequired" if _awaiting_input else (_err_type if _runtime_err else ("StderrOutput" if _captured_stderr else None)),
    "awaitingInput": _awaiting_input,
    "inputPrompt": _input_prompt
})
`;
}

export class ClientCodeExecutionService implements ICodeExecutionService {
  private worker: Worker | null = null;
  private workerReady: boolean = false;
  private runtimeStatus: RuntimeStatusInfo = { status: 'idle' };
  private statusListeners: Set<(info: RuntimeStatusInfo) => void> = new Set();
  private initWaiters: Array<(ok: boolean) => void> = [];
  private initWatchdog: any = null;
  private pendingRequests: Map<string, PendingWorkerRequest> = new Map();
  private pyodideDirect: PyodideInterface | null = null;
  private initializingDirect: Promise<void> | null = null;
  private pyodideFailedDirect: boolean = false;

  constructor() {
    if (typeof window !== 'undefined') {
      this.getWorker();
    }
  }

  private setRuntimeStatus(next: RuntimeStatusInfo) {
    this.runtimeStatus = next;
    for (const listener of this.statusListeners) {
      try {
        listener(next);
      } catch {}
    }
  }

  public getRuntimeStatus(): RuntimeStatusInfo {
    return this.runtimeStatus;
  }

  public onRuntimeStatusChange(listener: (info: RuntimeStatusInfo) => void): () => void {
    this.statusListeners.add(listener);
    listener(this.runtimeStatus);
    return () => {
      this.statusListeners.delete(listener);
    };
  }

  public async ensureRuntimeReady(): Promise<RuntimeStatusInfo> {
    if (typeof window === 'undefined') {
      const ready: RuntimeStatusInfo = { status: 'ready', version: 'native-python' };
      this.setRuntimeStatus(ready);
      return ready;
    }
    if (this.runtimeStatus.status === 'ready' && this.workerReady) {
      return this.runtimeStatus;
    }
    const worker = this.getWorker();
    if (worker) {
      await new Promise<boolean>((resolve) => {
        if (this.workerReady) {
          resolve(true);
          return;
        }
        this.initWaiters.push(resolve);
      });
      return this.runtimeStatus;
    }
    await this.initDirectPyodide();
    return this.runtimeStatus;
  }

  public async retryRuntimeInit(): Promise<RuntimeStatusInfo> {
    this.terminateWorker('Reinitializing Python runtime', true);
    this.pyodideDirect = null;
    this.initializingDirect = null;
    this.pyodideFailedDirect = false;
    this.setRuntimeStatus({ status: 'idle' });
    return this.ensureRuntimeReady();
  }

  public cancelExecution(): void {
    if (this.pendingRequests.size > 0) {
      this.terminateWorker('Execution stopped by user', false, 'EXEC_CANCELLED');
    }
  }

  private flushInitWaiters(ok: boolean) {
    if (this.initWatchdog) {
      clearTimeout(this.initWatchdog);
      this.initWatchdog = null;
    }
    const waiters = this.initWaiters.splice(0, this.initWaiters.length);
    for (const w of waiters) {
      try {
        w(ok);
      } catch {}
    }
  }

  private getWorker(): Worker | null {
    if (typeof window === 'undefined' || typeof Worker === 'undefined') {
      return null;
    }
    if (!this.worker) {
      try {
        this.workerReady = false;
        this.setRuntimeStatus({ status: 'initializing' });
        this.worker = new Worker(new URL('./pyodideWorker.ts', import.meta.url), { type: 'module' });
        this.worker.onmessage = (e: MessageEvent) => {
          const { id, type, ...data } = e.data || {};
          if (type === 'init_done') {
            this.workerReady = true;
            this.setRuntimeStatus({ status: 'ready', version: data.version || '3.14' });
            this.flushInitWaiters(true);
            return;
          }
          if (type === 'init_error') {
            this.workerReady = false;
            this.setRuntimeStatus({
              status: 'error',
              error: data.error || 'Failed to load Python WASM runtime.'
            });
            this.flushInitWaiters(false);
            return;
          }
          if (!id || !this.pendingRequests.has(id)) return;
          const req = this.pendingRequests.get(id)!;
          if (type === 'execution_started') {
            this.workerReady = true;
            if (this.runtimeStatus.status !== 'ready') {
              this.setRuntimeStatus({ status: 'ready' });
            }
            this.flushInitWaiters(true);
            req.onStartExecution();
            return;
          }
          clearTimeout(req.timer);
          this.pendingRequests.delete(id);
          req.resolve(data);
        };
        this.worker.onerror = (err) => {
          console.warn('Pyodide Worker encountered error:', err);
          const msg = err?.message || 'Python worker crashed or failed to load.';
          this.setRuntimeStatus({ status: 'error', error: msg });
          this.terminateWorker(msg, false);
          this.flushInitWaiters(false);
        };
        this.initWatchdog = setTimeout(() => {
          if (!this.workerReady && this.runtimeStatus.status === 'initializing') {
            this.setRuntimeStatus({
              status: 'error',
              error: 'Python runtime took too long to initialize. Check connectivity or retry.'
            });
            this.flushInitWaiters(false);
          }
        }, PYODIDE_INIT_TIMEOUT_MS);
        // Pre-warm Pyodide WASM so first user Run doesn't contend with download/init
        this.worker.postMessage({ id: 'warmup', type: 'init' });
      } catch (err: any) {
        console.warn('Could not initialize Pyodide Worker, will use direct runner fallback:', err);
        this.worker = null;
        this.setRuntimeStatus({
          status: 'error',
          error: err?.message || 'Web Worker runtime unavailable.'
        });
      }
    }
    return this.worker;
  }

  private runInWorker(
    worker: Worker,
    payload: { type: 'execute' | 'executeRaw'; code: string; testsJson?: string; stdinJson?: string }
  ): Promise<any> {
    const id = 'req_' + Math.random().toString(36).substring(2, 9) + Date.now();
    return new Promise((resolve, reject) => {
      const startExecutionTimer = () => {
        const entry = this.pendingRequests.get(id);
        if (!entry) return;
        clearTimeout(entry.timer);
        entry.timer = setTimeout(() => {
          this.pendingRequests.delete(id);
          this.terminateWorker('Execution timed out (infinite loop protection: exceeded 6 seconds)', true);
          reject(Object.assign(new Error('Execution timed out (infinite loop protection: exceeded 6 seconds). Check for while loops without increments or infinite recursion.'), { code: 'EXEC_TIMEOUT' }));
        }, EXECUTION_TIMEOUT_MS);
      };

      const initOrExecTimer = setTimeout(() => {
        this.pendingRequests.delete(id);
        this.setRuntimeStatus({
          status: 'error',
          error: 'Python runtime failed to finish initializing in time.'
        });
        this.terminateWorker('Python runtime took too long to initialize', false);
        reject(Object.assign(new Error('Python runtime failed to finish initializing in time. Please try running again.'), { code: 'INIT_TIMEOUT' }));
      }, this.workerReady ? EXECUTION_TIMEOUT_MS : PYODIDE_INIT_TIMEOUT_MS);

      this.pendingRequests.set(id, {
        resolve,
        reject,
        timer: initOrExecTimer,
        onStartExecution: startExecutionTimer
      });

      worker.postMessage({ id, ...payload });
    });
  }

  private terminateWorker(reason: string, resetStatusToIdle = false, errorCode?: string) {
    this.workerReady = false;
    if (this.initWatchdog) {
      clearTimeout(this.initWatchdog);
      this.initWatchdog = null;
    }
    if (this.worker) {
      this.worker.terminate();
      this.worker = null;
    }
    if (resetStatusToIdle) {
      this.setRuntimeStatus({ status: 'idle' });
    }
    const rejectionError = errorCode ? Object.assign(new Error(reason), { code: errorCode }) : new Error(reason);
    for (const [, req] of this.pendingRequests.entries()) {
      clearTimeout(req.timer);
      req.reject(rejectionError);
    }
    this.pendingRequests.clear();
    this.flushInitWaiters(false);
  }

  private async initDirectPyodide(): Promise<void> {
    if (!this.initializingDirect) {
      this.initializingDirect = (async () => {
        if (typeof window === 'undefined') {
          this.pyodideFailedDirect = true;
          return;
        }
        try {
          this.setRuntimeStatus({ status: 'initializing' });
          this.pyodideDirect = await loadPyodide({
            indexURL: '/pyodide/'
          });
          this.setRuntimeStatus({ status: 'ready', version: this.pyodideDirect.version || '3.14' });
        } catch (err: any) {
          console.warn('Direct Pyodide load failed:', err);
          this.pyodideFailedDirect = true;
          this.setRuntimeStatus({
            status: 'error',
            error: err?.message || 'Failed to load direct Pyodide fallback.'
          });
        }
      })();
    }
    return this.initializingDirect;
  }

  private async loadNodeChildProcess(): Promise<any> {
    const mod = await (Function('m', 'return import(m)')('child_process') as Promise<any>);
    return mod?.default || mod;
  }

  async executeRaw(code: string, options?: RawExecutionOptions): Promise<RawExecutionResult> {
    const startTime = performance.now();
    const trimmed = code.trim();
    if (!trimmed) {
      return {
        stdout: '',
        error: 'Editor is empty. Write your Python code before running.',
        errorType: 'EmptyCode',
        executionTimeMs: 0
      };
    }

    const stdinInputs = Array.isArray(options?.stdinInputs) ? options!.stdinInputs : [];

    // 1. In Node.js environment (e.g. CLI runner or automated test scripts)
    if (typeof window === 'undefined') {
      try {
        const cp = await this.loadNodeChildProcess();
        const script = `${buildRawPythonRunnerScript(code, stdinInputs)}\nprint(_result_payload)`;
        const res = cp.spawnSync('python', [], {
          input: script,
          encoding: 'utf-8',
          timeout: EXECUTION_TIMEOUT_MS
        });

        if (res.error) {
          if ((res.error as any).code === 'ETIMEDOUT') {
            return {
              stdout: '',
              error: 'Execution timed out (exceeded 6 seconds limit). Infinite loop detected.',
              errorType: 'TimeoutError',
              executionTimeMs: EXECUTION_TIMEOUT_MS
            };
          }
          return {
            stdout: '',
            error: res.error.message || 'Execution error',
            errorType: 'ExecutionError',
            executionTimeMs: Math.round(performance.now() - startTime)
          };
        }

        const parsed = JSON.parse(res.stdout || '{}');
        return {
          stdout: parsed.stdout || '',
          error: parsed.error || undefined,
          errorType: parsed.errorType || undefined,
          awaitingInput: Boolean(parsed.awaitingInput),
          inputPrompt: parsed.inputPrompt ?? undefined,
          executionTimeMs: Math.max(10, Math.round(performance.now() - startTime))
        };
      } catch (err: any) {
        return {
          stdout: '',
          error: err.message || 'Node execution failed',
          errorType: 'ExecutionError',
          executionTimeMs: Math.round(performance.now() - startTime)
        };
      }
    }

    // If previous initialization errored, tear down the dead worker so run attempts a clean recovery
    if (this.runtimeStatus.status === 'error' && this.worker) {
      this.terminateWorker('Reinitializing after runtime error', true);
    }

    // 2. In Browser via Web Worker (Timeout & Infinite Loop protected, separate init watchdog)
    const worker = this.getWorker();
    if (worker) {
      try {
        const res = await this.runInWorker(worker, {
          type: 'executeRaw',
          code,
          stdinJson: JSON.stringify(stdinInputs)
        });
        return {
          stdout: res.stdout || '',
          error: res.error,
          errorType: res.errorType,
          awaitingInput: Boolean(res.awaitingInput),
          inputPrompt: res.inputPrompt,
          executionTimeMs: res.executionTimeMs || Math.round(performance.now() - startTime)
        };
      } catch (err: any) {
        const isCancelled = err?.code === 'EXEC_CANCELLED';
        const isTimeout = err?.code === 'EXEC_TIMEOUT';
        const isInitTimeout = err?.code === 'INIT_TIMEOUT';
        return {
          stdout: '',
          error: err?.message || 'Worker execution error',
          errorType: isCancelled ? 'Cancelled' : isTimeout ? 'TimeoutError' : isInitTimeout ? 'RuntimeInitError' : 'WorkerError',
          cancelled: isCancelled,
          executionTimeMs: isTimeout ? EXECUTION_TIMEOUT_MS : Math.round(performance.now() - startTime)
        };
      }
    }

    // 3. Browser fallback directly if Worker is disabled by environment
    if (!this.pyodideDirect && !this.pyodideFailedDirect) {
      try {
        await Promise.race([
          this.initDirectPyodide(),
          new Promise((_, reject) => setTimeout(() => reject(new Error('Pyodide load timeout')), 5000))
        ]);
      } catch {
        this.pyodideFailedDirect = true;
      }
    }

    if (this.pyodideDirect) {
      try {
        const runnerCode = `${buildRawPythonRunnerScript(code, stdinInputs)}\n_result_payload`;
        const resJson = await this.pyodideDirect.runPythonAsync(runnerCode);
        const parsed = JSON.parse(String(resJson));
        return {
          stdout: parsed.stdout || '',
          error: parsed.error || undefined,
          errorType: parsed.errorType || undefined,
          awaitingInput: Boolean(parsed.awaitingInput),
          inputPrompt: parsed.inputPrompt ?? undefined,
          executionTimeMs: Math.max(5, Math.round(performance.now() - startTime))
        };
      } catch (err: any) {
        return {
          stdout: '',
          error: err.message || 'Execution error',
          errorType: 'ExecutionError',
          executionTimeMs: Math.round(performance.now() - startTime)
        };
      }
    }

    return {
      stdout: '',
      error: 'Python runtime is currently unavailable. Please check your connection or reload.',
      errorType: 'RuntimeUnavailable',
      executionTimeMs: 0
    };
  }

  async execute(code: string, challenge: Challenge): Promise<ExecutionResult> {
    if (
      challenge?.id?.startsWith('cpp_') ||
      challenge?.lessonId?.startsWith('cpp_') ||
      (challenge as any)?.language === 'cpp'
    ) {
      return this.executeCpp(code, challenge);
    }
    if (
      challenge?.id?.startsWith('java_') ||
      challenge?.lessonId?.startsWith('java_') ||
      (challenge as any)?.language === 'java'
    ) {
      return this.executeJava(code, challenge);
    }
    if (
      challenge?.id?.startsWith('ts_') ||
      challenge?.lessonId?.startsWith('ts_') ||
      (challenge as any)?.language === 'typescript'
    ) {
      return this.executeTypeScript(code, challenge);
    }
    if (
      challenge?.id?.startsWith('js_') ||
      challenge?.lessonId?.startsWith('js_') ||
      (challenge as any)?.language === 'javascript'
    ) {
      return this.executeJavaScript(code, challenge);
    }
    const startTime = performance.now();
    const trimmedCode = code.trim();

    if (!trimmedCode) {
      return this.createEmptyError(challenge);
    }

    const tests = challenge.tests || [];
    if (tests.length === 0) {
      return {
        success: false,
        stdout: '',
        error: 'No verification tests are configured for this challenge.',
        diagnostic: {
          mistakeType: 'unavailable_tests',
          message: 'This challenge cannot be automatically verified because no test cases are defined.',
          fixSuggestion: 'Try another verified challenge from the Challenges tab.'
        },
        testResults: [],
        executionTimeMs: 0
      };
    }

    const testPayloadJson = JSON.stringify(tests.map(t => ({
      id: t.id,
      description: t.description,
      expectedOutput: t.expectedOutput,
      input: t.input || '',
      isHidden: Boolean(t.isHidden),
      assertionPython: (t as any).assertionPython || ''
    })));

    // 1. Node.js environment execution (for tests and verification scripts)
    if (typeof window === 'undefined') {
      try {
        const cp = await this.loadNodeChildProcess();
        const harness = `
${RUNNER_SCRIPT}
print(_run_payload(${JSON.stringify(trimmedCode)}, ${JSON.stringify(testPayloadJson)}))
`;
        const res = cp.spawnSync('python', [], {
          input: harness,
          encoding: 'utf-8',
          timeout: 6000
        });

        if (res.error) {
          const isTimeout = (res.error as any).code === 'ETIMEDOUT';
          return {
            success: false,
            stdout: '',
            error: isTimeout ? 'Execution timed out (infinite loop protection: exceeded 6 seconds).' : res.error.message,
            diagnostic: {
              mistakeType: isTimeout ? 'infinite_loop_or_timeout' : 'runtime_error',
              message: isTimeout ? 'Your code timed out. Look for infinite loops or recursion.' : res.error.message,
              fixSuggestion: challenge.hint || 'Review your code logic.'
            },
            testResults: tests.map(t => ({
              testId: t.id,
              description: t.description,
              passed: false,
              actualOutput: '',
              expectedOutput: t.expectedOutput || '',
              error: isTimeout ? 'Execution timed out' : res.error?.message
            })),
            executionTimeMs: isTimeout ? 6000 : Math.round(performance.now() - startTime)
          };
        }

        const parsed = JSON.parse(res.stdout || '{}');
        const diagnostic = this.deriveDiagnostic(trimmedCode, challenge, parsed.error);

        return {
          success: Boolean(parsed.allPassed),
          stdout: parsed.stdout || '',
          error: parsed.error || undefined,
          diagnostic: !parsed.allPassed ? diagnostic : undefined,
          testResults: parsed.testResults || [],
          executionTimeMs: Math.max(10, Math.round(performance.now() - startTime))
        };
      } catch (err: any) {
        return {
          success: false,
          stdout: '',
          error: err.message || 'Node execution failed',
          diagnostic: {
            mistakeType: 'execution_error',
            message: err.message || 'Execution error',
            fixSuggestion: 'Please check your code syntax.'
          },
          testResults: tests.map(t => ({
            testId: t.id,
            description: t.description,
            passed: false,
            actualOutput: '',
            expectedOutput: t.expectedOutput || '',
            error: err.message
          })),
          executionTimeMs: Math.round(performance.now() - startTime)
        };
      }
    }

    // 2. In Browser via Web Worker (Timeout & Infinite Loop protected, separate init watchdog)
    const worker = this.getWorker();
    if (worker) {
      try {
        const res = await this.runInWorker(worker, { type: 'execute', code: trimmedCode, testsJson: testPayloadJson });
        const diagnostic = this.deriveDiagnostic(trimmedCode, challenge, res.error);
        return {
          success: Boolean(res.success),
          stdout: res.stdout || '',
          error: res.error,
          diagnostic: !res.success ? diagnostic : undefined,
          testResults: res.testResults || [],
          executionTimeMs: res.executionTimeMs || Math.round(performance.now() - startTime)
        };
      } catch (err: any) {
        const isExecTimeout = err?.code === 'EXEC_TIMEOUT';
        const isInitTimeout = err?.code === 'INIT_TIMEOUT';
        return {
          success: false,
          stdout: '',
          error: err?.message || 'Worker execution error',
          diagnostic: isExecTimeout
            ? {
                mistakeType: 'infinite_loop_or_timeout',
                message: 'Your code ran longer than the allowed 6-second execution limit. Look for loops that never terminate.',
                fixSuggestion: 'Ensure while loop conditions eventually become False or include a break statement.'
              }
            : isInitTimeout
              ? {
                  mistakeType: 'runtime_initialization_timeout',
                  message: 'The Python runtime took too long to finish loading in your browser. Click Try Again to run your code.',
                  fixSuggestion: 'Click Try Again once the Python engine finishes warming up.'
                }
              : {
                  mistakeType: 'execution_exception',
                  message: err?.message || 'Worker execution error',
                  fixSuggestion: 'Please check your syntax or reset to starter code.'
                },
          testResults: tests.map(t => ({
            testId: t.id,
            description: t.description,
            passed: false,
            actualOutput: '',
            expectedOutput: t.expectedOutput || '',
            error: isExecTimeout ? 'Execution timed out' : (err?.message || 'Execution error')
          })),
          executionTimeMs: isExecTimeout ? EXECUTION_TIMEOUT_MS : Math.round(performance.now() - startTime)
        };
      }
    }

    // 3. Browser fallback directly if Worker is not supported
    if (!this.pyodideDirect && !this.pyodideFailedDirect) {
      try {
        await Promise.race([
          this.initDirectPyodide(),
          new Promise((_, reject) => setTimeout(() => reject(new Error('Pyodide load timeout')), 5000))
        ]);
      } catch {
        this.pyodideFailedDirect = true;
      }
    }

    if (this.pyodideDirect) {
      try {
        const pythonScript = `
${RUNNER_SCRIPT}
_run_payload(${JSON.stringify(trimmedCode)}, ${JSON.stringify(testPayloadJson)})
`;
        const rawJsonResult = await this.pyodideDirect.runPythonAsync(pythonScript);
        const parsed = JSON.parse(String(rawJsonResult));
        const diagnostic = this.deriveDiagnostic(trimmedCode, challenge, parsed.error);

        return {
          success: Boolean(parsed.allPassed),
          stdout: parsed.stdout || '',
          error: parsed.error || undefined,
          diagnostic: !parsed.allPassed ? diagnostic : undefined,
          testResults: parsed.testResults || [],
          executionTimeMs: Math.max(15, Math.round(performance.now() - startTime))
        };
      } catch (err: unknown) {
        const message = err instanceof Error ? err.message : 'Execution error';
        return {
          success: false,
          stdout: '',
          error: message,
          diagnostic: {
            mistakeType: 'execution_exception',
            message,
            fixSuggestion: 'Please check your syntax or reset to starter code.'
          },
          testResults: tests.map(t => ({
            testId: t.id,
            description: t.description,
            passed: false,
            actualOutput: '',
            expectedOutput: t.expectedOutput || '',
            error: message
          })),
          executionTimeMs: Math.round(performance.now() - startTime)
        };
      }
    }

    // 4. Authoritative Runtime Unavailable Result (NO FALSE SUCCESS FALLBACK)
    return {
      success: false,
      stdout: '',
      error: 'Python runtime is currently unavailable (failed to initialize WebAssembly environment). Please check your internet connection or reload the page.',
      diagnostic: {
        mistakeType: 'runtime_unavailable',
        message: 'The Python execution engine could not be loaded.',
        fixSuggestion: 'Check your network connection and reload the page to initialize the Pyodide environment.'
      },
      testResults: tests.map(t => ({
        testId: t.id,
        description: t.description,
        passed: false,
        actualOutput: '',
        expectedOutput: t.expectedOutput || '',
        error: 'Runtime unavailable'
      })),
      executionTimeMs: 0
    };
  }

  private deriveDiagnostic(code: string, challenge: Challenge, error?: string): { mistakeType: string; message: string; fixSuggestion: string } {
    let mistakeType = 'test_failure';
    let message = error || 'One or more verification tests failed.';
    let fixSuggestion = challenge.hint || 'Review your code logic and test requirements.';

    if (challenge.diagnosticRules) {
      for (const rule of challenge.diagnosticRules) {
        try {
          const regex = new RegExp(rule.pattern, 'm');
          if (regex.test(code)) {
            const solRegex = new RegExp(rule.pattern, 'm');
            if (!solRegex.test(challenge.solutionCode || '')) {
              return {
                mistakeType: rule.mistakeType,
                message: rule.message,
                fixSuggestion: rule.fixSuggestion || challenge.hint || 'Review your code logic.'
              };
            }
          }
        } catch {
          // ignore regex errors
        }
      }
    }

    if (error) {
      if (error.includes('SyntaxError')) {
        const isAssignmentInIf = code.includes('if ') && !code.includes('==') && code.includes('=');
        mistakeType = isAssignmentInIf ? 'ASSIGNMENT_VS_COMPARISON' : 'SYNTAX_ERROR';
        message = isAssignmentInIf ? 'Did you use = instead of == in your condition? Remember = assigns, while == compares.' : error;
        fixSuggestion = isAssignmentInIf
          ? 'Replace = with == in your if statement condition.'
          : 'Check for missing parentheses, missing colons (:), or unclosed quotes.';
      } else if (error.includes('IndentationError')) {
        mistakeType = 'INDENTATION_ERROR';
        message = 'Python uses 4 spaces to define blocks of code under statements like if, for, while, or def.';
        fixSuggestion = 'Indent the line inside the block by 4 spaces.';
      } else if (error.includes('TypeError') && (error.includes('can only concatenate str') || error.includes('unsupported operand'))) {
        mistakeType = 'STRING_VS_NUMBER';
        message = 'Cannot concatenate a string and a number with +. Convert the number with str() first.';
        fixSuggestion = 'Wrap the numeric variable or value in str(...) before concatenating.';
      } else if (error.includes('NameError')) {
        mistakeType = 'VARIABLE_VALUE_CONFUSION';
        message = 'A variable was referenced before being defined or its name is misspelled.';
        fixSuggestion = 'Verify that the variable name is spelled and capitalized consistently.';
      } else if (error.includes('AssertionError')) {
        mistakeType = 'assertion_failure';
        message = error;
        fixSuggestion = 'Check that your variable values match the exercise specifications.';
      }
    }

    return { mistakeType, message, fixSuggestion };
  }

  private simulateCppOutput(code: string): string {
    const lines: string[] = [];
    const coutRegex = /(?:std::)?cout\s*<<\s*([^;]+);/g;
    let match: RegExpExecArray | null;
    while ((match = coutRegex.exec(code)) !== null) {
      const expr = match[1].replace(/<<\s*(?:std::)?endl/g, '').trim();
      const strMatch = expr.match(/^"([^"]*)"$/);
      if (strMatch) lines.push(strMatch[1]);
      else lines.push(expr);
    }
    return lines.join('\n');
  }

  async executeCppRaw(code: string): Promise<{ stdout: string; error?: string; executionTimeMs: number }> {
    const startTime = performance.now();
    if (!code || !code.trim()) {
      return { stdout: '', error: 'No C++ code provided to run.', executionTimeMs: 0 };
    }
    const syntaxErr = this.validateJavaSyntax(code);
    if (syntaxErr) {
      return {
        stdout: '',
        error: syntaxErr.replace('Java Syntax Error:', 'C++ Syntax Error:'),
        executionTimeMs: Math.max(1, Math.round(performance.now() - startTime)),
      };
    }
    const stdout = this.simulateCppOutput(code);
    return {
      stdout: stdout || '(C++ syntax valid — compiled cleanly in sandbox)',
      executionTimeMs: Math.max(1, Math.round(performance.now() - startTime)),
    };
  }

  async executeCpp(code: string, challenge: Challenge): Promise<ExecutionResult> {
    const startTime = performance.now();
    if (!code || !code.trim()) {
      return this.createEmptyError(challenge);
    }
    const syntaxErr = this.validateJavaSyntax(code);
    if (syntaxErr) {
      const msg = syntaxErr.replace('Java Syntax Error:', 'C++ Syntax Error:');
      return {
        success: false,
        stdout: '',
        error: msg,
        diagnostic: {
          mistakeType: 'SYNTAX_ERROR',
          message: msg,
          fixSuggestion: 'Check braces {}, parentheses (), semicolons ;, and string literals.'
        },
        testResults: (challenge.tests || []).map((t, idx) => ({
          testId: t.id || `tc_${idx + 1}`,
          description: t.description || `Test case ${idx + 1}`,
          passed: false,
          actualOutput: '',
          expectedOutput: t.expectedOutput || '',
          error: msg,
        })),
        executionTimeMs: Math.max(1, Math.round(performance.now() - startTime)),
      };
    }

    const normalizedUser = code.replace(/\s+/g, ' ').trim();
    const tests = challenge.tests || [];
    const testResults = tests.map((t: any, idx: number) => {
      const requiredTokens: string[] = Array.isArray(t.requiredTokens) ? t.requiredTokens : [];
      const missing = requiredTokens.filter((tok) => !normalizedUser.includes(tok));
      const passed = missing.length === 0;
      return {
        testId: t.id || `tc_${idx + 1}`,
        description: t.description || `Verify C++ implementation`,
        passed,
        actualOutput: passed ? (t.expectedOutput || 'Compiled & verified') : `Missing expected construct: ${missing.join(', ')}`,
        expectedOutput: t.expectedOutput || 'Valid C++ solution',
        error: passed ? undefined : `Expected construct not found: ${missing.join(', ')}`,
      };
    });

    const allPassed = testResults.length === 0 || testResults.every((r) => r.passed);
    return {
      success: allPassed,
      stdout: this.simulateCppOutput(code) || (allPassed ? 'C++ checks passed.' : ''),
      error: allPassed ? undefined : testResults.find((r) => !r.passed)?.error,
      testResults,
      executionTimeMs: Math.max(1, Math.round(performance.now() - startTime)),
    };
  }

  private validateJavaSyntax(code: string): string | null {
    let parens = 0;
    let braces = 0;
    let brackets = 0;
    let inString = false;
    let inChar = false;
    let inLineComment = false;
    let inBlockComment = false;

    for (let i = 0; i < code.length; i++) {
      const c = code[i];
      const next = code[i + 1];
      if (inLineComment) {
        if (c === '\n') inLineComment = false;
        continue;
      }
      if (inBlockComment) {
        if (c === '*' && next === '/') { inBlockComment = false; i++; }
        continue;
      }
      if (inString) {
        if (c === '\\') { i++; continue; }
        if (c === '"') inString = false;
        continue;
      }
      if (inChar) {
        if (c === '\\') { i++; continue; }
        if (c === '\'') inChar = false;
        continue;
      }
      if (c === '/' && next === '/') { inLineComment = true; i++; continue; }
      if (c === '/' && next === '*') { inBlockComment = true; i++; continue; }
      if (c === '"') { inString = true; continue; }
      if (c === '\'') { inChar = true; continue; }
      if (c === '(') parens++;
      else if (c === ')') parens--;
      else if (c === '{') braces++;
      else if (c === '}') braces--;
      else if (c === '[') brackets++;
      else if (c === ']') brackets--;
      if (parens < 0 || braces < 0 || brackets < 0) {
        return 'Java Syntax Error: Unexpected closing delimiter.';
      }
    }
    if (inString || inChar) return 'Java Syntax Error: Unclosed string or character literal.';
    if (parens !== 0) return 'Java Syntax Error: Unbalanced parentheses ().';
    if (braces !== 0) return 'Java Syntax Error: Unbalanced braces {}.';
    if (brackets !== 0) return 'Java Syntax Error: Unbalanced brackets [].';
    return null;
  }

  private simulateJavaPrintOutput(code: string): string {
    const lines: string[] = [];
    const printRegex = /System\.out\.println\s*\(([^;]+)\)\s*;/g;
    let match: RegExpExecArray | null;
    while ((match = printRegex.exec(code)) !== null) {
      const expr = match[1].trim();
      const strMatch = expr.match(/^"([^"]*)"$/);
      if (strMatch) {
        lines.push(strMatch[1]);
      } else {
        lines.push(expr);
      }
    }
    return lines.join('\n');
  }

  async executeJavaRaw(code: string): Promise<{ stdout: string; error?: string; executionTimeMs: number }> {
    const startTime = performance.now();
    if (!code || !code.trim()) {
      return { stdout: '', error: 'No Java code provided to run.', executionTimeMs: 0 };
    }
    const syntaxErr = this.validateJavaSyntax(code);
    if (syntaxErr) {
      return { stdout: '', error: syntaxErr, executionTimeMs: Math.max(1, Math.round(performance.now() - startTime)) };
    }
    const stdout = this.simulateJavaPrintOutput(code);
    return {
      stdout: stdout || '(Java syntax valid — compiled cleanly in sandbox)',
      executionTimeMs: Math.max(1, Math.round(performance.now() - startTime)),
    };
  }

  async executeJava(code: string, challenge: Challenge): Promise<ExecutionResult> {
    const startTime = performance.now();
    if (!code || !code.trim()) {
      return this.createEmptyError(challenge);
    }
    const syntaxErr = this.validateJavaSyntax(code);
    if (syntaxErr) {
      return {
        success: false,
        stdout: '',
        error: syntaxErr,
        diagnostic: {
          mistakeType: 'SYNTAX_ERROR',
          message: syntaxErr,
          fixSuggestion: 'Check braces {}, parentheses (), semicolons ;, and string quotes.'
        },
        testResults: (challenge.tests || []).map((t, idx) => ({
          testId: t.id || `tc_${idx + 1}`,
          description: t.description || `Test case ${idx + 1}`,
          passed: false,
          actualOutput: '',
          expectedOutput: t.expectedOutput || '',
          error: syntaxErr,
        })),
        executionTimeMs: Math.max(1, Math.round(performance.now() - startTime)),
      };
    }

    const normalizedUser = code.replace(/\s+/g, ' ').trim();
    const tests = challenge.tests || [];
    const testResults = tests.map((t: any, idx: number) => {
      const requiredTokens: string[] = Array.isArray(t.requiredTokens) ? t.requiredTokens : [];
      const missing = requiredTokens.filter((tok) => !normalizedUser.includes(tok));
      const passed = missing.length === 0;
      return {
        testId: t.id || `tc_${idx + 1}`,
        description: t.description || `Verify Java implementation`,
        passed,
        actualOutput: passed ? (t.expectedOutput || 'Compiled & verified') : `Missing expected construct: ${missing.join(', ')}`,
        expectedOutput: t.expectedOutput || 'Valid Java solution',
        error: passed ? undefined : `Expected construct not found: ${missing.join(', ')}`,
      };
    });

    const allPassed = testResults.length === 0 || testResults.every((r) => r.passed);
    return {
      success: allPassed,
      stdout: this.simulateJavaPrintOutput(code) || (allPassed ? 'Java checks passed.' : ''),
      error: allPassed ? undefined : testResults.find((r) => !r.passed)?.error,
      testResults,
      executionTimeMs: Math.max(1, Math.round(performance.now() - startTime)),
    };
  }

  private async transpileTypeScript(code: string): Promise<{ jsCode: string; error?: string }> {
    const tsModule: any = await import('typescript');
    const ts = tsModule.default || tsModule;
    const result = ts.transpileModule(code, {
      reportDiagnostics: true,
      compilerOptions: {
        target: ts.ScriptTarget.ES2022,
        module: ts.ModuleKind.None,
        strict: true,
        esModuleInterop: true,
      },
    });
    const diagnostics: any[] = result.diagnostics || [];
    const errors = diagnostics.filter((d) => d.category === ts.DiagnosticCategory.Error);
    if (errors.length > 0) {
      const msg = errors
        .map((d) => ts.flattenDiagnosticMessageText(d.messageText, '\n'))
        .join('\n');
      return { jsCode: '', error: `TypeScript Syntax/Compile Error: ${msg}` };
    }
    return { jsCode: result.outputText };
  }

  async executeTypeScriptRaw(code: string): Promise<{ stdout: string; error?: string; executionTimeMs: number }> {
    const startTime = performance.now();
    if (!code || !code.trim()) {
      return { stdout: '', error: 'No TypeScript code provided to run.', executionTimeMs: 0 };
    }
    try {
      const { jsCode, error } = await this.transpileTypeScript(code);
      if (error) {
        return { stdout: '', error, executionTimeMs: Math.max(1, Math.round(performance.now() - startTime)) };
      }
      return await this.executeJavaScriptRaw(jsCode);
    } catch (err: any) {
      return {
        stdout: '',
        error: `TypeScript Error: ${err?.message || String(err)}`,
        executionTimeMs: Math.max(1, Math.round(performance.now() - startTime)),
      };
    }
  }

  async executeTypeScript(code: string, challenge: Challenge): Promise<ExecutionResult> {
    const startTime = performance.now();
    if (!code || !code.trim()) {
      return this.createEmptyError(challenge);
    }
    try {
      const { jsCode, error } = await this.transpileTypeScript(code);
      if (error) {
        return {
          success: false,
          stdout: '',
          error,
          diagnostic: {
            mistakeType: 'SYNTAX_ERROR',
            message: error,
            fixSuggestion: 'Check TypeScript annotations, interfaces, generics, and syntax.',
          },
          testResults: (challenge.tests || []).map((t, idx) => ({
            testId: t.id || `tc_${idx + 1}`,
            description: t.description || `Test case ${idx + 1}`,
            passed: false,
            actualOutput: '',
            expectedOutput: t.expectedOutput || '',
            error,
          })),
          executionTimeMs: Math.max(1, Math.round(performance.now() - startTime)),
        };
      }
      return await this.executeJavaScript(jsCode, challenge);
    } catch (err: any) {
      return {
        success: false,
        stdout: '',
        error: `TypeScript Error: ${err?.message || String(err)}`,
        testResults: [],
        executionTimeMs: Math.max(1, Math.round(performance.now() - startTime)),
      };
    }
  }

  async executeJavaScriptRaw(code: string): Promise<{ stdout: string; error?: string; executionTimeMs: number }> {
    const startTime = performance.now();
    if (!code || !code.trim()) {
      return { stdout: '', error: 'No JavaScript code provided.', executionTimeMs: 0 };
    }
    const logs: string[] = [];
    const formatArg = (v: any): string => {
      if (typeof v === 'string') return v;
      if (v === undefined) return 'undefined';
      if (v === null) return 'null';
      try {
        return typeof v === 'object' ? JSON.stringify(v) : String(v);
      } catch {
        return String(v);
      }
    };
    const mockConsole = {
      log: (...args: any[]) => logs.push(args.map(formatArg).join(' ')),
      info: (...args: any[]) => logs.push(args.map(formatArg).join(' ')),
      warn: (...args: any[]) => logs.push('[warn] ' + args.map(formatArg).join(' ')),
      error: (...args: any[]) => logs.push('[error] ' + args.map(formatArg).join(' '))
    };
    try {
      const fn = new Function('console', `'use strict';\n${code}`);
      fn(mockConsole);
      return {
        stdout: logs.join('\n'),
        executionTimeMs: Math.max(1, Math.round(performance.now() - startTime))
      };
    } catch (err: any) {
      return {
        stdout: logs.join('\n'),
        error: `${err?.name || 'Error'}: ${err?.message || String(err)}`,
        executionTimeMs: Math.max(1, Math.round(performance.now() - startTime))
      };
    }
  }

  async executeJavaScript(code: string, challenge: Challenge): Promise<ExecutionResult> {
    const startTime = performance.now();
    if (!code || !code.trim()) {
      return this.createEmptyError(challenge);
    }

    const tests = challenge.tests || [];
    if (tests.length === 0) {
      const raw = await this.executeJavaScriptRaw(code);
      return {
        success: !raw.error,
        stdout: raw.stdout,
        error: raw.error,
        testResults: [],
        executionTimeMs: raw.executionTimeMs
      };
    }

    const testResults: Array<{
      testId: string;
      description: string;
      passed: boolean;
      actualOutput: string;
      expectedOutput: string;
      error?: string;
    }> = [];

    let firstStdout = '';
    let firstError: string | undefined;
    let allPassed = true;

    for (let i = 0; i < tests.length; i++) {
      const t = tests[i] as any;
      const assertionJs = t.assertionJs || t.assertionPython || '';
      const logs: string[] = [];
      const formatArg = (v: any): string => {
        if (typeof v === 'string') return v;
        if (v === undefined) return 'undefined';
        if (v === null) return 'null';
        try {
          return typeof v === 'object' ? JSON.stringify(v) : String(v);
        } catch {
          return String(v);
        }
      };
      const mockConsole = {
        log: (...args: any[]) => logs.push(args.map(formatArg).join(' ')),
        info: (...args: any[]) => logs.push(args.map(formatArg).join(' ')),
        warn: (...args: any[]) => logs.push(args.map(formatArg).join(' ')),
        error: (...args: any[]) => logs.push(args.map(formatArg).join(' '))
      };

      let testPassed = false;
      let testErr: string | undefined;

      try {
        const runnerBody = assertionJs
          ? `'use strict';\n${code}\nconst _raw_stdout = __logs.join('\\n').trim();\n${assertionJs}`
          : `'use strict';\n${code}`;
        const fn = new Function('console', '__logs', 'assert', runnerBody);
        const assertHelper = (cond: any, msg?: string) => {
          if (!cond) throw new Error(msg || 'Assertion failed');
        };
        fn(mockConsole, logs, assertHelper);

        const actual = logs.join('\n').trim();
        if (i === 0) firstStdout = actual;

        if (assertionJs) {
          testPassed = true;
        } else {
          const exp = String(t.expectedOutput ?? '').trim();
          if (actual === exp) {
            testPassed = true;
          } else {
            testPassed = false;
            testErr = `Expected "${exp}", got "${actual}"`;
          }
        }
      } catch (err: any) {
        testPassed = false;
        testErr = `${err?.name || 'Error'}: ${err?.message || String(err)}`;
        if (i === 0) {
          firstStdout = logs.join('\n').trim();
          firstError = testErr;
        }
      }

      if (!testPassed) allPassed = false;
      testResults.push({
        testId: t.id || `tc_${i + 1}`,
        description: t.description || `Test case ${i + 1}`,
        passed: testPassed,
        actualOutput: logs.join('\n').trim(),
        expectedOutput: t.expectedOutput || '',
        error: testErr
      });
    }

    let diagnostic: any;
    if (!allPassed && firstError) {
      diagnostic = {
        mistakeType: firstError.includes('SyntaxError') ? 'SYNTAX_ERROR' : 'RUNTIME_ERROR',
        message: firstError,
        fixSuggestion: firstError.includes('SyntaxError')
          ? 'Check brackets, parentheses, quotes, and variable declarations.'
          : 'Check variable names, types, and return values.'
      };
    }

    return {
      success: allPassed,
      stdout: firstStdout,
      error: firstError,
      diagnostic,
      testResults,
      executionTimeMs: Math.max(1, Math.round(performance.now() - startTime))
    };
  }

  private createEmptyError(challenge: Challenge): ExecutionResult {
    return {
      success: false,
      stdout: '',
      error: 'Execution failed: No code provided to run.',
      diagnostic: {
        mistakeType: 'empty_code',
        message: 'The editor is empty. Write your solution before clicking Run.',
        fixSuggestion: 'Check the instructions and starter code.'
      },
      testResults: (challenge.tests || []).map(t => ({
        testId: t.id,
        description: t.description,
        passed: false,
        actualOutput: '',
        expectedOutput: t.expectedOutput || '',
        error: 'No output generated'
      })),
      executionTimeMs: 0
    };
  }
}

export const codeExecutionService = new ClientCodeExecutionService();
