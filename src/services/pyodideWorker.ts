import { loadPyodide, PyodideInterface } from 'pyodide';

let pyodide: PyodideInterface | null = null;
let isInitializing = false;
let initPromise: Promise<PyodideInterface> | null = null;

async function getPyodide(): Promise<PyodideInterface> {
  if (pyodide) return pyodide;
  if (!initPromise) {
    isInitializing = true;
    initPromise = (async () => {
      try {
        const loaded = await loadPyodide({
          indexURL: '/pyodide/'
        });
        pyodide = loaded;
        return loaded;
      } catch (err) {
        initPromise = null;
        throw err;
      } finally {
        isInitializing = false;
      }
    })();
  }
  return initPromise;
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

self.onmessage = async (e: MessageEvent) => {
  const { id, type, code, testsJson, stdinJson } = e.data;
  const startTime = performance.now();

  try {
    const py = await getPyodide();

    if (type === 'init') {
      self.postMessage({ id, type: 'init_done', version: py.version || '3.14' });
      return;
    }

    if (type === 'executeRaw') {
      self.postMessage({ id, type: 'execution_started' });
      const runnerCode = `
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

_stdin_values = json.loads(${JSON.stringify(stdinJson || '[]')})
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

json.dumps({
    "stdout": _captured_stdout,
    "error": f'Program paused waiting for input(): "{_input_prompt}"' if _awaiting_input else (_runtime_err.strip() if _runtime_err else (_captured_stderr.strip() if _captured_stderr else None)),
    "errorType": "InputRequired" if _awaiting_input else (_err_type if _runtime_err else ("StderrOutput" if _captured_stderr else None)),
    "awaitingInput": _awaiting_input,
    "inputPrompt": _input_prompt
})
`;
      const resJson = await py.runPythonAsync(runnerCode);
      const parsed = JSON.parse(String(resJson));
      self.postMessage({
        id,
        success: !parsed.error && !parsed.awaitingInput,
        stdout: parsed.stdout || '',
        error: parsed.error || undefined,
        errorType: parsed.errorType || undefined,
        awaitingInput: Boolean(parsed.awaitingInput),
        inputPrompt: parsed.inputPrompt ?? undefined,
        executionTimeMs: Math.max(5, Math.round(performance.now() - startTime))
      });
      return;
    }

    if (type === 'execute') {
      self.postMessage({ id, type: 'execution_started' });
      const pythonScript = `
${RUNNER_SCRIPT}
_run_payload(${JSON.stringify(code)}, ${JSON.stringify(testsJson)})
`;
      const rawJson = await py.runPythonAsync(pythonScript);
      const parsed = JSON.parse(String(rawJson));
      self.postMessage({
        id,
        success: parsed.allPassed,
        stdout: parsed.stdout || '',
        error: parsed.error || undefined,
        testResults: parsed.testResults || [],
        executionTimeMs: Math.max(5, Math.round(performance.now() - startTime))
      });
      return;
    }
  } catch (err: any) {
    if (type === 'init') {
      self.postMessage({
        id,
        type: 'init_error',
        error: err?.message || 'Failed to initialize Pyodide runtime'
      });
      return;
    }
    self.postMessage({
      id,
      success: false,
      stdout: '',
      error: err?.message || 'Execution error',
      errorType: 'WorkerError',
      testResults: [],
      executionTimeMs: Math.round(performance.now() - startTime)
    });
  }
};
