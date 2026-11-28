const { buildLessonItems } = require('./stage-hl-builder.cjs');

function makeLesson(unitNum, unitTitle, lessonId, title, slug, concept, prereqs, objectives, spec) {
  return {
    unitDir: `unit_${unitNum}`,
    fileName: `${lessonId}_${slug}.json`,
    data: {
      lesson_id: lessonId,
      title,
      unit: unitTitle,
      unit_num: unitNum,
      learning_objectives: objectives,
      prerequisites: prereqs,
      items: buildLessonItems({ lesson_id: lessonId, title, concept, ...spec })
    }
  };
}

const LESSONS_PART1 = [
  // =========================================================================
  // UNIT 44: Professional Python Workflows & Architecture (Stage H)
  // =========================================================================
  makeLesson(44, 'Professional Python Workflows & Architecture', '44.1', 'Git & GitHub Workflows', 'git_and_github_workflows', 'git_workflows', ['24.6'],
    ['Explain branching, committing, and pull request workflows in Git', 'Simulate and validate commit history and semantic commit messages in Python', 'Diagnose merge conflict markers in source files', 'Implement automated commit message linters'],
    {
      micro1: {
        content: `### Git Branching & Feature Workflows\n\nProfessional Python teams never commit directly to \`main\`. Instead, you create a **feature branch**, make atomic commits, and open a **Pull Request (PR)** for code review and CI checks.\n\n\`\`\`python\ndef format_branch_name(ticket_id: str, title: str) -> str:\n    slug = title.lower().strip().replace(" ", "-")\n    return f"feat/{ticket_id.lower()}-{slug}"\n\nprint(format_branch_name("PY-42", "Add JWT Auth"))\n\`\`\``,
        explanation: 'Feature branches isolate work in progress so `main` stays deployable at all times.',
        mental_model: 'Think of Git branches as lightweight, movable sticky notes pointing to snapshots of your project.'
      },
      micro2: {
        content: `### Conventional Commits & Merge Conflicts\n\nConventional commit prefixes like \`feat:\`, \`fix:\`, and \`refactor:\` enable automated changelogs and semantic versioning.\n\n\`\`\`python\nVALID_PREFIXES = ("feat:", "fix:", "docs:", "refactor:", "test:", "chore:")\n\ndef is_conventional_commit(msg: str) -> bool:\n    return msg.strip().startswith(VALID_PREFIXES)\n\`\`\``,
        explanation: 'Structured commit messages make `git log` searchable and power automated release pipelines.',
        mental_model: 'A commit message is a contract with future maintainers explaining *why* a change was made.'
      },
      mcqs: [
        { prompt: 'Which Git command creates and switches to a new branch named `feat/auth` in one step?', options: ['git checkout -b feat/auth', 'git branch feat/auth', 'git merge feat/auth', 'git pull feat/auth'], correct_answer: 'git checkout -b feat/auth', explanation: '`git checkout -b <name>` (or `git switch -c <name>`) creates the branch and switches HEAD to it.' },
        { prompt: 'Why should `.venv/` and `__pycache__/` be listed in `.gitignore`?', options: ['They are environment-specific or generated artifacts that bloat the repo', 'Git cannot store binary files', 'Python refuses to import modules tracked by Git', 'GitHub deletes repositories containing `.pyc` files'], correct_answer: 'They are environment-specific or generated artifacts that bloat the repo', explanation: 'Virtual environments and bytecode caches are machine-specific and reproducible from `requirements.txt` or `pyproject.toml`.' },
        { prompt: 'What does a `<<<<<<< HEAD` marker inside a Python file indicate?', options: ['An unresolved Git merge conflict', 'A Python 3.12 syntax feature', 'A pytest fixture decorator', 'A docstring header'], correct_answer: 'An unresolved Git merge conflict', explanation: 'Git inserts `<<<<<<<`, `=======`, and `>>>>>>>` markers when two branches edit the same lines.' }
      ],
      preds: [
        { code: 'commits = ["feat: login", "wip", "fix: null check"]\nvalid = [c for c in commits if c.startswith(("feat:", "fix:"))]\nprint(len(valid))', options: ['2', '3', '1', '0'], correct_answer: '2', explanation: 'Only `"feat: login"` and `"fix: null check"` start with `"feat:"` or `"fix:"`.' },
        { code: 'branch = "feat/add-oauth"\nprint(branch.split("/")[0])', options: ['feat', 'add-oauth', 'feat/add-oauth', 'IndexError'], correct_answer: 'feat', explanation: 'Splitting on `"/"` yields `["feat", "add-oauth"]`, and index `0` is `"feat"`.' }
      ],
      blanks: [
        { prompt: 'Complete the command to stage all modified Python files:\n`git ___ .`', correct_answer: 'add', accepted_answers: ['add'], explanation: '`git add .` stages changes in the working directory for the next commit.' },
        { prompt: 'Complete the conventional commit prefix for a bug repair:\n`"___: handle empty payload in webhook"`', correct_answer: 'fix', accepted_answers: ['fix'], explanation: 'Conventional commits use `fix:` for bug fixes and `feat:` for new features.' }
      ],
      orders: [
        { prompt: 'Order the steps of a standard GitHub Pull Request workflow:', options: ['Open a Pull Request for review', 'git checkout -b feat/api', 'git commit -m "feat: add endpoint"', 'git push -u origin feat/api'], correct_answer: ['git checkout -b feat/api', 'git commit -m "feat: add endpoint"', 'git push -u origin feat/api', 'Open a Pull Request for review'], explanation: 'Create branch -> commit locally -> push branch to remote -> open PR.' },
        { prompt: 'Order the Python lines to detect merge conflict markers in source text:', options: ['has_conflict = any(m in text for m in markers)', 'markers = ("<<<<<<<", "=======", ">>>>>>>")', 'print(has_conflict)'], correct_answer: ['markers = ("<<<<<<<", "=======", ">>>>>>>")', 'has_conflict = any(m in text for m in markers)', 'print(has_conflict)'], explanation: 'Define markers tuple before scanning `text` and printing the result.' }
      ],
      fixes: [
        { prompt: 'Fix `has_conflict_markers(text)` so it returns `True` only when `<<<<<<<` is present in `text`.', starter_code: 'def has_conflict_markers(text: str) -> bool:\n    return "<<<" in text and False\n', solution_code: 'def has_conflict_markers(text: str) -> bool:\n    return "<<<<<<<" in text\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert has_conflict_markers("<<<<<<< HEAD\\nx=1") is True and has_conflict_markers("x=1") is False', description: 'Detect conflict markers' }], explanation: 'Remove the `and False` and check for the full 7-char Git marker `<<<<<<<`.' },
        { prompt: 'Fix `parse_semver(tag)` so it strips a leading `"v"` and returns a tuple of 3 ints.', starter_code: 'def parse_semver(tag: str):\n    parts = tag.split(".")\n    return tuple(int(p) for p in parts)\n', solution_code: 'def parse_semver(tag: str):\n    parts = tag.lstrip("v").split(".")\n    return tuple(int(p) for p in parts)\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert parse_semver("v1.4.2") == (1, 4, 2)', description: 'Strip leading v' }], explanation: 'Use `.lstrip("v")` before splitting on `"."` so `"v1.4.2"` parses cleanly.' }
      ],
      writes: [
        { prompt: 'Write `is_valid_commit(msg: str) -> bool` returning `True` if `msg` starts with `"feat: "` or `"fix: "` and has a non-empty description.', starter_code: 'def is_valid_commit(msg: str) -> bool:\n    pass\n', solution_code: 'def is_valid_commit(msg: str) -> bool:\n    for prefix in ("feat: ", "fix: "):\n        if msg.startswith(prefix) and len(msg[len(prefix):].strip()) > 0:\n            return True\n    return False\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert is_valid_commit("feat: add auth") is True and is_valid_commit("feat: ") is False and is_valid_commit("update") is False', description: 'Validate commit format' }], explanation: 'Check both the allowed prefix and that non-whitespace text follows it.' },
        { prompt: 'Write `summarize_branches(branches: list[str]) -> dict[str, int]` counting branches by prefix before `"/"` (e.g. `"feat/a"` -> `"feat"`).', starter_code: 'def summarize_branches(branches: list[str]) -> dict:\n    pass\n', solution_code: 'def summarize_branches(branches: list[str]) -> dict:\n    counts = {}\n    for b in branches:\n        prefix = b.split("/")[0] if "/" in b else "other"\n        counts[prefix] = counts.get(prefix, 0) + 1\n    return counts\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert summarize_branches(["feat/a", "feat/b", "fix/c", "main"]) == {"feat": 2, "fix": 1, "other": 1}', description: 'Count branches by prefix' }], explanation: 'Split on `"/"` when present and accumulate counts in a dictionary.' },
        { prompt: 'Write `strip_conflict_ours(lines: list[str]) -> list[str]` that keeps lines from the `HEAD` section (`<<<<<<<` to `=======`) and drops the incoming section (`=======` to `>>>>>>>`).', starter_code: 'def strip_conflict_ours(lines: list[str]) -> list:\n    pass\n', solution_code: 'def strip_conflict_ours(lines: list[str]) -> list:\n    out = []\n    in_theirs = False\n    for line in lines:\n        if line.startswith("<<<<<<<"):\n            continue\n        if line.startswith("======="):\n            in_theirs = True\n            continue\n        if line.startswith(">>>>>>>"):\n            in_theirs = False\n            continue\n        if not in_theirs:\n            out.append(line)\n    return out\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert strip_conflict_ours(["a", "<<<<<<< HEAD", "b", "=======", "c", ">>>>>>> dev", "d"]) == ["a", "b", "d"]', description: 'Keep ours section' }], explanation: 'Track whether you are between `=======` and `>>>>>>>` with a boolean flag.' }
      ]
    }
  ),

  makeLesson(44, 'Professional Python Workflows & Architecture', '44.2', 'Virtual Environments, pip & uv', 'virtual_environments_pip_uv', 'dependency_management', ['44.1'],
    ['Isolate project dependencies using venv and uv', 'Parse and validate pinned requirements.txt specifications', 'Resolve version constraints in Python', 'Avoid global package pollution'],
    {
      micro1: {
        content: `### Isolated Environments with \`venv\` and \`uv\`\n\nInstalling packages globally causes version conflicts between projects. Always create an isolated virtual environment per project:\n\n\`\`\`python\n# Terminal commands:\n# python -m venv .venv\n# uv venv && uv pip install -r requirements.txt\n\ndef parse_requirement(line: str) -> tuple[str, str]:\n    name, _, version = line.strip().partition("==")\n    return name.lower(), version\n\nprint(parse_requirement("FastAPI==0.115.0"))\n\`\`\``,
        explanation: 'Virtual environments give each project its own `site-packages` directory.',
        mental_model: 'Think of a virtual environment as a dedicated sandboxed toolbox per project.'
      },
      micro2: {
        content: `### Pinning Dependencies for Reproducible Builds\n\nUnpinned packages (\`requests\`) can break production when a new major version releases. Pinning (\`requests==2.32.3\`) or lockfiles (\`uv.lock\`) guarantees identical builds across dev and CI.\n\n\`\`\`python\nreqs = ["fastapi==0.115.0", "pytest==8.3.0"]\npinned = all("==" in r for r in reqs)\nprint(pinned)\n\`\`\``,
        explanation: 'Reproducible builds require exact version pins or lockfiles.',
        mental_model: 'A lockfile freezes your dependency graph in time so CI and production match your laptop.'
      },
      mcqs: [
        { prompt: 'Which command creates a standard virtual environment in the `.venv` folder?', options: ['python -m venv .venv', 'pip install venv .venv', 'python --env .venv', 'venv create .venv'], correct_answer: 'python -m venv .venv', explanation: 'The built-in `venv` module is invoked with `python -m venv <dir>`.' },
        { prompt: 'Why is `pip freeze > requirements.txt` used?', options: ['To export exact installed package versions for reproducible environments', 'To uninstall all packages', 'To compile Python into C', 'To upgrade pip'], correct_answer: 'To export exact installed package versions for reproducible environments', explanation: '`pip freeze` outputs `package==version` lines for every installed dependency.' },
        { prompt: 'What advantage does `uv` offer over legacy `pip` + `venv` workflows?', options: ['Significantly faster dependency resolution and unified venv/lockfile management', 'It removes the need for Python', 'It replaces Git', 'It only works on Windows'], correct_answer: 'Significantly faster dependency resolution and unified venv/lockfile management', explanation: '`uv` is a Rust-based Python package and project manager compatible with `pip` and `pyproject.toml`.' }
      ],
      preds: [
        { code: 'line = "pydantic==2.9.2"\nname, ver = line.split("==")\nprint(name, ver.split(".")[0])', options: ['pydantic 2', 'pydantic 2.9.2', '2 pydantic', 'ValueError'], correct_answer: 'pydantic 2', explanation: '`split("==")` separates `"pydantic"` and `"2.9.2"`, and `ver.split(".")[0]` is `"2"`.' },
        { code: 'deps = ["numpy>=1.26", "pandas==2.2.0", "pytest"]\npinned = [d for d in deps if "==" in d]\nprint(len(pinned))', options: ['1', '2', '3', '0'], correct_answer: '1', explanation: 'Only `"pandas==2.2.0"` uses exact `==` pinning.' }
      ],
      blanks: [
        { prompt: 'Install dependencies from a requirements file:\n`pip install ___ requirements.txt`', correct_answer: '-r', accepted_answers: ['-r', '--requirement'], explanation: '`-r` tells pip to read package specifications from the given file.' },
        { prompt: 'Create a virtual environment using `uv`:\n`uv ___`', correct_answer: 'venv', accepted_answers: ['venv'], explanation: '`uv venv` creates a `.venv` directory in milliseconds.' }
      ],
      orders: [
        { prompt: 'Order the steps to set up a clean Python project environment:', options: ['pip install -r requirements.txt', 'python -m venv .venv', 'Activate .venv'], correct_answer: ['python -m venv .venv', 'Activate .venv', 'pip install -r requirements.txt'], explanation: 'Create the venv first, activate it, then install dependencies into it.' },
        { prompt: 'Order the lines to parse a `requirements.txt` string ignoring comments:', options: ['pkgs = [l.strip() for l in raw.splitlines() if l.strip() and not l.startswith("#")]', 'raw = "# core\\nfastapi==0.115.0\\n"', 'print(pkgs)'], correct_answer: ['raw = "# core\\nfastapi==0.115.0\\n"', 'pkgs = [l.strip() for l in raw.splitlines() if l.strip() and not l.startswith("#")]', 'print(pkgs)'], explanation: 'Define `raw` before filtering lines and printing `pkgs`.' }
      ],
      fixes: [
        { prompt: 'Fix `extract_pinned(lines)` so it ignores blank lines and `#` comments and returns `{name: version}`.', starter_code: 'def extract_pinned(lines):\n    out = {}\n    for l in lines:\n        k, v = l.split("==")\n        out[k] = v\n    return out\n', solution_code: 'def extract_pinned(lines):\n    out = {}\n    for l in lines:\n        s = l.strip()\n        if not s or s.startswith("#") or "==" not in s:\n            continue\n        k, v = s.split("==", 1)\n        out[k.strip()] = v.strip()\n    return out\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert extract_pinned(["# c", "", "requests==2.32.0"]) == {"requests": "2.32.0"}', description: 'Skip comments and blanks' }], explanation: 'Guard against blank lines, comments, and missing `==` before calling `split`.' },
        { prompt: 'Fix `is_compatible(version, min_major)` so it compares integer major versions rather than strings.', starter_code: 'def is_compatible(version: str, min_major: int) -> bool:\n    return version.split(".")[0] >= min_major\n', solution_code: 'def is_compatible(version: str, min_major: int) -> bool:\n    return int(version.split(".")[0]) >= min_major\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert is_compatible("3.12.1", 3) is True and is_compatible("2.7.18", 3) is False', description: 'Convert major version to int' }], explanation: 'Convert the split string to `int` before comparing with `min_major`.' }
      ],
      writes: [
        { prompt: 'Write `diff_requirements(old_reqs: dict, new_reqs: dict) -> dict` returning `{"added": [...], "removed": [...], "updated": [...]}` with sorted package names.', starter_code: 'def diff_requirements(old_reqs: dict, new_reqs: dict) -> dict:\n    pass\n', solution_code: 'def diff_requirements(old_reqs: dict, new_reqs: dict) -> dict:\n    added = sorted(k for k in new_reqs if k not in old_reqs)\n    removed = sorted(k for k in old_reqs if k not in new_reqs)\n    updated = sorted(k for k in new_reqs if k in old_reqs and old_reqs[k] != new_reqs[k])\n    return {"added": added, "removed": removed, "updated": updated}\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert diff_requirements({"a": "1.0", "b": "2.0"}, {"b": "2.1", "c": "1.0"}) == {"added": ["c"], "removed": ["a"], "updated": ["b"]}', description: 'Diff requirement dicts' }], explanation: 'Compare keys across `old_reqs` and `new_reqs` for additions, removals, and version changes.' },
        { prompt: 'Write `format_lock_entry(name: str, version: str) -> str` returning `"name==version"` normalized to lowercase.', starter_code: 'def format_lock_entry(name: str, version: str) -> str:\n    pass\n', solution_code: 'def format_lock_entry(name: str, version: str) -> str:\n    return f"{name.strip().lower()}=={version.strip()}"\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert format_lock_entry(" FastAPI ", "0.115.0") == "fastapi==0.115.0"', description: 'Format lock entry' }], explanation: 'Strip whitespace and lowercase the package name.' },
        { prompt: 'Write `find_unpinned(lines: list[str]) -> list[str]` returning package lines that do not contain `"=="` (ignoring comments/blanks).', starter_code: 'def find_unpinned(lines: list[str]) -> list:\n    pass\n', solution_code: 'def find_unpinned(lines: list[str]) -> list:\n    return [l.strip() for l in lines if l.strip() and not l.strip().startswith("#") and "==" not in l]\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert find_unpinned(["# dev", "pytest", "fastapi==0.115.0", ""]) == ["pytest"]', description: 'Find unpinned dependencies' }], explanation: 'Filter out empty/comment lines and keep those lacking `==`.' }
      ]
    }
  ),

  makeLesson(44, 'Professional Python Workflows & Architecture', '44.3', 'Structured Logging & Observability', 'structured_logging', 'logging_observability', ['44.2'],
    ['Replace print() debugging with Python logging levels', 'Configure structured JSON log records', 'Filter logs by severity threshold (DEBUG, INFO, WARNING, ERROR)', 'Implement reusable log formatters'],
    {
      micro1: {
        content: `### Why \`logging\` Beats \`print()\`\n\nIn production, \`print()\` has no severity levels, timestamps, or output routing. Python's built-in \`logging\` module provides \`DEBUG\`, \`INFO\`, \`WARNING\`, \`ERROR\`, and \`CRITICAL\` levels.\n\n\`\`\`python\nimport logging\n\nlogger = logging.getLogger("api")\nlogger.setLevel(logging.INFO)\n# logger.info("User logged in", extra={"user_id": 42})\nprint(logging.INFO, logging.ERROR)\n\`\`\``,
        explanation: 'Numeric severity levels (`DEBUG=10`, `INFO=20`, `WARNING=30`, `ERROR=40`) let you filter noise in production.',
        mental_model: 'Logging is a configurable flight recorder: you emit structured events and decide at runtime what gets recorded.'
      },
      micro2: {
        content: `### Structured JSON Logging\n\nModern cloud platforms (Datadog, CloudWatch, GCP) index **JSON logs** so you can query \`user_id\` or \`status_code\` instantly.\n\n\`\`\`python\nimport json\n\ndef log_event(level: str, event: str, **fields) -> str:\n    return json.dumps({"level": level, "event": event, **fields}, sort_keys=True)\n\nprint(log_event("INFO", "request_ok", status=200))\n\`\`\``,
        explanation: 'Structured JSON logs turn plain text messages into queryable telemetry.',
        mental_model: 'Think of structured logs as database rows emitted as single-line JSON.'
      },
      mcqs: [
        { prompt: 'If a logger level is set to `logging.WARNING` (30), which messages are emitted?', options: ['WARNING, ERROR, and CRITICAL', 'DEBUG and INFO only', 'Only WARNING', 'All levels'], correct_answer: 'WARNING, ERROR, and CRITICAL', explanation: 'Loggers emit messages at or above their configured numeric threshold.' },
        { prompt: 'Why should you NEVER log raw passwords, API keys, or JWTs?', options: ['Log aggregators store plaintext logs accessible to many engineers and tools', 'Python logging raises a SyntaxError on secrets', 'JSON cannot serialize strings', 'It slows down CPU arithmetic'], correct_answer: 'Log aggregators store plaintext logs accessible to many engineers and tools', explanation: 'Sensitive credentials must be redacted before logging to prevent security breaches.' },
        { prompt: 'What is `logger.exception("Failed")` used for inside an `except` block?', options: ['Logs at ERROR level and automatically attaches the full traceback', 'Suppresses the exception permanently', 'Restarts the Python interpreter', 'Converts an exception into a warning'], correct_answer: 'Logs at ERROR level and automatically attaches the full traceback', explanation: '`logger.exception()` captures `exc_info=True` automatically.' }
      ],
      preds: [
        { code: 'import logging\nprint(logging.WARNING > logging.INFO)', options: ['True', 'False', 'None', 'TypeError'], correct_answer: 'True', explanation: '`WARNING` is `30` and `INFO` is `20`, so `30 > 20` is `True`.' },
        { code: 'import json\npayload = json.dumps({"level": "ERROR", "code": 500})\nprint("500" in payload)', options: ['True', 'False', 'Error', 'None'], correct_answer: 'True', explanation: 'The serialized JSON string contains `"code": 500`, so `"500" in payload` is `True`.' }
      ],
      blanks: [
        { prompt: 'Obtain a module-scoped logger:\n`logger = logging.___(__name__)`', correct_answer: 'getLogger', accepted_answers: ['getLogger'], explanation: '`logging.getLogger(__name__)` creates a hierarchical logger named after the module.' },
        { prompt: 'Set the logger threshold to capture info and above:\n`logger.setLevel(logging.___)`', correct_answer: 'INFO', accepted_answers: ['INFO'], explanation: '`logging.INFO` sets the threshold to 20.' }
      ],
      orders: [
        { prompt: 'Order the lines to create and configure a logger:', options: ['logger.setLevel(logging.INFO)', 'import logging', 'logger = logging.getLogger("app")'], correct_answer: ['import logging', 'logger = logging.getLogger("app")', 'logger.setLevel(logging.INFO)'], explanation: 'Import `logging`, retrieve the logger, then set its level.' },
        { prompt: 'Order the lines to emit a JSON log line:', options: ['record = {"level": "INFO", "msg": "started"}', 'import json', 'print(json.dumps(record))'], correct_answer: ['import json', 'record = {"level": "INFO", "msg": "started"}', 'print(json.dumps(record))'], explanation: 'Import `json`, build the record dict, and serialize it.' }
      ],
      fixes: [
        { prompt: 'Fix `redact_secrets(record: dict)` so any key `"password"` or `"token"` has its value replaced with `"***"`.', starter_code: 'def redact_secrets(record: dict) -> dict:\n    return {k: v for k, v in record.items()}\n', solution_code: 'def redact_secrets(record: dict) -> dict:\n    return {k: ("***" if k in ("password", "token") else v) for k, v in record.items()}\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert redact_secrets({"user": "ana", "token": "abc"}) == {"user": "ana", "token": "***"}', description: 'Redact sensitive keys' }], explanation: 'Mask sensitive keys while preserving non-sensitive fields.' },
        { prompt: 'Fix `should_emit(msg_level: int, min_level: int) -> bool` so messages at or above `min_level` return `True`.', starter_code: 'def should_emit(msg_level: int, min_level: int) -> bool:\n    return msg_level < min_level\n', solution_code: 'def should_emit(msg_level: int, min_level: int) -> bool:\n    return msg_level >= min_level\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert should_emit(30, 20) is True and should_emit(10, 20) is False', description: 'Compare severity >= min_level' }], explanation: 'Higher numeric levels are more severe, so emit when `msg_level >= min_level`.' }
      ],
      writes: [
        { prompt: 'Write `build_log_json(level: str, message: str, latency_ms: float) -> str` returning a JSON string with keys `"level"`, `"message"`, `"latency_ms"`.', starter_code: 'import json\n\ndef build_log_json(level: str, message: str, latency_ms: float) -> str:\n    pass\n', solution_code: 'import json\n\ndef build_log_json(level: str, message: str, latency_ms: float) -> str:\n    return json.dumps({"level": level.upper(), "message": message, "latency_ms": round(latency_ms, 2)})\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'import json; d = json.loads(build_log_json("info", "ok", 12.345)); assert d == {"level": "INFO", "message": "ok", "latency_ms": 12.35}', description: 'Build structured JSON log' }], explanation: 'Serialize a dictionary with normalized level and rounded latency.' },
        { prompt: 'Write `filter_error_logs(logs: list[dict]) -> list[dict]` returning only logs where `level` is `"ERROR"` or `"CRITICAL"`.', starter_code: 'def filter_error_logs(logs: list) -> list:\n    pass\n', solution_code: 'def filter_error_logs(logs: list) -> list:\n    return [log for log in logs if log.get("level") in ("ERROR", "CRITICAL")]\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert len(filter_error_logs([{"level": "INFO"}, {"level": "ERROR"}, {"level": "CRITICAL"}])) == 2', description: 'Filter error logs' }], explanation: 'Use a list comprehension checking `log.get("level") in ("ERROR", "CRITICAL")`.' },
        { prompt: 'Write `count_by_level(logs: list[dict]) -> dict[str, int]` counting occurrences of each `"level"`.', starter_code: 'def count_by_level(logs: list) -> dict:\n    pass\n', solution_code: 'def count_by_level(logs: list) -> dict:\n    counts = {}\n    for item in logs:\n        lvl = item.get("level", "UNKNOWN")\n        counts[lvl] = counts.get(lvl, 0) + 1\n    return counts\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert count_by_level([{"level": "INFO"}, {"level": "INFO"}, {"level": "ERROR"}]) == {"INFO": 2, "ERROR": 1}', description: 'Aggregate log levels' }], explanation: 'Accumulate counts by `item.get("level", "UNKNOWN")`.' }
      ]
    }
  ),

  makeLesson(44, 'Professional Python Workflows & Architecture', '44.4', 'Mocking & Fixtures with pytest', 'mocking_and_fixtures', 'testing_mocking', ['24.4'],
    ['Understand pytest fixtures for reusable test setup', 'Isolate external APIs and databases using mocks/stubs', 'Write parameterized test cases', 'Verify side-effect-free unit tests'],
    {
      micro1: {
        content: `### Fixtures & Dependency Injection for Testability\n\nUnit tests must be fast, deterministic, and independent of external networks. **Fixtures** supply clean test data, while **Mocks/Stubs** replace slow HTTP or DB calls.\n\n\`\`\`python\nclass FakeWeatherClient:\n    def get_temp(self, city: str) -> int:\n        return 22\n\ndef format_weather(client, city: str) -> str:\n    return f"{city}: {client.get_temp(city)}C"\n\nprint(format_weather(FakeWeatherClient(), "Tokyo"))\n\`\`\``,
        explanation: 'Injecting a fake client lets you test `format_weather` in microseconds without internet access.',
        mental_model: 'A mock is a stunt double: it has the same interface as the real dependency so you can test your logic safely.'
      },
      micro2: {
        content: `### \`unittest.mock.MagicMock\` & \`monkeypatch\`\n\nPython's \`unittest.mock\` lets you replace functions or methods and assert they were called with expected arguments.\n\n\`\`\`python\nfrom unittest.mock import MagicMock\n\nsend_email = MagicMock(return_value=True)\nassert send_email("a@b.com", "Hi") is True\nsend_email.assert_called_once_with("a@b.com", "Hi")\nprint("Verified")\n\`\`\``,
        explanation: '`MagicMock` records every call and lets you configure `return_value` or `side_effect`.',
        mental_model: 'Mocking turns external side effects into inspectable call logs.'
      },
      mcqs: [
        { prompt: 'Why do we mock external HTTP APIs in unit tests?', options: ['To keep tests fast, deterministic, and offline-capable', 'Because Python cannot make HTTP requests', 'Because pytest forbids network imports', 'To skip writing assertions'], correct_answer: 'To keep tests fast, deterministic, and offline-capable', explanation: 'Real network calls introduce flakiness, latency, and rate-limit failures.' },
        { prompt: 'In pytest, what does `@pytest.fixture` do?', options: ['Provides reusable setup/teardown resources injected into test functions by parameter name', 'Marks a test as skipped', 'Runs a test in a separate Docker container', 'Compiles Python to Cython'], correct_answer: 'Provides reusable setup/teardown resources injected into test functions by parameter name', explanation: 'Pytest automatically injects fixture return values into matching test parameters.' },
        { prompt: 'Which `MagicMock` attribute simulates raising an exception when called?', options: ['side_effect', 'return_value', 'assert_called', 'call_count'], correct_answer: 'side_effect', explanation: 'Setting `mock.side_effect = TimeoutError()` raises that exception when the mock is invoked.' }
      ],
      preds: [
        { code: 'from unittest.mock import MagicMock\nm = MagicMock(return_value=42)\nprint(m("x") + 8)', options: ['50', '42', 'TypeError', 'None'], correct_answer: '50', explanation: '`m("x")` returns `42`, and `42 + 8` prints `50`.' },
        { code: 'from unittest.mock import MagicMock\nm = MagicMock()\nm(1)\nm(2)\nprint(m.call_count)', options: ['2', '1', '0', '3'], correct_answer: '2', explanation: '`call_count` tracks how many times the mock was called (`2`).' }
      ],
      blanks: [
        { prompt: 'Configure a mock to return `"ok"` when called:\n`mock_fn.___ = "ok"`', correct_answer: 'return_value', accepted_answers: ['return_value'], explanation: '`return_value` specifies the value returned by calling the mock.' },
        { prompt: 'Assert a mock was called exactly one time:\n`mock_fn.___()`', correct_answer: 'assert_called_once', accepted_answers: ['assert_called_once'], explanation: '`assert_called_once()` fails if `call_count != 1`.' }
      ],
      orders: [
        { prompt: 'Order the lines to test a function with `MagicMock`:', options: ['mock_db.get_user.assert_called_once_with(7)', 'from unittest.mock import MagicMock', 'mock_db = MagicMock(); mock_db.get_user.return_value = "Ada"', 'assert mock_db.get_user(7) == "Ada"'], correct_answer: ['from unittest.mock import MagicMock', 'mock_db = MagicMock(); mock_db.get_user.return_value = "Ada"', 'assert mock_db.get_user(7) == "Ada"', 'mock_db.get_user.assert_called_once_with(7)'], explanation: 'Import -> configure mock -> invoke -> assert call.' },
        { prompt: 'Order the AAA (Arrange-Act-Assert) testing pattern:', options: ['Assert the expected outcome', 'Arrange test data and mocks', 'Act by calling the unit under test'], correct_answer: ['Arrange test data and mocks', 'Act by calling the unit under test', 'Assert the expected outcome'], explanation: 'Arrange -> Act -> Assert is the universal structure of clean unit tests.' }
      ],
      fixes: [
        { prompt: 'Fix `make_mock()` so `mock_api.fetch()` returns `{"ok": True}`.', starter_code: 'class StubAPI:\n    def fetch(self): return None\n', solution_code: 'class StubAPI:\n    def fetch(self): return {"ok": True}\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert StubAPI().fetch() == {"ok": True}', description: 'Return stubbed dict' }], explanation: 'Return `{"ok": True}` from the stubbed `fetch` method.' },
        { prompt: 'Fix `verify_retry(fn)` so it retries once if `fn()` raises `RuntimeError` and returns the second result.', starter_code: 'def verify_retry(fn):\n    return fn()\n', solution_code: 'def verify_retry(fn):\n    try:\n        return fn()\n    except RuntimeError:\n        return fn()\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'calls = [0]\ndef flaky():\n    calls[0] += 1\n    if calls[0] == 1: raise RuntimeError()\n    return "ok"\nassert verify_retry(flaky) == "ok"', description: 'Retry once on RuntimeError' }], explanation: 'Catch `RuntimeError` on the first call and invoke `fn()` a second time.' }
      ],
      writes: [
        { prompt: 'Write `notify_user(mailer, email: str, msg: str) -> bool` that calls `mailer.send(email, msg)` and returns `True` if it succeeds, or `False` if `mailer.send` raises `ConnectionError`.', starter_code: 'def notify_user(mailer, email: str, msg: str) -> bool:\n    pass\n', solution_code: 'def notify_user(mailer, email: str, msg: str) -> bool:\n    try:\n        mailer.send(email, msg)\n        return True\n    except ConnectionError:\n        return False\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'class OkM:\n    def send(self, e, m): pass\nclass BadM:\n    def send(self, e, m): raise ConnectionError()\nassert notify_user(OkM(), "a@b.com", "hi") is True and notify_user(BadM(), "a@b.com", "hi") is False', description: 'Handle mailer success and failure' }], explanation: 'Wrap `mailer.send(...)` in `try/except ConnectionError`.' },
        { prompt: 'Write `run_parameterized(fn, cases: list[tuple]) -> bool` returning `True` if `fn(inp) == expected` for every `(inp, expected)` pair in `cases`.', starter_code: 'def run_parameterized(fn, cases: list) -> bool:\n    pass\n', solution_code: 'def run_parameterized(fn, cases: list) -> bool:\n    return all(fn(inp) == exp for inp, exp in cases)\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert run_parameterized(lambda x: x * 2, [(2, 4), (5, 10)]) is True', description: 'Run parameterized cases' }], explanation: 'Use `all(...)` over `(inp, exp)` pairs.' },
        { prompt: 'Write `FakeCache` class with `get(key)` and `set(key, val)` methods backed by an internal dictionary.', starter_code: 'class FakeCache:\n    pass\n', solution_code: 'class FakeCache:\n    def __init__(self):\n        self._store = {}\n    def get(self, key):\n        return self._store.get(key)\n    def set(self, key, val):\n        self._store[key] = val\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'c = FakeCache(); c.set("k", 99); assert c.get("k") == 99 and c.get("missing") is None', description: 'In-memory fake cache' }], explanation: 'Store entries in `self._store` and use `.get(key)` for safe lookups.' }
      ]
    }
  ),

  makeLesson(44, 'Professional Python Workflows & Architecture', '44.5', 'Design Patterns & Clean Architecture', 'design_patterns', 'software_architecture', ['44.4'],
    ['Apply Factory, Strategy, and Repository patterns in Python', 'Separate business logic from I/O and persistence', 'Use Protocols/ABCs for dependency inversion', 'Avoid rigid if/elif chains using dispatch tables'],
    {
      micro1: {
        content: `### Strategy & Dispatch Pattern\n\nInstead of sprawling \`if/elif\` chains for payment or serialization formats, Python's first-class functions let you map keys directly to strategy callables.\n\n\`\`\`python\nSTRATEGIES = {\n    "upper": str.upper,\n    "lower": str.lower,\n    "title": str.title,\n}\n\ndef transform(text: str, mode: str) -> str:\n    return STRATEGIES[mode](text)\n\nprint(transform("hello world", "title"))\n\`\`\``,
        explanation: 'Dispatch dictionaries make adding new behaviors an O(1) data change instead of editing control flow.',
        mental_model: 'Treat functions as pluggable components stored in a registry.'
      },
      micro2: {
        content: `### Repository Pattern & Dependency Inversion\n\nBy defining a storage interface (e.g. \`save\`, \`find\`), your core service works identically with an in-memory dict in tests or PostgreSQL in production.\n\n\`\`\`python\nclass InMemoryUserRepo:\n    def __init__(self): self._data = {}\n    def save(self, uid: int, name: str): self._data[uid] = name\n    def find(self, uid: int): return self._data.get(uid)\n\`\`\``,
        explanation: 'Decoupling business rules from database drivers makes systems testable and evolvable.',
        mental_model: 'Your domain logic should never know whether data lives in RAM, SQLite, or Postgres.'
      },
      mcqs: [
        { prompt: 'Which design pattern encapsulates interchangeable algorithms behind a common interface?', options: ['Strategy Pattern', 'Singleton Pattern', 'Adapter Pattern', 'Flyweight Pattern'], correct_answer: 'Strategy Pattern', explanation: 'The Strategy pattern swaps behavior (e.g., pricing, formatting, sorting) at runtime.' },
        { prompt: 'What is the main benefit of the Repository pattern?', options: ['Separates domain logic from database/persistence details', 'Makes SQL queries bypass indexes', 'Forces global state', 'Eliminates all classes'], correct_answer: 'Separates domain logic from database/persistence details', explanation: 'Repositories abstract CRUD operations behind a clean Python interface.' },
        { prompt: 'Why is a Factory function often preferred over complex `__init__` branching?', options: ['It centralizes object creation logic and returns appropriate subclasses cleanly', 'Python forbids arguments in `__init__`', 'Factories run without CPU', 'Subclasses cannot have methods'], correct_answer: 'It centralizes object creation logic and returns appropriate subclasses cleanly', explanation: 'Factories decouple callers from concrete class instantiation.' }
      ],
      preds: [
        { code: 'ops = {"add": lambda a, b: a + b, "mul": lambda a, b: a * b}\nprint(ops["mul"](3, 4))', options: ['12', '7', 'KeyError', 'None'], correct_answer: '12', explanation: '`ops["mul"]` returns the multiplication lambda, and `(3, 4)` yields `12`.' },
        { code: 'class Config:\n    _inst = None\n    def __new__(cls):\n        if cls._inst is None:\n            cls._inst = super().__new__(cls)\n        return cls._inst\nprint(Config() is Config())', options: ['True', 'False', 'None', 'TypeError'], correct_answer: 'True', explanation: 'Both calls return the exact same Singleton instance, so `is` evaluates to `True`.' }
      ],
      blanks: [
        { prompt: 'Define an abstract base class using Python\'s `abc` module:\n`from abc import ___, abstractmethod`', correct_answer: 'ABC', accepted_answers: ['ABC'], explanation: 'Inheriting from `ABC` marks a class as an Abstract Base Class.' },
        { prompt: 'Use a dictionary as a ___ table to replace long `if/elif` chains.', correct_answer: 'dispatch', accepted_answers: ['dispatch', 'lookup'], explanation: 'A dispatch table maps keys directly to handler functions.' }
      ],
      orders: [
        { prompt: 'Order the lines to implement a Factory function:', options: ['def create_notifier(kind: str):', '    return {"email": EmailNotifier, "sms": SmsNotifier}[kind]()', 'class EmailNotifier: pass', 'class SmsNotifier: pass'], correct_answer: ['class EmailNotifier: pass', 'class SmsNotifier: pass', 'def create_notifier(kind: str):', '    return {"email": EmailNotifier, "sms": SmsNotifier}[kind]()'], explanation: 'Define concrete classes before referencing them in the factory.' },
        { prompt: 'Order the lines to register and invoke a Strategy:', options: ['strategies = {"fast": lambda x: x + 1}', 'print(strategies["fast"](10))'], correct_answer: ['strategies = {"fast": lambda x: x + 1}', 'print(strategies["fast"](10))'], explanation: 'Define the strategy registry before invoking it.' }
      ],
      fixes: [
        { prompt: 'Fix `get_exporter(fmt)` so an unknown format raises `ValueError` instead of `KeyError`.', starter_code: 'EXPORTERS = {"csv": lambda d: "csv", "json": lambda d: "json"}\ndef get_exporter(fmt: str):\n    return EXPORTERS[fmt]\n', solution_code: 'EXPORTERS = {"csv": lambda d: "csv", "json": lambda d: "json"}\ndef get_exporter(fmt: str):\n    if fmt not in EXPORTERS:\n        raise ValueError(f"Unsupported format: {fmt}")\n    return EXPORTERS[fmt]\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'try:\n    get_exporter("xml")\n    assert False\nexcept ValueError:\n    assert True', description: 'Raise ValueError on unknown format' }], explanation: 'Validate membership before indexing into `EXPORTERS`.' },
        { prompt: 'Fix `UserService` so it uses the injected `repo` instead of a hardcoded global dict.', starter_code: 'GLOBAL_DB = {}\nclass UserService:\n    def __init__(self, repo): self.repo = repo\n    def register(self, uid, name): GLOBAL_DB[uid] = name\n', solution_code: 'class UserService:\n    def __init__(self, repo): self.repo = repo\n    def register(self, uid, name): self.repo.save(uid, name)\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'class R:\n    def __init__(self): self.d = {}\n    def save(self, k, v): self.d[k] = v\nr = R(); UserService(r).register(1, "Ada"); assert r.d == {1: "Ada"}', description: 'Delegate to injected repo' }], explanation: 'Call `self.repo.save(uid, name)` to respect Dependency Inversion.' }
      ],
      writes: [
        { prompt: 'Write `apply_discount(price: float, tier: str) -> float` using a strategy dictionary for `"gold"` (20% off), `"silver"` (10% off), and default (0% off).', starter_code: 'def apply_discount(price: float, tier: str) -> float:\n    pass\n', solution_code: 'DISCOUNTS = {"gold": 0.20, "silver": 0.10}\n\ndef apply_discount(price: float, tier: str) -> float:\n    rate = DISCOUNTS.get(tier.lower(), 0.0)\n    return round(price * (1 - rate), 2)\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert apply_discount(100.0, "gold") == 80.0 and apply_discount(100.0, "bronze") == 100.0', description: 'Strategy-based discount' }], explanation: 'Look up the discount rate in `DISCOUNTS` with a default of `0.0`.' },
        { prompt: 'Write `EventBus` with `subscribe(event, fn)` and `emit(event, data)` that invokes all subscribed callbacks in order.', starter_code: 'class EventBus:\n    pass\n', solution_code: 'class EventBus:\n    def __init__(self):\n        self._listeners = {}\n    def subscribe(self, event: str, fn):\n        self._listeners.setdefault(event, []).append(fn)\n    def emit(self, event: str, data=None):\n        for fn in self._listeners.get(event, []):\n            fn(data)\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'bus = EventBus(); out = []; bus.subscribe("ok", out.append); bus.emit("ok", 42); assert out == [42]', description: 'Observer / EventBus pattern' }], explanation: 'Maintain a list of subscribers per event name.' },
        { prompt: 'Write `create_shape(kind: str, size: float)` factory returning `{"type": "square", "area": size**2}` for `"square"` or `{"type": "circle", "area": round(3.14159 * size**2, 2)}` for `"circle"`.', starter_code: 'def create_shape(kind: str, size: float) -> dict:\n    pass\n', solution_code: 'def create_shape(kind: str, size: float) -> dict:\n    if kind == "square":\n        return {"type": "square", "area": round(size ** 2, 2)}\n    if kind == "circle":\n        return {"type": "circle", "area": round(3.14159 * (size ** 2), 2)}\n    raise ValueError(f"Unknown shape: {kind}")\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert create_shape("square", 4) == {"type": "square", "area": 16}', description: 'Shape factory' }], explanation: 'Validate `kind` and return the constructed representation.' }
      ]
    }
  ),

  makeLesson(44, 'Professional Python Workflows & Architecture', '44.6', 'Packaging, pyproject.toml & CI/CD', 'packaging_and_cicd', 'packaging_cicd', ['44.5'],
    ['Configure Python packages with pyproject.toml', 'Understand src-layout project structures', 'Design GitHub Actions CI pipelines (lint, test, build)', 'Validate package metadata programmatically'],
    {
      micro1: {
        content: `### Modern Packaging with \`pyproject.toml\`\n\n\`pyproject.toml\` (PEP 517/518/621) is the unified standard for Python build backends, dependencies, and tool configs (\`pytest\`, \`ruff\`, \`mypy\`).\n\n\`\`\`python\nproject_meta = {\n    "name": "vyntax-cli",\n    "version": "1.2.0",\n    "requires-python": ">=3.11",\n}\nprint(f"{project_meta['name']}@{project_meta['version']}")\n\`\`\``,
        explanation: 'Using `src/` layout with `pyproject.toml` prevents accidental imports from the repo root during testing.',
        mental_model: '`pyproject.toml` is the single source of truth for how your Python package is built, tested, and distributed.'
      },
      micro2: {
        content: `### CI/CD Pipelines (Continuous Integration)\n\nA CI workflow automatically runs **linting**, **type checking**, and **pytest** on every Pull Request before code can be merged.\n\n\`\`\`python\nCI_STEPS = ["checkout", "setup-python", "install-deps", "ruff-lint", "pytest"]\nprint(" -> ".join(CI_STEPS))\n\`\`\``,
        explanation: 'Automating quality gates in CI catches regressions before they reach production.',
        mental_model: 'CI is an automated referee that runs your entire verification suite on a clean machine.'
      },
      mcqs: [
        { prompt: 'Which file is the modern PEP 621 standard for Python package metadata and build configuration?', options: ['pyproject.toml', 'package.json', 'Makefile.py', 'setup.cfg.py'], correct_answer: 'pyproject.toml', explanation: '`pyproject.toml` replaces legacy `setup.py` and scattered tool config files.' },
        { prompt: 'Why do professional Python libraries place code inside a `src/<pkg>/` directory?', options: ['It ensures tests run against the installed package rather than local source files', 'Python cannot import files outside `src/`', 'Git requires a `src/` folder', 'It speeds up floating-point math'], correct_answer: 'It ensures tests run against the installed package rather than local source files', explanation: 'The `src/` layout catches missing package data or broken imports early.' },
        { prompt: 'In a CI pipeline, what should happen if `pytest` exits with a non-zero exit code?', options: ['The CI job fails and blocks the Pull Request merge', 'The code is deployed anyway', 'Git deletes the branch', 'Python ignores the exit code'], correct_answer: 'The CI job fails and blocks the Pull Request merge', explanation: 'Non-zero exit codes signal test failures to CI runners like GitHub Actions.' }
      ],
      preds: [
        { code: 'steps = [("lint", 0), ("test", 0), ("build", 0)]\npassed = all(code == 0 for _, code in steps)\nprint(passed)', options: ['True', 'False', '0', 'None'], correct_answer: 'True', explanation: 'Every step exited with `0`, so `all(...)` returns `True`.' },
        { code: 'ver = (3, 12)\nprint(ver >= (3, 11))', options: ['True', 'False', 'TypeError', 'None'], correct_answer: 'True', explanation: 'Tuple comparison compares major `(3 == 3)` then minor `(12 >= 11)` -> `True`.' }
      ],
      blanks: [
        { prompt: 'A directory becomes a traditional Python package when it contains an ___ file.', correct_answer: '__init__.py', accepted_answers: ['__init__.py'], explanation: '`__init__.py` marks a directory as a regular Python package.' },
        { prompt: 'In CI, exit code ___ indicates that all checks succeeded.', correct_answer: '0', accepted_answers: ['0'], explanation: 'POSIX convention uses `0` for success and non-zero for failure.' }
      ],
      orders: [
        { prompt: 'Order the stages of a standard Python CI/CD pipeline:', options: ['Deploy artifact', 'Run pytest suite', 'Checkout & install dependencies', 'Run linter & type checker'], correct_answer: ['Checkout & install dependencies', 'Run linter & type checker', 'Run pytest suite', 'Deploy artifact'], explanation: 'Install -> static checks -> tests -> deploy.' },
        { prompt: 'Order the lines to validate a package version tuple:', options: ['req = (3, 10)', 'cur = (3, 12)', 'assert cur >= req'], correct_answer: ['req = (3, 10)', 'cur = (3, 12)', 'assert cur >= req'], explanation: 'Define `req` and `cur` before asserting `cur >= req`.' }
      ],
      fixes: [
        { prompt: 'Fix `pipeline_passed(results: list[tuple[str, int]]) -> bool` so it returns `True` only when every step has exit code `0`.', starter_code: 'def pipeline_passed(results: list) -> bool:\n    return any(code == 0 for _, code in results)\n', solution_code: 'def pipeline_passed(results: list) -> bool:\n    return len(results) > 0 and all(code == 0 for _, code in results)\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert pipeline_passed([("lint", 0), ("test", 1)]) is False and pipeline_passed([("lint", 0), ("test", 0)]) is True', description: 'Require all steps to exit 0' }], explanation: 'Use `all(...)` instead of `any(...)` so one failing step fails the pipeline.' },
        { prompt: 'Fix `bump_patch(version: str) -> str` so `"1.2.9"` becomes `"1.2.10"`.', starter_code: 'def bump_patch(version: str) -> str:\n    a, b, c = version.split(".")\n    return f"{a}.{b}.{c + 1}"\n', solution_code: 'def bump_patch(version: str) -> str:\n    a, b, c = version.split(".")\n    return f"{a}.{b}.{int(c) + 1}"\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert bump_patch("1.2.9") == "1.2.10"', description: 'Increment patch as int' }], explanation: 'Convert `c` to `int` before adding `1`.' }
      ],
      writes: [
        { prompt: 'Write `validate_package_meta(meta: dict) -> list[str]` returning a list of missing required keys from `["name", "version", "description"]`.', starter_code: 'def validate_package_meta(meta: dict) -> list:\n    pass\n', solution_code: 'def validate_package_meta(meta: dict) -> list:\n    required = ["name", "version", "description"]\n    return [k for k in required if not meta.get(k)]\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert validate_package_meta({"name": "pkg", "version": "0.1.0"}) == ["description"]', description: 'Detect missing package metadata' }], explanation: 'Check each required key with `not meta.get(k)`.' },
        { prompt: 'Write `meets_python_req(current: tuple[int, int], min_req: tuple[int, int]) -> bool`.', starter_code: 'def meets_python_req(current: tuple, min_req: tuple) -> bool:\n    pass\n', solution_code: 'def meets_python_req(current: tuple, min_req: tuple) -> bool:\n    return current >= min_req\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert meets_python_req((3, 12), (3, 11)) is True and meets_python_req((3, 9), (3, 11)) is False', description: 'Compare version tuples' }], explanation: 'Python compares `(major, minor)` tuples lexicographically.' },
        { prompt: 'Write `first_failing_step(steps: list[tuple[str, int]]) -> str | None` returning the name of the first step with non-zero exit code, or `None`.', starter_code: 'def first_failing_step(steps: list):\n    pass\n', solution_code: 'def first_failing_step(steps: list):\n    for name, code in steps:\n        if code != 0:\n            return name\n    return None\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert first_failing_step([("lint", 0), ("test", 1), ("build", 0)]) == "test" and first_failing_step([("lint", 0)]) is None', description: 'Find first failing CI step' }], explanation: 'Return the first step name where `code != 0`, otherwise `None`.' }
      ]
    }
  ),

  // =========================================================================
  // UNIT 45: Modern Backend Engineering: FastAPI, Auth & PostgreSQL (Stage I)
  // =========================================================================
  makeLesson(45, 'Modern Backend Engineering: FastAPI, Auth & PostgreSQL', '45.1', 'FastAPI & Pydantic Validation', 'fastapi_pydantic', 'backend_fastapi', ['27.4'],
    ['Design type-safe REST endpoints with FastAPI', 'Validate request payloads using Pydantic-style schemas', 'Return proper HTTP status codes (200, 201, 404, 422)', 'Implement schema validation helpers in Python'],
    {
      micro1: {
        content: `### FastAPI & Type-Driven Validation\n\nFastAPI uses Python type hints and **Pydantic** models to automatically validate JSON payloads, generate OpenAPI docs, and return \`422 Unprocessable Entity\` on invalid input.\n\n\`\`\`python\n# FastAPI pattern:\n# @app.post("/users", status_code=201)\n# def create_user(user: UserCreate): return user\n\ndef validate_user_payload(data: dict) -> dict:\n    if not isinstance(data.get("age"), int) or data["age"] < 0:\n        raise ValueError("422: age must be a non-negative int")\n    return data\n\`\`\``,
        explanation: 'Validating inputs at the API boundary prevents malformed data from reaching your database.',
        mental_model: 'Think of Pydantic as a bouncer at your API door: invalid JSON is rejected with 422 before your route handler even runs.'
      },
      micro2: {
        content: `### Path Parameters, Query Parameters & Dependency Injection\n\nFastAPI distinguishes path params (\`/items/{item_id}\`), query params (\`?limit=10\`), and request bodies cleanly.\n\n\`\`\`python\ndef paginate(items: list, skip: int = 0, limit: int = 10) -> list:\n    return items[skip : skip + limit]\n\nprint(paginate([1, 2, 3, 4, 5], skip=1, limit=2))\n\`\`\``,
        explanation: 'Pagination protects your backend from returning unbounded database result sets.',
        mental_model: 'Every public list endpoint needs `skip` and `limit` bounds.'
      },
      mcqs: [
        { prompt: 'Which HTTP status code does FastAPI return automatically when a request body fails Pydantic validation?', options: ['422 Unprocessable Entity', '200 OK', '500 Internal Server Error', '301 Moved Permanently'], correct_answer: '422 Unprocessable Entity', explanation: 'FastAPI returns `422` with structured field-level error details when validation fails.' },
        { prompt: 'Which HTTP method and status code are standard for creating a new resource in REST?', options: ['POST returning 201 Created', 'GET returning 204', 'DELETE returning 201', 'PUT returning 404'], correct_answer: 'POST returning 201 Created', explanation: '`POST` creates a new resource and `201 Created` signals successful creation.' },
        { prompt: 'What does FastAPI\'s `Depends(...)` provide?', options: ['Dependency Injection for shared DB sessions, auth checks, and config', 'Automatic SQL table deletion', 'CSS styling', 'Python 2 compatibility'], correct_answer: 'Dependency Injection for shared DB sessions, auth checks, and config', explanation: '`Depends` resolves and injects reusable per-request dependencies cleanly.' }
      ],
      preds: [
        { code: 'items = ["a", "b", "c", "d", "e"]\nprint(items[1:4])', options: ["['b', 'c', 'd']", "['a', 'b', 'c']", "['b', 'c', 'd', 'e']", "['c', 'd']"], correct_answer: "['b', 'c', 'd']", explanation: 'Slicing `[1:4]` returns indices `1, 2, 3`.' },
        { code: 'status = 201\nprint(200 <= status < 300)', options: ['True', 'False', '201', 'None'], correct_answer: 'True', explanation: '2xx status codes (`200 <= status < 300`) represent success.' }
      ],
      blanks: [
        { prompt: 'In FastAPI, define a GET route at `/health`:\n`@app.___("/health")`', correct_answer: 'get', accepted_answers: ['get'], explanation: '`@app.get("/health")` registers an HTTP GET handler.' },
        { prompt: 'Raise an HTTP 404 error in FastAPI:\n`raise HTTPException(status_code=___, detail="Not found")`', correct_answer: '404', accepted_answers: ['404'], explanation: '404 Not Found indicates the requested resource does not exist.' }
      ],
      orders: [
        { prompt: 'Order the lines to define a FastAPI app and root endpoint:', options: ['app = FastAPI()', 'from fastapi import FastAPI', '@app.get("/")', 'def root(): return {"ok": True}'], correct_answer: ['from fastapi import FastAPI', 'app = FastAPI()', '@app.get("/")', 'def root(): return {"ok": True}'], explanation: 'Import -> instantiate app -> decorate route -> define handler.' },
        { prompt: 'Order the lines to validate an API payload:', options: ['if "email" not in payload: raise ValueError("missing email")', 'payload = {"email": "a@b.com"}', 'print("valid")'], correct_answer: ['payload = {"email": "a@b.com"}', 'if "email" not in payload: raise ValueError("missing email")', 'print("valid")'], explanation: 'Define payload, validate required key, then proceed.' }
      ],
      fixes: [
        { prompt: 'Fix `validate_product(data: dict)` so it raises `ValueError` when `price <= 0` or `name` is empty.', starter_code: 'def validate_product(data: dict) -> dict:\n    if data.get("price", 0) < 0:\n        raise ValueError("Invalid price")\n    return data\n', solution_code: 'def validate_product(data: dict) -> dict:\n    if not str(data.get("name", "")).strip():\n        raise ValueError("Name required")\n    if data.get("price", 0) <= 0:\n        raise ValueError("Price must be positive")\n    return data\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'try:\n    validate_product({"name": "Book", "price": 0})\n    assert False\nexcept ValueError:\n    assert validate_product({"name": "Book", "price": 10})["price"] == 10', description: 'Reject zero/negative price and empty name' }], explanation: 'Reject `price <= 0` and empty/whitespace `name`.' },
        { prompt: 'Fix `paginate(items, page, size)` so `page=1` returns the first `size` items.', starter_code: 'def paginate(items: list, page: int, size: int) -> list:\n    start = page * size\n    return items[start : start + size]\n', solution_code: 'def paginate(items: list, page: int, size: int) -> list:\n    start = max(0, page - 1) * size\n    return items[start : start + size]\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert paginate([1, 2, 3, 4, 5], 1, 2) == [1, 2] and paginate([1, 2, 3, 4, 5], 2, 2) == [3, 4]', description: '1-indexed pagination' }], explanation: 'Subtract 1 from 1-indexed `page` before multiplying by `size`.' }
      ],
      writes: [
        { prompt: 'Write `create_item_endpoint(store: dict, item_id: str, payload: dict) -> tuple[int, dict]` returning `(201, payload)` if new, or `(409, {"error": "exists"})` if `item_id` already exists.', starter_code: 'def create_item_endpoint(store: dict, item_id: str, payload: dict) -> tuple:\n    pass\n', solution_code: 'def create_item_endpoint(store: dict, item_id: str, payload: dict) -> tuple:\n    if item_id in store:\n        return (409, {"error": "exists"})\n    store[item_id] = payload\n    return (201, payload)\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 's = {}; assert create_item_endpoint(s, "1", {"n": "A"}) == (201, {"n": "A"}); assert create_item_endpoint(s, "1", {"n": "A"})[0] == 409', description: '201 vs 409 conflict' }], explanation: 'Check for duplicate IDs and return HTTP 409 Conflict when already present.' },
        { prompt: 'Write `validate_schema(data: dict, required_types: dict) -> list[str]` returning a list of error strings for missing keys or wrong types.', starter_code: 'def validate_schema(data: dict, required_types: dict) -> list:\n    pass\n', solution_code: 'def validate_schema(data: dict, required_types: dict) -> list:\n    errors = []\n    for field, expected_type in required_types.items():\n        if field not in data:\n            errors.append(f"{field}: missing")\n        elif not isinstance(data[field], expected_type):\n            errors.append(f"{field}: expected {expected_type.__name__}")\n    return errors\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert validate_schema({"age": "20"}, {"name": str, "age": int}) == ["name: missing", "age: expected int"]', description: 'Schema field & type validation' }], explanation: 'Iterate over `required_types` and check both presence and `isinstance`.' },
        { prompt: 'Write `health_response(db_ok: bool, cache_ok: bool) -> tuple[int, dict]` returning `(200, {"status": "healthy"})` if both are True, else `(503, {"status": "degraded"})`.', starter_code: 'def health_response(db_ok: bool, cache_ok: bool) -> tuple:\n    pass\n', solution_code: 'def health_response(db_ok: bool, cache_ok: bool) -> tuple:\n    if db_ok and cache_ok:\n        return (200, {"status": "healthy"})\n    return (503, {"status": "degraded"})\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert health_response(True, True) == (200, {"status": "healthy"}) and health_response(True, False)[0] == 503', description: 'Health check status code' }], explanation: 'Return 503 Service Unavailable whenever a critical dependency is down.' }
      ]
    }
  ),

  makeLesson(45, 'Modern Backend Engineering: FastAPI, Auth & PostgreSQL', '45.2', 'Flask Fundamentals & Blueprints', 'flask_fundamentals', 'backend_flask', ['45.1'],
    ['Structure Flask apps using Blueprints and app factories', 'Handle request JSON and query parameters in Flask', 'Compare Flask (WSGI) and FastAPI (ASGI)', 'Build modular route dispatchers'],
    {
      micro1: {
        content: `### Flask App Factory & Blueprints\n\nFlask is a lightweight WSGI web framework. Larger Flask apps use **Blueprints** to group related routes (e.g. \`auth_bp\`, \`orders_bp\`) and an **app factory** (\`create_app()\`) for clean testing.\n\n\`\`\`python\n# Flask pattern:\n# bp = Blueprint("users", __name__, url_prefix="/users")\n# @bp.route("/<int:uid>")\n# def get_user(uid): return jsonify({"id": uid})\nprint("/users/42".startswith("/users"))\n\`\`\``,
        explanation: 'Blueprints keep large Flask codebases modular instead of putting all routes in one `app.py`.',
        mental_model: 'A Blueprint is a mountable sub-router that you plug into the main Flask app.'
      },
      micro2: {
        content: `### WSGI vs ASGI\n\nFlask traditionally runs on **WSGI** (synchronous request-per-worker), while FastAPI runs on **ASGI** (async event loop supporting WebSockets and high-concurrency I/O).\n\n\`\`\`python\ndef choose_framework(needs_websockets: bool) -> str:\n    return "FastAPI (ASGI)" if needs_websockets else "Flask or FastAPI"\n\nprint(choose_framework(True))\n\`\`\``,
        explanation: 'Use ASGI (FastAPI) for async I/O and WebSockets; WSGI (Flask) excels for classic sync services.',
        mental_model: 'WSGI is a single-lane tollbooth per worker; ASGI is an async multiplexor.'
      },
      mcqs: [
        { prompt: 'What is the purpose of a Flask `Blueprint`?', options: ['Modularizing routes, templates, and handlers into reusable components', 'Compiling SQL queries', 'Encrypting passwords', 'Running async WebSockets'], correct_answer: 'Modularizing routes, templates, and handlers into reusable components', explanation: 'Blueprints organize routes by domain (e.g. `/auth`, `/billing`) before registering them on the app.' },
        { prompt: 'In Flask, how do you return a JSON response with status code 201?', options: ['return jsonify(data), 201', 'return data.to_json(201)', 'print(json.dumps(data))', 'raise 201'], correct_answer: 'return jsonify(data), 201', explanation: 'Flask view functions accept a `(response, status_code)` tuple.' },
        { prompt: 'Why use an application factory `create_app(config)` in Flask?', options: ['Allows creating isolated app instances with different configs for dev, test, and prod', 'Makes global variables mandatory', 'Disables routing', 'Avoids installing Flask'], correct_answer: 'Allows creating isolated app instances with different configs for dev, test, and prod', explanation: 'App factories prevent import-time side effects and simplify pytest fixtures.' }
      ],
      preds: [
        { code: 'prefix = "/api/v1"\nroute = "/users"\nprint(prefix + route)', options: ['/api/v1/users', '/users/api/v1', '/api/v1', 'TypeError'], correct_answer: '/api/v1/users', explanation: 'Blueprint `url_prefix` prepends `/api/v1` to `/users`.' },
        { code: 'query = {"page": "3", "sort": "asc"}\nprint(int(query.get("page", 1)))', options: ['3', '"3"', '1', 'KeyError'], correct_answer: '3', explanation: '`query.get("page", 1)` returns `"3"`, converted to `int` -> `3`.' }
      ],
      blanks: [
        { prompt: 'Register a Blueprint on a Flask app:\n`app.___(auth_bp)`', correct_answer: 'register_blueprint', accepted_answers: ['register_blueprint'], explanation: '`app.register_blueprint(bp)` mounts the blueprint routes.' },
        { prompt: 'Access parsed JSON body in a Flask request:\n`data = request.___()`', correct_answer: 'get_json', accepted_answers: ['get_json'], explanation: '`request.get_json()` parses the incoming JSON request body.' }
      ],
      orders: [
        { prompt: 'Order the lines to define and register a Flask Blueprint:', options: ['app.register_blueprint(api_bp)', 'api_bp = Blueprint("api", __name__)', '@api_bp.route("/ping")'], correct_answer: ['api_bp = Blueprint("api", __name__)', '@api_bp.route("/ping")', 'app.register_blueprint(api_bp)'], explanation: 'Create blueprint -> attach route -> register on app.' },
        { prompt: 'Order the lines for a Flask app factory:', options: ['def create_app():', '    app = Flask(__name__)', '    return app'], correct_answer: ['def create_app():', '    app = Flask(__name__)', '    return app'], explanation: 'Define factory, instantiate Flask, and return it.' }
      ],
      fixes: [
        { prompt: 'Fix `join_route(prefix, path)` so it never produces double slashes like `"/api//users"`.', starter_code: 'def join_route(prefix: str, path: str) -> str:\n    return prefix + path\n', solution_code: 'def join_route(prefix: str, path: str) -> str:\n    return "/" + "/".join(p for p in [prefix.strip("/"), path.strip("/")] if p)\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert join_route("/api/", "/users") == "/api/users"', description: 'Normalize slashes' }], explanation: 'Strip leading/trailing slashes on segments before joining with `"/"`.' },
        { prompt: 'Fix `parse_limit(args: dict)` so invalid non-numeric `"limit"` falls back to `10`.', starter_code: 'def parse_limit(args: dict) -> int:\n    return int(args.get("limit", 10))\n', solution_code: 'def parse_limit(args: dict) -> int:\n    try:\n        return max(1, int(args.get("limit", 10)))\n    except (TypeError, ValueError):\n        return 10\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert parse_limit({"limit": "abc"}) == 10 and parse_limit({"limit": "25"}) == 25', description: 'Safe query param parsing' }], explanation: 'Catch `ValueError` and `TypeError` when converting query string values.' }
      ],
      writes: [
        { prompt: 'Write `MiniRouter` with `route(path, fn)` and `dispatch(path)` returning `fn()` or `(404, "Not Found")` if unregistered.', starter_code: 'class MiniRouter:\n    pass\n', solution_code: 'class MiniRouter:\n    def __init__(self):\n        self._routes = {}\n    def route(self, path: str, fn):\n        self._routes[path] = fn\n    def dispatch(self, path: str):\n        if path not in self._routes:\n            return (404, "Not Found")\n        return self._routes[path]()\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'r = MiniRouter(); r.route("/hi", lambda: (200, "hi")); assert r.dispatch("/hi") == (200, "hi") and r.dispatch("/x") == (404, "Not Found")', description: 'Minimal WSGI router' }], explanation: 'Store path-to-handler mappings in a dictionary and return 404 on misses.' },
        { prompt: 'Write `mount_blueprint(routes: dict, prefix: str, bp_routes: dict) -> dict` merging blueprint routes under `prefix` into `routes`.', starter_code: 'def mount_blueprint(routes: dict, prefix: str, bp_routes: dict) -> dict:\n    pass\n', solution_code: 'def mount_blueprint(routes: dict, prefix: str, bp_routes: dict) -> dict:\n    merged = dict(routes)\n    p = "/" + prefix.strip("/") if prefix.strip("/") else ""\n    for path, handler in bp_routes.items():\n        clean_p = path[1:] if path.startswith("/") else path\n        merged[f"{p}/{clean_p}"] = handler\n    return merged\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert mount_blueprint({"/": "home"}, "/api", {"/users": "list"}) == {"/": "home", "/api/users": "list"}', description: 'Mount blueprint routes' }], explanation: 'Normalize the prefix and prepend it to each blueprint path.' },
        { prompt: 'Write `build_error_json(code: int, message: str) -> tuple[dict, int]`.', starter_code: 'def build_error_json(code: int, message: str) -> tuple:\n    pass\n', solution_code: 'def build_error_json(code: int, message: str) -> tuple:\n    return ({"error": {"code": code, "message": message}}, code)\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert build_error_json(400, "Bad input") == ({"error": {"code": 400, "message": "Bad input"}}, 400)', description: 'Structured error response' }], explanation: 'Return `(body_dict, status_code)` matching Flask convention.' }
      ]
    }
  ),

  makeLesson(45, 'Modern Backend Engineering: FastAPI, Auth & PostgreSQL', '45.3', 'Authentication & JWT Tokens', 'authentication_and_jwt', 'backend_auth', ['45.2'],
    ['Hash passwords securely with salt (never plaintext)', 'Understand JWT structure: header.payload.signature', 'Verify HMAC signatures and token expiration', 'Implement token signing and verification in Python'],
    {
      micro1: {
        content: `### Password Hashing & Salting\n\nNever store plaintext passwords. Always hash with a per-user random **salt** using a slow key-derivation function (\`hashlib.pbkdf2_hmac\`, \`bcrypt\`, or \`argon2\`).\n\n\`\`\`python\nimport hashlib\n\ndef hash_password(password: str, salt: bytes) -> str:\n    return hashlib.pbkdf2_hmac("sha256", password.encode(), salt, 1000).hex()\n\nprint(len(hash_password("secret", b"salt123")))\n\`\`\``,
        explanation: 'Salted hashing defeats rainbow-table attacks even if two users pick the same password.',
        mental_model: 'Hashing is a one-way blender: you can verify a password by blending it again and comparing results, never un-blend it.'
      },
      micro2: {
        content: `### JSON Web Tokens (JWT)\n\nA JWT has three Base64URL segments separated by dots: \`header.payload.signature\`. The signature is computed using **HMAC-SHA256** with your server secret.\n\n\`\`\`python\nimport hmac, hashlib\n\ndef sign(msg: str, secret: str) -> str:\n    return hmac.new(secret.encode(), msg.encode(), hashlib.sha256).hexdigest()\n\nprint(len(sign("user=1", "key")))\n\`\`\``,
        explanation: 'The payload is Base64-encoded (readable by anyone), NOT encrypted; the signature guarantees it wasn\'t tampered with.',
        mental_model: 'A JWT is a signed boarding pass: anyone can read the seat number, but only the airline can forge the cryptographic stamp.'
      },
      mcqs: [
        { prompt: 'Why is a JWT payload readable if someone intercepts the token?', options: ['It is Base64URL-encoded, not encrypted', 'HMAC is plaintext', 'HTTP strips encryption', 'Python strings are global'], correct_answer: 'It is Base64URL-encoded, not encrypted', explanation: 'Never put secrets like passwords inside a JWT payload; anyone can decode Base64.' },
        { prompt: 'Why use `hmac.compare_digest(a, b)` instead of `a == b` when verifying signatures?', options: ['Prevents timing side-channel attacks', 'It is shorter to type', 'It ignores case', 'It hashes the string automatically'], correct_answer: 'Prevents timing side-channel attacks', explanation: '`compare_digest` runs in constant time regardless of where two strings differ.' },
        { prompt: 'Which claim in a JWT specifies when the token expires?', options: ['exp', 'sub', 'iat', 'iss'], correct_answer: 'exp', explanation: '`exp` (Expiration Time) is the standard Unix timestamp claim for token expiry.' }
      ],
      preds: [
        { code: 'token = "hdr.pay.sig"\nprint(len(token.split(".")))', options: ['3', '2', '1', '4'], correct_answer: '3', explanation: 'A compact JWT always consists of 3 dot-separated parts.' },
        { code: 'import hmac\nprint(hmac.compare_digest("abc", "abc"))', options: ['True', 'False', 'None', 'TypeError'], correct_answer: 'True', explanation: 'Identical digests return `True`.' }
      ],
      blanks: [
        { prompt: 'Compare two cryptographic signatures in constant time:\n`hmac.___(sig1, sig2)`', correct_answer: 'compare_digest', accepted_answers: ['compare_digest'], explanation: '`hmac.compare_digest` prevents timing leaks.' },
        { prompt: 'The HTTP header for sending a JWT is:\n`Authorization: ___ <token>`', correct_answer: 'Bearer', accepted_answers: ['Bearer'], explanation: 'Standard OAuth2/JWT requests use the `Bearer` scheme.' }
      ],
      orders: [
        { prompt: 'Order the steps to verify an incoming JWT:', options: ['Check payload `exp` > current time', 'Split token into header, payload, signature', 'Verify HMAC signature with server secret'], correct_answer: ['Split token into header, payload, signature', 'Verify HMAC signature with server secret', 'Check payload `exp` > current time'], explanation: 'Parse structure -> verify signature -> check expiration.' },
        { prompt: 'Order the lines to compute an HMAC-SHA256 hex signature:', options: ['import hmac, hashlib', 'sig = hmac.new(b"secret", b"data", hashlib.sha256).hexdigest()', 'print(sig)'], correct_answer: ['import hmac, hashlib', 'sig = hmac.new(b"secret", b"data", hashlib.sha256).hexdigest()', 'print(sig)'], explanation: 'Import modules, compute HMAC, then print.' }
      ],
      fixes: [
        { prompt: 'Fix `is_token_expired(payload: dict, now: int) -> bool` so expired tokens (`exp <= now`) return `True`.', starter_code: 'def is_token_expired(payload: dict, now: int) -> bool:\n    return payload.get("exp", 0) > now\n', solution_code: 'def is_token_expired(payload: dict, now: int) -> bool:\n    return payload.get("exp", 0) <= now\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert is_token_expired({"exp": 100}, 105) is True and is_token_expired({"exp": 200}, 105) is False', description: 'Check exp <= now' }], explanation: 'A token is expired when `exp <= now`.' },
        { prompt: 'Fix `extract_bearer(header: str) -> str | None` so it returns the token after `"Bearer "` or `None`.', starter_code: 'def extract_bearer(header: str):\n    return header.split(" ")[1]\n', solution_code: 'def extract_bearer(header: str):\n    if not header or not header.startswith("Bearer "):\n        return None\n    return header[7:].strip() or None\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert extract_bearer("Bearer tok123") == "tok123" and extract_bearer("Basic abc") is None', description: 'Safe Bearer extraction' }], explanation: 'Validate the `"Bearer "` prefix before slicing to avoid `IndexError`.' }
      ],
      writes: [
        { prompt: 'Write `sign_payload(payload: dict, secret: str) -> str` returning `<b64_payload>.<hmac_hex>` using `base64.urlsafe_b64encode` and `hmac`.', starter_code: 'import json, base64, hmac, hashlib\n\ndef sign_payload(payload: dict, secret: str) -> str:\n    pass\n', solution_code: 'import json, base64, hmac, hashlib\n\ndef sign_payload(payload: dict, secret: str) -> str:\n    raw = json.dumps(payload, sort_keys=True).encode()\n    b64 = base64.urlsafe_b64encode(raw).decode()\n    sig = hmac.new(secret.encode(), b64.encode(), hashlib.sha256).hexdigest()\n    return f"{b64}.{sig}"\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'tok = sign_payload({"sub": "u1"}, "sec"); assert len(tok.split(".")) == 2', description: 'Sign payload with HMAC' }], explanation: 'Encode JSON payload to Base64URL, then sign with HMAC-SHA256.' },
        { prompt: 'Write `verify_signed_payload(token: str, secret: str) -> dict | None` that verifies the signature created by `sign_payload` and returns the decoded dict or `None`.', starter_code: 'import json, base64, hmac, hashlib\n\ndef verify_signed_payload(token: str, secret: str):\n    pass\n', solution_code: 'import json, base64, hmac, hashlib\n\ndef verify_signed_payload(token: str, secret: str):\n    if "." not in token:\n        return None\n    b64, sig = token.split(".", 1)\n    expected = hmac.new(secret.encode(), b64.encode(), hashlib.sha256).hexdigest()\n    if not hmac.compare_digest(sig, expected):\n        return None\n    return json.loads(base64.urlsafe_b64decode(b64.encode()).decode())\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'import json, base64, hmac, hashlib\nraw = base64.urlsafe_b64encode(b\'{"sub":"u1"}\').decode()\nsig = hmac.new(b"k", raw.encode(), hashlib.sha256).hexdigest()\nassert verify_signed_payload(f"{raw}.{sig}", "k") == {"sub": "u1"} and verify_signed_payload(f"{raw}.bad", "k") is None', description: 'Verify and decode token' }], explanation: 'Recompute HMAC and compare with `hmac.compare_digest` before decoding.' },
        { prompt: 'Write `verify_password(password: str, salt: bytes, stored_hash: str) -> bool` using `hashlib.pbkdf2_hmac`.', starter_code: 'import hashlib, hmac\n\ndef verify_password(password: str, salt: bytes, stored_hash: str) -> bool:\n    pass\n', solution_code: 'import hashlib, hmac\n\ndef verify_password(password: str, salt: bytes, stored_hash: str) -> bool:\n    cand = hashlib.pbkdf2_hmac("sha256", password.encode(), salt, 1000).hex()\n    return hmac.compare_digest(cand, stored_hash)\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'import hashlib\nh = hashlib.pbkdf2_hmac("sha256", b"pw", b"s", 1000).hex()\nassert verify_password("pw", b"s", h) is True and verify_password("wrong", b"s", h) is False', description: 'Verify salted PBKDF2 hash' }], explanation: 'Hash the candidate password with the same salt and compare in constant time.' }
      ]
    }
  ),

  makeLesson(45, 'Modern Backend Engineering: FastAPI, Auth & PostgreSQL', '45.4', 'Authorization & Role-Based Access Control', 'authorization_rbac', 'backend_authz', ['45.3'],
    ['Distinguish Authentication (401) from Authorization (403)', 'Implement Role-Based Access Control (RBAC) decorators', 'Enforce resource ownership checks', 'Design permission matrices cleanly'],
    {
      micro1: {
        content: `### Authentication (401) vs Authorization (403)\n\n- **401 Unauthorized**: "Who are you?" (missing or invalid token).\n- **403 Forbidden**: "I know who you are, but you don't have permission for this action."\n\n\`\`\`python\nROLE_PERMS = {"admin": {"read", "write", "delete"}, "viewer": {"read"}}\nprint("delete" in ROLE_PERMS["viewer"])\n\`\`\``,
        explanation: 'Returning accurate 401 vs 403 status codes makes client error handling unambiguous.',
        mental_model: 'Authentication is showing your ID at the building entrance; Authorization is whether your badge opens the server room.'
      },
      micro2: {
        content: `### Ownership Checks (Preventing IDOR)\n\nEven if a user has the \`"user"\` role, they must only edit their *own* resources unless they are an \`"admin"\`. Failing to check ownership causes **IDOR** (Insecure Direct Object Reference) vulnerabilities.\n\n\`\`\`python\ndef can_edit(user: dict, resource_owner_id: int) -> bool:\n    return user["role"] == "admin" or user["id"] == resource_owner_id\n\nprint(can_edit({"id": 5, "role": "user"}, 9))\n\`\`\``,
        explanation: 'Always check both role permissions AND resource ownership.',
        mental_model: 'Role check = capability; ownership check = scope.'
      },
      mcqs: [
        { prompt: 'A logged-in `"viewer"` tries to `DELETE /posts/1`. Which HTTP status code should the API return?', options: ['403 Forbidden', '401 Unauthorized', '200 OK', '404 Not Found'], correct_answer: '403 Forbidden', explanation: 'The user is authenticated, but lacks the permission to delete.' },
        { prompt: 'What vulnerability occurs when `/invoices/102` returns another user\'s invoice just by changing the ID in the URL?', options: ['IDOR (Insecure Direct Object Reference)', 'SQL Injection', 'Buffer Overflow', 'CSRF'], correct_answer: 'IDOR (Insecure Direct Object Reference)', explanation: 'Missing ownership verification lets attackers enumerate object IDs.' },
        { prompt: 'How does RBAC simplify permission management?', options: ['Permissions are grouped into roles assigned to users rather than per-user ACLs', 'Every user gets admin rights', 'Passwords are no longer needed', 'Databases become schema-less'], correct_answer: 'Permissions are grouped into roles assigned to users rather than per-user ACLs', explanation: 'RBAC maps `User -> Role -> Permissions` cleanly.' }
      ],
      preds: [
        { code: 'perms = {"editor": {"read", "write"}}\nprint("write" in perms.get("editor", set()))', options: ['True', 'False', 'None', 'KeyError'], correct_answer: 'True', explanation: '`"write"` is in the editor permission set.' },
        { code: 'user = {"id": 2, "role": "user"}\nprint(user["role"] == "admin" or user["id"] == 2)', options: ['True', 'False', 'None', 'KeyError'], correct_answer: 'True', explanation: 'The user owns resource `2`, so the ownership check passes.' }
      ],
      blanks: [
        { prompt: 'Return HTTP ___ when an unauthenticated request lacks a valid token.', correct_answer: '401', accepted_answers: ['401'], explanation: '401 signals missing or invalid authentication credentials.' },
        { prompt: 'Return HTTP ___ when an authenticated user lacks required permissions.', correct_answer: '403', accepted_answers: ['403'], explanation: '403 Forbidden signals insufficient authorization.' }
      ],
      orders: [
        { prompt: 'Order the security checks for `DELETE /notes/{id}`:', options: ['Verify JWT (401 if invalid)', 'Check user owns note or is admin (403 if not)', 'Delete note from database'], correct_answer: ['Verify JWT (401 if invalid)', 'Check user owns note or is admin (403 if not)', 'Delete note from database'], explanation: 'Authenticate -> Authorize -> Mutate.' },
        { prompt: 'Order the lines to check role permission:', options: ['ROLES = {"admin": {"delete"}}', 'allowed = "delete" in ROLES.get("user", set())', 'print(allowed)'], correct_answer: ['ROLES = {"admin": {"delete"}}', 'allowed = "delete" in ROLES.get("user", set())', 'print(allowed)'], explanation: 'Define roles table, check membership, then print.' }
      ],
      fixes: [
        { prompt: 'Fix `authorize(user, resource_owner_id)` so non-admin users cannot access another user\'s resource.', starter_code: 'def authorize(user: dict, resource_owner_id: int) -> bool:\n    return user["role"] == "user" or user["role"] == "admin"\n', solution_code: 'def authorize(user: dict, resource_owner_id: int) -> bool:\n    return user.get("role") == "admin" or user.get("id") == resource_owner_id\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert authorize({"id": 1, "role": "user"}, 2) is False and authorize({"id": 1, "role": "admin"}, 2) is True', description: 'Enforce ownership or admin' }], explanation: 'Check `user["id"] == resource_owner_id` for non-admin users.' },
        { prompt: 'Fix `has_permission(role, perm, matrix)` so unknown roles safely return `False`.', starter_code: 'def has_permission(role: str, perm: str, matrix: dict) -> bool:\n    return perm in matrix[role]\n', solution_code: 'def has_permission(role: str, perm: str, matrix: dict) -> bool:\n    return perm in matrix.get(role, set())\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert has_permission("guest", "read", {"admin": {"read"}}) is False', description: 'Safe unknown role lookup' }], explanation: 'Use `matrix.get(role, set())` to avoid `KeyError`.' }
      ],
      writes: [
        { prompt: 'Write `require_role(allowed_roles: set[str])` decorator that checks `user["role"]` (first arg) and raises `PermissionError` if not allowed.', starter_code: 'def require_role(allowed_roles: set):\n    pass\n', solution_code: 'def require_role(allowed_roles: set):\n    def decorator(fn):\n        def wrapper(user: dict, *args, **kwargs):\n            if user.get("role") not in allowed_roles:\n                raise PermissionError("Forbidden")\n            return fn(user, *args, **kwargs)\n        return wrapper\n    return decorator\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: '@require_role({"admin"})\ndef wipe(u): return "done"\nassert wipe({"role": "admin"}) == "done"\ntry:\n    wipe({"role": "guest"})\n    assert False\nexcept PermissionError:\n    assert True', description: 'RBAC decorator' }], explanation: 'Wrap the function to validate `user.get("role") in allowed_roles` before calling `fn`.' },
        { prompt: 'Write `check_access(user: dict | None, required_role: str) -> int` returning `401` if `user is None`, `403` if role mismatches, or `200` if allowed.', starter_code: 'def check_access(user, required_role: str) -> int:\n    pass\n', solution_code: 'def check_access(user, required_role: str) -> int:\n    if user is None:\n        return 401\n    if user.get("role") != required_role:\n        return 403\n    return 200\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert check_access(None, "admin") == 401 and check_access({"role": "user"}, "admin") == 403 and check_access({"role": "admin"}, "admin") == 200', description: '401 vs 403 vs 200' }], explanation: 'Check authentication (`user is None`) before authorization (`role != required_role`).' },
        { prompt: 'Write `effective_permissions(roles: list[str], matrix: dict[str, set[str]]) -> set[str]` returning the union of permissions across all assigned roles.', starter_code: 'def effective_permissions(roles: list, matrix: dict) -> set:\n    pass\n', solution_code: 'def effective_permissions(roles: list, matrix: dict) -> set:\n    perms = set()\n    for r in roles:\n        perms |= matrix.get(r, set())\n    return perms\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert effective_permissions(["reader", "writer"], {"reader": {"read"}, "writer": {"write"}}) == {"read", "write"}', description: 'Union of role permissions' }], explanation: 'Union each role\'s permission set using `|=`.' }
      ]
    }
  ),

  makeLesson(45, 'Modern Backend Engineering: FastAPI, Auth & PostgreSQL', '45.5', 'SQLAlchemy ORM & PostgreSQL', 'sqlalchemy_postgresql', 'backend_database', ['45.4', '26.6'],
    ['Understand ORM models, sessions, and migrations', 'Compare PostgreSQL features (JSONB, ACID, connection pooling) with SQLite', 'Prevent N+1 query problems with eager loading', 'Implement safe parameterized queries and repository CRUD using sqlite3'],
    {
      micro1: {
        content: `### SQLAlchemy ORM & PostgreSQL\n\n**SQLAlchemy** maps Python classes to PostgreSQL tables. PostgreSQL adds production features like concurrent writes, \`JSONB\`, \`SERIAL/IDENTITY\`, and connection pooling.\n\n\`\`\`python\n# SQLAlchemy pattern:\n# class User(Base):\n#     __tablename__ = "users"\n#     id: Mapped[int] = mapped_column(primary_key=True)\n#     email: Mapped[str] = mapped_column(unique=True)\nprint("ORM maps Python classes -> SQL tables")\n\`\`\``,
        explanation: 'ORMs prevent SQL injection by parameterizing queries automatically.',
        mental_model: 'An ORM session is a unit-of-work staging area: you add/modify objects and `commit()` atomically.'
      },
      micro2: {
        content: `### Avoiding the N+1 Query Problem\n\nIf you fetch 100 orders and run 1 query *per order* inside a loop to fetch its customer, you execute 101 queries! Use \`JOIN\` or \`joinedload\` to fetch everything in 1–2 queries.\n\n\`\`\`python\n# 1 query with JOIN beats 1 + N loop queries\norders = [{"id": 1, "user": "Ada"}, {"id": 2, "user": "Lin"}]\nprint(len(orders))\n\`\`\``,
        explanation: 'N+1 queries are the #1 cause of slow ORM-backed APIs.',
        mental_model: 'Batching queries with JOIN or `WHERE id IN (...)` eliminates round-trip latency.'
      },
      mcqs: [
        { prompt: 'What is the "N+1 query problem" in ORMs?', options: ['Executing 1 query for parent rows plus N separate queries in a loop for child rows', 'Having more than 1 primary key', 'Running SQLite without indexes', 'Using asyncpg'], correct_answer: 'Executing 1 query for parent rows plus N separate queries in a loop for child rows', explanation: 'Lazy-loading relationships inside a loop triggers N extra database round trips.' },
        { prompt: 'Why use connection pooling (e.g. SQLAlchemy `QueuePool`) with PostgreSQL?', options: ['Reuses open TCP/DB connections instead of paying handshake overhead on every request', 'Eliminates tables', 'Stores passwords in plaintext', 'Replaces HTTP'], correct_answer: 'Reuses open TCP/DB connections instead of paying handshake overhead on every request', explanation: 'Opening a new Postgres connection per HTTP request is slow and exhausts `max_connections`.' },
        { prompt: 'Which tool manages incremental database schema migrations for SQLAlchemy?', options: ['Alembic', 'Pytest', 'Uvicorn', 'Black'], correct_answer: 'Alembic', explanation: 'Alembic tracks versioned `upgrade()` and `downgrade()` schema migrations.' }
      ],
      preds: [
        { code: 'import sqlite3\nconn = sqlite3.connect(":memory:")\nconn.execute("CREATE TABLE t (id INTEGER PRIMARY KEY, name TEXT)")\nconn.execute("INSERT INTO t (name) VALUES (?)", ("Ada",))\nprint(conn.execute("SELECT name FROM t").fetchone()[0])', options: ['Ada', '("Ada",)', 'None', 'OperationalError'], correct_answer: 'Ada', explanation: '`fetchone()` returns `("Ada",)`, so index `0` is `"Ada"`.' },
        { code: 'ids = [1, 2, 3]\nplaceholders = ",".join("?" for _ in ids)\nprint(f"SELECT * FROM u WHERE id IN ({placeholders})")', options: ['SELECT * FROM u WHERE id IN (?,?,?)', 'SELECT * FROM u WHERE id IN (1,2,3)', 'SELECT * FROM u WHERE id IN (?)', 'SyntaxError'], correct_answer: 'SELECT * FROM u WHERE id IN (?,?,?)', explanation: 'One `?` placeholder per ID keeps the `IN` query safely parameterized.' }
      ],
      blanks: [
        { prompt: 'Always use ___ queries (e.g. `?` or `:name`) to prevent SQL injection.', correct_answer: 'parameterized', accepted_answers: ['parameterized', 'bound'], explanation: 'Parameterized queries separate SQL structure from user data.' },
        { prompt: 'In SQLAlchemy, persist staged session changes atomically with `session.___()`.', correct_answer: 'commit', accepted_answers: ['commit'], explanation: '`session.commit()` flushes and commits the transaction.' }
      ],
      orders: [
        { prompt: 'Order the lines to safely insert and query a row in `sqlite3`:', options: ['conn = sqlite3.connect(":memory:")', 'conn.execute("CREATE TABLE u (name TEXT)")', 'conn.execute("INSERT INTO u VALUES (?)", ("Bob",))', 'print(conn.execute("SELECT * FROM u").fetchall())'], correct_answer: ['conn = sqlite3.connect(":memory:")', 'conn.execute("CREATE TABLE u (name TEXT)")', 'conn.execute("INSERT INTO u VALUES (?)", ("Bob",))', 'print(conn.execute("SELECT * FROM u").fetchall())'], explanation: 'Connect -> create table -> insert -> query.' },
        { prompt: 'Order the SQLAlchemy transaction lifecycle:', options: ['session.rollback() on error', 'session.add(obj)', 'session.commit()'], correct_answer: ['session.add(obj)', 'session.commit()', 'session.rollback() on error'], explanation: 'Stage object, commit, and rollback if an exception occurs.' }
      ],
      fixes: [
        { prompt: 'Fix `find_user(conn, email)` so it uses a parameterized query instead of f-string interpolation.', starter_code: 'def find_user(conn, email: str):\n    return conn.execute(f"SELECT * FROM users WHERE email = \'{email}\'").fetchone()\n', solution_code: 'def find_user(conn, email: str):\n    return conn.execute("SELECT * FROM users WHERE email = ?", (email,)).fetchone()\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'import sqlite3; c = sqlite3.connect(":memory:"); c.execute("CREATE TABLE users (email TEXT)"); c.execute("INSERT INTO users VALUES (?)", ("a@b.com",)); assert find_user(c, "a@b.com") == ("a@b.com",)', description: 'Prevent SQL injection' }], explanation: 'Pass `(email,)` as a parameter tuple to `conn.execute`.' },
        { prompt: 'Fix `batch_lookup(users_by_id, order_user_ids)` so it fetches users in a single pass instead of returning missing keys with KeyError.', starter_code: 'def batch_lookup(users_by_id: dict, order_user_ids: list) -> list:\n    return [users_by_id[uid] for uid in order_user_ids]\n', solution_code: 'def batch_lookup(users_by_id: dict, order_user_ids: list) -> list:\n    return [users_by_id.get(uid) for uid in order_user_ids]\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert batch_lookup({1: "Ada"}, [1, 2]) == ["Ada", None]', description: 'Safe batch lookup' }], explanation: 'Use `.get(uid)` to handle missing foreign keys gracefully.' }
      ],
      writes: [
        { prompt: 'Write `UserRepo` backed by an in-memory `sqlite3` connection with `create(name, email)` and `get_by_email(email)` returning `(id, name, email)` or `None`.', starter_code: 'import sqlite3\n\nclass UserRepo:\n    pass\n', solution_code: 'import sqlite3\n\nclass UserRepo:\n    def __init__(self):\n        self.conn = sqlite3.connect(":memory:")\n        self.conn.execute("CREATE TABLE users (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT, email TEXT UNIQUE)")\n    def create(self, name: str, email: str) -> int:\n        cur = self.conn.execute("INSERT INTO users (name, email) VALUES (?, ?)", (name, email))\n        self.conn.commit()\n        return cur.lastrowid\n    def get_by_email(self, email: str):\n        return self.conn.execute("SELECT id, name, email FROM users WHERE email = ?", (email,)).fetchone()\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'r = UserRepo(); uid = r.create("Ada", "ada@py.org"); assert r.get_by_email("ada@py.org") == (uid, "Ada", "ada@py.org") and r.get_by_email("x") is None', description: 'SQLite Repository CRUD' }], explanation: 'Use parameterized SQL statements and `cur.lastrowid`.' },
        { prompt: 'Write `build_in_query(table: str, col: str, values: list) -> tuple[str, tuple]` returning `("SELECT * FROM <table> WHERE <col> IN (?,?,...)", tuple(values))`.', starter_code: 'def build_in_query(table: str, col: str, values: list) -> tuple:\n    pass\n', solution_code: 'def build_in_query(table: str, col: str, values: list) -> tuple:\n    if not values:\n        return (f"SELECT * FROM {table} WHERE 1=0", ())\n    ph = ",".join("?" for _ in values)\n    return (f"SELECT * FROM {table} WHERE {col} IN ({ph})", tuple(values))\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert build_in_query("orders", "id", [10, 20]) == ("SELECT * FROM orders WHERE id IN (?,?)", (10, 20))', description: 'Parameterized IN query builder' }], explanation: 'Generate one `?` per value and return the values as a tuple.' },
        { prompt: 'Write `transactional_transfer(balances: dict, src: str, dst: str, amount: int) -> bool` that atomically transfers `amount` if `balances.get(src, 0) >= amount`, otherwise leaves `balances` unchanged and returns `False`.', starter_code: 'def transactional_transfer(balances: dict, src: str, dst: str, amount: int) -> bool:\n    pass\n', solution_code: 'def transactional_transfer(balances: dict, src: str, dst: str, amount: int) -> bool:\n    if amount <= 0 or balances.get(src, 0) < amount or dst not in balances:\n        return False\n    balances[src] -= amount\n    balances[dst] += amount\n    return True\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'b = {"a": 100, "b": 50}; assert transactional_transfer(b, "a", "b", 40) is True and b == {"a": 60, "b": 90}; assert transactional_transfer(b, "a", "b", 999) is False and b == {"a": 60, "b": 90}', description: 'Atomic balance transfer' }], explanation: 'Validate all preconditions before mutating either account.' }
      ]
    }
  ),

  makeLesson(45, 'Modern Backend Engineering: FastAPI, Auth & PostgreSQL', '45.6', 'API Deployment, Docker & Production Readiness', 'api_deployment_docker', 'backend_deployment', ['45.5'],
    ['Containerize Python APIs with Docker and multi-stage builds', 'Configure environment variables via 12-factor app principles', 'Implement graceful health checks and rate limiting', 'Understand ASGI workers (Uvicorn/Gunicorn)'],
    {
      micro1: {
        content: `### 12-Factor Config & Dockerizing Python\n\nProduction APIs read secrets (\`DATABASE_URL\`, \`JWT_SECRET\`) from **environment variables**, never hardcoded in source files. Docker packages Python + dependencies into a reproducible container.\n\n\`\`\`python\nimport os\n\ndef load_config(env: dict) -> dict:\n    if "DATABASE_URL" not in env:\n        raise RuntimeError("Missing DATABASE_URL")\n    return {"db": env["DATABASE_URL"], "debug": env.get("DEBUG") == "1"}\n\`\`\``,
        explanation: 'Failing fast at startup when required env vars are missing prevents silent production misconfigurations.',
        mental_model: 'A Docker image is a frozen, portable snapshot of your OS, Python runtime, and code.'
      },
      micro2: {
        content: `### Rate Limiting & Production Workers\n\nIn production, run FastAPI behind multiple **Uvicorn/Gunicorn** workers and protect endpoints with rate limiting.\n\n\`\`\`python\nclass SimpleRateLimiter:\n    def __init__(self, max_req: int): self.max_req = max_req; self.counts = {}\n    def allow(self, ip: str) -> bool:\n        self.counts[ip] = self.counts.get(ip, 0) + 1\n        return self.counts[ip] <= self.max_req\n\`\`\``,
        explanation: 'Rate limiting shields your API and database from abuse and traffic spikes.',
        mental_model: 'Workers scale CPU utilization; rate limiters protect downstream capacity.'
      },
      mcqs: [
        { prompt: 'Where should `DATABASE_URL` and `SECRET_KEY` be stored in production?', options: ['Environment variables / secret manager, never committed to Git', 'Inside `settings.py` committed to GitHub', 'In README.md', 'In client-side JavaScript'], correct_answer: 'Environment variables / secret manager, never committed to Git', explanation: '12-factor apps strictly separate config from code.' },
        { prompt: 'Why do Dockerfiles run `COPY requirements.txt .` and `pip install` BEFORE `COPY . .`?', options: ['To leverage Docker layer caching so dependencies aren\'t reinstalled on every code edit', 'Docker requires alphabetical order', 'Python won\'t start otherwise', 'It shrinks the Python interpreter'], correct_answer: 'To leverage Docker layer caching so dependencies aren\'t reinstalled on every code edit', explanation: 'Docker caches unchanged layers; putting `requirements.txt` first speeds up rebuilds dramatically.' },
        { prompt: 'What does `uvicorn app.main:app --host 0.0.0.0 --port 8000` do?', options: ['Starts the ASGI server listening on all network interfaces inside the container', 'Builds a PostgreSQL database', 'Runs pytest', 'Creates a virtualenv'], correct_answer: 'Starts the ASGI server listening on all network interfaces inside the container', explanation: 'Binding to `0.0.0.0` allows traffic from outside the Docker container.' }
      ],
      preds: [
        { code: 'env = {"PORT": "8080"}\nport = int(env.get("PORT", "8000"))\nprint(port)', options: ['8080', '8000', '"8080"', 'KeyError'], correct_answer: '8080', explanation: 'Environment variables are strings, converted here to `8080`.' },
        { code: 'flags = {"DEBUG": "false"}\nprint(flags["DEBUG"].lower() == "true")', options: ['False', 'True', 'None', 'TypeError'], correct_answer: 'False', explanation: 'Note why `bool("false")` would be `True` in Python—explicitly comparing `.lower() == "true"` correctly yields `False`!' }
      ],
      blanks: [
        { prompt: 'In a Dockerfile, specify the base Python image using:\n`___ python:3.12-slim`', correct_answer: 'FROM', accepted_answers: ['FROM'], explanation: '`FROM` sets the base container image.' },
        { prompt: 'Bind a containerized server to all interfaces using host `___`.', correct_answer: '0.0.0.0', accepted_answers: ['0.0.0.0'], explanation: '`127.0.0.1` only accepts loopback traffic inside the container; `0.0.0.0` exposes it.' }
      ],
      orders: [
        { prompt: 'Order the Dockerfile instructions for optimal layer caching:', options: ['COPY . .', 'FROM python:3.12-slim', 'COPY requirements.txt .', 'RUN pip install --no-cache-dir -r requirements.txt'], correct_answer: ['FROM python:3.12-slim', 'COPY requirements.txt .', 'RUN pip install --no-cache-dir -r requirements.txt', 'COPY . .'], explanation: 'Base image -> copy requirements -> install deps -> copy app code.' },
        { prompt: 'Order the startup sequence of a production API:', options: ['Start Uvicorn ASGI server', 'Load & validate environment config', 'Verify database connection'], correct_answer: ['Load & validate environment config', 'Verify database connection', 'Start Uvicorn ASGI server'], explanation: 'Validate config -> check dependencies -> serve traffic.' }
      ],
      fixes: [
        { prompt: 'Fix `parse_bool_env(val: str) -> bool` so `"false"` and `"0"` return `False` instead of `True`.', starter_code: 'def parse_bool_env(val: str) -> bool:\n    return bool(val)\n', solution_code: 'def parse_bool_env(val: str) -> bool:\n    return str(val).strip().lower() in ("1", "true", "yes", "on")\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert parse_bool_env("false") is False and parse_bool_env("0") is False and parse_bool_env("true") is True', description: 'Parse env booleans safely' }], explanation: '`bool("false")` is `True` in Python because non-empty strings are truthy; compare against explicit truthy tokens.' },
        { prompt: 'Fix `require_env(env: dict, keys: list[str])` so it raises `RuntimeError` listing all missing keys.', starter_code: 'def require_env(env: dict, keys: list) -> dict:\n    return {k: env[k] for k in keys}\n', solution_code: 'def require_env(env: dict, keys: list) -> dict:\n    missing = [k for k in keys if not env.get(k)]\n    if missing:\n        raise RuntimeError(f"Missing env vars: {missing}")\n    return {k: env[k] for k in keys}\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'try:\n    require_env({"A": "1"}, ["A", "B"])\n    assert False\nexcept RuntimeError:\n    assert True', description: 'Fail fast on missing env vars' }], explanation: 'Collect missing keys and raise a clear `RuntimeError`.' }
      ],
      writes: [
        { prompt: 'Write `SlidingWindowLimiter` with `allow(client_id: str, now: float) -> bool` allowing at most `limit` requests within `window_sec`.', starter_code: 'class SlidingWindowLimiter:\n    pass\n', solution_code: 'class SlidingWindowLimiter:\n    def __init__(self, limit: int, window_sec: float):\n        self.limit = limit\n        self.window_sec = window_sec\n        self._hits = {}\n    def allow(self, client_id: str, now: float) -> bool:\n        q = [t for t in self._hits.get(client_id, []) if now - t < self.window_sec]\n        if len(q) >= self.limit:\n            self._hits[client_id] = q\n            return False\n        q.append(now)\n        self._hits[client_id] = q\n        return True\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'lim = SlidingWindowLimiter(2, 10.0); assert lim.allow("ip", 1.0) and lim.allow("ip", 2.0) and not lim.allow("ip", 3.0) and lim.allow("ip", 12.0)', description: 'Sliding window rate limiter' }], explanation: 'Evict timestamps older than `window_sec` and check `len(q) < self.limit`.' },
        { prompt: 'Write `mask_dsn(dsn: str) -> str` replacing the password in `"postgresql://user:secret@host:5432/db"` with `"***"`.', starter_code: 'def mask_dsn(dsn: str) -> str:\n    pass\n', solution_code: 'def mask_dsn(dsn: str) -> str:\n    if "://" not in dsn or "@" not in dsn:\n        return dsn\n    scheme, rest = dsn.split("://", 1)\n    creds, host = rest.split("@", 1)\n    if ":" in creds:\n        user, _ = creds.split(":", 1)\n        return f"{scheme}://{user}:***@{host}"\n    return dsn\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert mask_dsn("postgresql://ada:s3cr3t@db:5432/app") == "postgresql://ada:***@db:5432/app"', description: 'Mask DB password in DSN' }], explanation: 'Split scheme, credentials, and host to redact only the password segment.' },
        { prompt: 'Write `cors_allowed(origin: str, allowlist: list[str]) -> bool` checking exact match or `"*"`.', starter_code: 'def cors_allowed(origin: str, allowlist: list) -> bool:\n    pass\n', solution_code: 'def cors_allowed(origin: str, allowlist: list) -> bool:\n    return "*" in allowlist or origin in allowlist\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert cors_allowed("https://vyntax.dev", ["https://vyntax.dev"]) is True and cors_allowed("https://evil.com", ["https://vyntax.dev"]) is False', description: 'CORS origin check' }], explanation: 'Allow if `"*"` is configured or the exact origin is present.' }
      ]
    }
  ),

  // =========================================================================
  // UNIT 46: Data Science with NumPy & Pandas (Stage J)
  // =========================================================================
  makeLesson(46, 'Data Science with NumPy & Pandas', '46.1', 'NumPy Arrays & Vectorization', 'numpy_vectorization', 'ds_numpy', ['16.1', '29.3'],
    ['Understand vectorized array operations vs Python loops', 'Perform element-wise arithmetic, broadcasting, and boolean masking', 'Compute array shapes, sums, and means', 'Implement vectorized array operations in Python'],
    {
      micro1: {
        content: `### Vectorization vs Python Loops\n\n**NumPy** stores homogeneous numbers in contiguous C memory and executes operations in compiled C loops—often **50x–100x faster** than Python \`for\` loops.\n\n\`\`\`python\n# NumPy: arr * 2 + 1\n# Pure-Python equivalent mental model:\nvec = [10, 20, 30]\nscaled = [x * 2 + 1 for x in vec]\nprint(scaled)\n\`\`\``,
        explanation: 'Vectorized operations apply math across entire arrays without explicit Python loop overhead.',
        mental_model: 'Think of a NumPy `ndarray` as a contiguous typed grid where operations broadcast across all cells at once.'
      },
      micro2: {
        content: `### Boolean Masking & Broadcasting\n\nBoolean masking filters arrays with conditions like \`arr[arr > 0]\`, and broadcasting aligns arrays of compatible shapes automatically.\n\n\`\`\`python\nscores = [45, 82, 91, 60, 33]\npassed = [s for s in scores if s >= 60]\nprint(passed)\n\`\`\``,
        explanation: 'Boolean masks let you filter and transform datasets declaratively.',
        mental_model: 'A boolean mask is a stencil of True/False values laid over an array to select matching elements.'
      },
      mcqs: [
        { prompt: 'Why is `np.array([1, 2, 3]) * 2` much faster than multiplying a Python `list` in a `for` loop?', options: ['NumPy executes typed C loops over contiguous memory without per-element Python boxing', 'NumPy runs on the GPU automatically', 'Python lists cannot store numbers', 'NumPy skips multiplication'], correct_answer: 'NumPy executes typed C loops over contiguous memory without per-element Python boxing', explanation: 'Contiguous memory + homogeneous C types eliminate dynamic type-checking overhead.' },
        { prompt: 'In NumPy, what does `arr.shape` return for a 3-row, 4-column matrix?', options: ['(3, 4)', '[4, 3]', '12', '(4, 3)'], correct_answer: '(3, 4)', explanation: 'NumPy shapes are `(rows, columns)` tuples.' },
        { prompt: 'What does `arr[arr > 10]` return?', options: ['A 1D array of elements strictly greater than 10', 'A single boolean', 'The index 10', 'An empty dictionary'], correct_answer: 'A 1D array of elements strictly greater than 10', explanation: '`arr > 10` creates a boolean mask used to index matching elements.' }
      ],
      preds: [
        { code: 'a = [1, 2, 3]\nb = [4, 5, 6]\nprint([x + y for x, y in zip(a, b)])', options: ['[5, 7, 9]', '[1, 2, 3, 4, 5, 6]', '[4, 10, 18]', 'TypeError'], correct_answer: '[5, 7, 9]', explanation: 'Element-wise addition pairs `(1,4), (2,5), (3,6)` -> `[5, 7, 9]`.' },
        { code: 'mat = [[1, 2, 3], [4, 5, 6]]\nprint((len(mat), len(mat[0])))', options: ['(2, 3)', '(3, 2)', '6', '(2, 2)'], correct_answer: '(2, 3)', explanation: '2 rows by 3 columns gives shape `(2, 3)`.' }
      ],
      blanks: [
        { prompt: 'In NumPy, compute the arithmetic mean of `arr`:\n`np.___(arr)`', correct_answer: 'mean', accepted_answers: ['mean'], explanation: '`np.mean(arr)` computes the average across elements or a specified axis.' },
        { prompt: 'Reshape a 12-element 1D array into 3 rows and 4 columns:\n`arr.___(3, 4)`', correct_answer: 'reshape', accepted_answers: ['reshape'], explanation: '`arr.reshape(3, 4)` returns a 3x4 view.' }
      ],
      orders: [
        { prompt: 'Order the lines to normalize a numeric vector to `[0, 1]`:', options: ['mn, mx = min(v), max(v)', 'v = [10, 20, 30]', 'norm = [(x - mn) / (mx - mn) for x in v]'], correct_answer: ['v = [10, 20, 30]', 'mn, mx = min(v), max(v)', 'norm = [(x - mn) / (mx - mn) for x in v]'], explanation: 'Define vector -> compute min/max -> normalize.' },
        { prompt: 'Order the lines to apply a boolean mask:', options: ['filtered = [x for x, m in zip(vals, mask) if m]', 'vals = [5, 12, 3, 18]', 'mask = [x > 10 for x in vals]'], correct_answer: ['vals = [5, 12, 3, 18]', 'mask = [x > 10 for x in vals]', 'filtered = [x for x, m in zip(vals, mask) if m]'], explanation: 'Define values -> build boolean mask -> filter.' }
      ],
      fixes: [
        { prompt: 'Fix `min_max_scale(arr)` so constant arrays (`max == min`) return zeros instead of `ZeroDivisionError`.', starter_code: 'def min_max_scale(arr: list) -> list:\n    mn, mx = min(arr), max(arr)\n    return [(x - mn) / (mx - mn) for x in arr]\n', solution_code: 'def min_max_scale(arr: list) -> list:\n    if not arr: return []\n    mn, mx = min(arr), max(arr)\n    if mx == mn: return [0.0 for _ in arr]\n    return [(x - mn) / (mx - mn) for x in arr]\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert min_max_scale([5, 5, 5]) == [0.0, 0.0, 0.0] and min_max_scale([0, 5, 10]) == [0.0, 0.5, 1.0]', description: 'Handle zero-variance arrays' }], explanation: 'Guard against `mx == mn` before dividing.' },
        { prompt: 'Fix `elementwise_add(a, b)` so mismatched lengths raise `ValueError` instead of silently truncating.', starter_code: 'def elementwise_add(a: list, b: list) -> list:\n    return [x + y for x, y in zip(a, b)]\n', solution_code: 'def elementwise_add(a: list, b: list) -> list:\n    if len(a) != len(b):\n        raise ValueError("Shape mismatch")\n    return [x + y for x, y in zip(a, b)]\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'try:\n    elementwise_add([1, 2], [1])\n    assert False\nexcept ValueError:\n    assert elementwise_add([1, 2], [3, 4]) == [4, 6]', description: 'Enforce matching shapes' }], explanation: 'Check `len(a) != len(b)` before `zip`.' }
      ],
      writes: [
        { prompt: 'Write `z_score_normalize(arr: list[float]) -> list[float]` returning `(x - mean) / std` (or zeros if `std == 0`).', starter_code: 'def z_score_normalize(arr: list) -> list:\n    pass\n', solution_code: 'def z_score_normalize(arr: list) -> list:\n    if not arr: return []\n    mean = sum(arr) / len(arr)\n    var = sum((x - mean) ** 2 for x in arr) / len(arr)\n    std = var ** 0.5\n    if std == 0: return [0.0 for _ in arr]\n    return [round((x - mean) / std, 4) for x in arr]\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert z_score_normalize([10, 20, 30]) == [-1.2247, 0.0, 1.2247]', description: 'Z-score standardization' }], explanation: 'Compute population mean and standard deviation, then standardize.' },
        { prompt: 'Write `matrix_shape(mat: list[list]) -> tuple[int, int]`.', starter_code: 'def matrix_shape(mat: list) -> tuple:\n    pass\n', solution_code: 'def matrix_shape(mat: list) -> tuple:\n    return (len(mat), len(mat[0]) if mat else 0)\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert matrix_shape([[1, 2], [3, 4], [5, 6]]) == (3, 2) and matrix_shape([]) == (0, 0)', description: 'Compute 2D shape' }], explanation: 'Handle empty matrices safely when checking `mat[0]`.' },
        { prompt: 'Write `boolean_mask(arr: list, threshold: float) -> list` returning elements strictly greater than `threshold`.', starter_code: 'def boolean_mask(arr: list, threshold: float) -> list:\n    pass\n', solution_code: 'def boolean_mask(arr: list, threshold: float) -> list:\n    return [x for x in arr if x > threshold]\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert boolean_mask([1, 15, 8, 22], 10) == [15, 22]', description: 'Boolean mask filter' }], explanation: 'Filter elements satisfying `x > threshold`.' }
      ]
    }
  ),

  makeLesson(46, 'Data Science with NumPy & Pandas', '46.2', 'Pandas Series & DataFrames', 'pandas_dataframes', 'ds_pandas', ['46.1'],
    ['Understand Pandas Series (1D) and DataFrames (2D)', 'Select columns, filter rows, and use loc/iloc', 'Compute summary statistics on tabular data', 'Implement tabular row/column operations in Python'],
    {
      micro1: {
        content: `### Pandas DataFrames\n\nA **DataFrame** is a labeled 2D table (like an in-memory SQL table or spreadsheet) where each column is a **Series**.\n\n\`\`\`python\nrows = [\n    {"name": "Ada", "dept": "Eng", "salary": 140},\n    {"name": "Bob", "dept": "Sales", "salary": 110},\n]\neng = [r for r in rows if r["dept"] == "Eng"]\nprint(eng[0]["name"])\n\`\`\``,
        explanation: 'DataFrames combine fast vectorized columns with intuitive label-based indexing.',
        mental_model: 'Think of a DataFrame as a dictionary of equal-length column Series sharing a row Index.'
      },
      micro2: {
        content: `### \`loc\` vs \`iloc\`\n\n- \`df.loc[row_label, col_name]\`: label-based selection.\n- \`df.iloc[row_pos, col_pos]\`: integer position-based selection.\n\n\`\`\`python\ndf_rows = [{"id": 10, "val": "A"}, {"id": 20, "val": "B"}]\nprint(df_rows[1]["val"])  # iloc[1, 1] equivalent\n\`\`\``,
        explanation: 'Confusing `loc` (labels) and `iloc` (0-based positions) is a classic Pandas bug.',
        mental_model: '`loc` = label; `iloc` = integer position.'
      },
      mcqs: [
        { prompt: 'In Pandas, how do you select rows where `df["age"] >= 18` AND `df["active"] == True`?', options: ['df[(df["age"] >= 18) & (df["active"] == True)]', 'df[df["age"] >= 18 and df["active"] == True]', 'df.where(age >= 18)', 'df.select("age >= 18")'], correct_answer: 'df[(df["age"] >= 18) & (df["active"] == True)]', explanation: 'Pandas requires bitwise `&` with parentheses around each boolean Series condition.' },
        { prompt: 'What is the difference between `df.loc` and `df.iloc`?', options: ['`loc` selects by label; `iloc` selects by 0-based integer position', '`loc` is for strings; `iloc` is for floats', '`loc` mutates in place; `iloc` copies', 'They are identical'], correct_answer: '`loc` selects by label; `iloc` selects by 0-based integer position', explanation: '`loc` uses index/column names; `iloc` uses integer offsets.' },
        { prompt: 'Which method returns a quick statistical summary (count, mean, std, min, quartiles, max) of numeric columns?', options: ['df.describe()', 'df.head()', 'df.dtypes', 'df.dropna()'], correct_answer: 'df.describe()', explanation: '`df.describe()` computes descriptive statistics for all numeric columns.' }
      ],
      preds: [
        { code: 'rows = [{"col": 10}, {"col": 25}, {"col": 15}]\nprint(sum(r["col"] for r in rows) / len(rows))', options: ['16.666666666666668', '50', '15', 'TypeError'], correct_answer: '16.666666666666668', explanation: '`(10 + 25 + 15) / 3 = 50 / 3`.' },
        { code: 'cols = ["id", "name", "score"]\nprint(cols[:2])', options: ["['id', 'name']", "['id', 'name', 'score']", "['name', 'score']", 'IndexError'], correct_answer: "['id', 'name']", explanation: 'Slicing `[:2]` selects the first two column names.' }
      ],
      blanks: [
        { prompt: 'Inspect the first 5 rows of a DataFrame:\n`df.___()`', correct_answer: 'head', accepted_answers: ['head'], explanation: '`df.head(5)` returns the top 5 rows.' },
        { prompt: 'Load a CSV file into a Pandas DataFrame:\n`df = pd.___("sales.csv")`', correct_answer: 'read_csv', accepted_answers: ['read_csv'], explanation: '`pd.read_csv()` parses CSV files into a DataFrame.' }
      ],
      orders: [
        { prompt: 'Order the steps of a standard Pandas inspection workflow:', options: ['df.describe()', 'df = pd.read_csv("data.csv")', 'df.head()'], correct_answer: ['df = pd.read_csv("data.csv")', 'df.head()', 'df.describe()'], explanation: 'Load data -> preview rows -> inspect summary statistics.' },
        { prompt: 'Order the lines to filter and project a table:', options: ['names = [r["name"] for r in adults]', 'rows = [{"name": "Ada", "age": 30}, {"name": "Tim", "age": 12}]', 'adults = [r for r in rows if r["age"] >= 18]'], correct_answer: ['rows = [{"name": "Ada", "age": 30}, {"name": "Tim", "age": 12}]', 'adults = [r for r in rows if r["age"] >= 18]', 'names = [r["name"] for r in adults]'], explanation: 'Define table -> filter rows -> project column.' }
      ],
      fixes: [
        { prompt: 'Fix `select_columns(rows, cols)` so missing columns default to `None` instead of raising `KeyError`.', starter_code: 'def select_columns(rows: list, cols: list) -> list:\n    return [{c: r[c] for c in cols} for r in rows]\n', solution_code: 'def select_columns(rows: list, cols: list) -> list:\n    return [{c: r.get(c) for c in cols} for r in rows]\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert select_columns([{"a": 1}], ["a", "b"]) == [{"a": 1, "b": None}]', description: 'Safe column projection' }], explanation: 'Use `r.get(c)` to safely project optional columns.' },
        { prompt: 'Fix `filter_rows(rows, col, min_val)` so rows with `None` in `col` are skipped instead of raising `TypeError`.', starter_code: 'def filter_rows(rows: list, col: str, min_val: float) -> list:\n    return [r for r in rows if r[col] >= min_val]\n', solution_code: 'def filter_rows(rows: list, col: str, min_val: float) -> list:\n    return [r for r in rows if r.get(col) is not None and r[col] >= min_val]\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert filter_rows([{"x": None}, {"x": 15}], "x", 10) == [{"x": 15}]', description: 'Skip None values when filtering' }], explanation: 'Check `r.get(col) is not None` before numeric comparison.' }
      ],
      writes: [
        { prompt: 'Write `describe_column(rows: list[dict], col: str) -> dict` returning `{"count": n, "min": ..., "max": ..., "mean": ...}` for non-None numeric values.', starter_code: 'def describe_column(rows: list, col: str) -> dict:\n    pass\n', solution_code: 'def describe_column(rows: list, col: str) -> dict:\n    vals = [r[col] for r in rows if r.get(col) is not None]\n    if not vals:\n        return {"count": 0, "min": None, "max": None, "mean": None}\n    return {"count": len(vals), "min": min(vals), "max": max(vals), "mean": round(sum(vals) / len(vals), 2)}\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert describe_column([{"s": 10}, {"s": None}, {"s": 20}], "s") == {"count": 2, "min": 10, "max": 20, "mean": 15.0}', description: 'Column summary stats' }], explanation: 'Filter out `None` values, then compute count, min, max, and mean.' },
        { prompt: 'Write `add_computed_column(rows: list[dict], new_col: str, fn) -> list[dict]` returning new row dicts with `new_col: fn(row)`.', starter_code: 'def add_computed_column(rows: list, new_col: str, fn) -> list:\n    pass\n', solution_code: 'def add_computed_column(rows: list, new_col: str, fn) -> list:\n    return [{**r, new_col: fn(r)} for r in rows]\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert add_computed_column([{"p": 10, "q": 2}], "total", lambda r: r["p"] * r["q"]) == [{"p": 10, "q": 2, "total": 20}]', description: 'Derived DataFrame column' }], explanation: 'Unpack `{**r, new_col: fn(r)}` to avoid mutating input rows.' },
        { prompt: 'Write `value_counts(rows: list[dict], col: str) -> dict[str, int]` counting frequency of each value in `col`.', starter_code: 'def value_counts(rows: list, col: str) -> dict:\n    pass\n', solution_code: 'def value_counts(rows: list, col: str) -> dict:\n    counts = {}\n    for r in rows:\n        val = r.get(col)\n        counts[val] = counts.get(val, 0) + 1\n    return counts\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert value_counts([{"c": "A"}, {"c": "B"}, {"c": "A"}], "c") == {"A": 2, "B": 1}', description: 'Value counts frequency map' }], explanation: 'Count occurrences of `r.get(col)` in a dictionary.' }
      ]
    }
  ),

  makeLesson(46, 'Data Science with NumPy & Pandas', '46.3', 'Data Cleaning & Missing Values', 'data_cleaning', 'ds_cleaning', ['46.2'],
    ['Detect and handle missing values (NaN / None)', 'Impute missing numeric values with mean or median', 'Deduplicate records and normalize string categories', 'Build reproducible data cleaning pipelines'],
    {
      micro1: {
        content: `### Handling Missing Data (\`NaN\` / \`None\`)\n\nReal-world datasets are messy. You can either **drop** incomplete rows (\`dropna()\`) or **impute** missing values (\`fillna(median)\`). Median imputation is preferred when outliers exist.\n\n\`\`\`python\nvals = [10, None, 20, 1000]\nclean = sorted(v for v in vals if v is not None)\nmedian = clean[len(clean) // 2]\nprint([median if v is None else v for v in vals])\n\`\`\``,
        explanation: 'Median imputation resists extreme outliers like `1000`, unlike the arithmetic mean.',
        mental_model: 'Garbage in, garbage out: cleaning data is 80% of real-world data science.'
      },
      micro2: {
        content: `### Deduplication & String Normalization\n\n\`"New York"\`, \`"new york "\`, and \`"NEW YORK"\` represent the same category. Normalize case and whitespace before grouping!\n\n\`\`\`python\ncities = [" NYC ", "nyc", "LA"]\nunique = sorted({c.strip().upper() for c in cities})\nprint(unique)\n\`\`\``,
        explanation: 'Normalizing strings prevents fragmented categories in downstream analysis and ML models.',
        mental_model: 'Canonicalize strings early so identical entities collapse into one key.'
      },
      mcqs: [
        { prompt: 'When should you prefer **median** over **mean** for imputing missing numeric values?', options: ['When the column contains extreme outliers or skewed distributions', 'When all values are strings', 'When there are no missing values', 'Never'], correct_answer: 'When the column contains extreme outliers or skewed distributions', explanation: 'Outliers pull the mean sharply, whereas the median stays robust.' },
        { prompt: 'In Pandas, which method removes duplicate rows?', options: ['df.drop_duplicates()', 'df.dropna()', 'df.unique()', 'df.dedup()'], correct_answer: 'df.drop_duplicates()', explanation: '`df.drop_duplicates(subset=[...])` removes duplicate records.' },
        { prompt: 'Why is `df.isna().sum()` one of the first commands run during data cleaning?', options: ['It counts missing values per column so you can decide drop vs impute strategy', 'It deletes all NaN rows', 'It plots a histogram', 'It converts strings to ints'], correct_answer: 'It counts missing values per column so you can decide drop vs impute strategy', explanation: 'Quantifying missingness per feature guides your cleaning strategy.' }
      ],
      preds: [
        { code: 'vals = [10, None, 30]\nmean = sum(v for v in vals if v is not None) / 2\nprint([mean if v is None else v for v in vals])', options: ['[10, 20.0, 30]', '[10, None, 30]', '[10, 15.0, 30]', 'TypeError'], correct_answer: '[10, 20.0, 30]', explanation: 'Mean of `[10, 30]` is `20.0`, which replaces `None`.' },
        { code: 'tags = ["py", "PY", "Py "]\nprint(len({t.strip().lower() for t in tags}))', options: ['1', '2', '3', '0'], correct_answer: '1', explanation: 'All three normalize to `"py"`, yielding 1 unique item.' }
      ],
      blanks: [
        { prompt: 'Fill missing values in a Pandas column with `0`:\n`df["clicks"].___(0)`', correct_answer: 'fillna', accepted_answers: ['fillna'], explanation: '`fillna(value)` replaces `NaN`/`None` entries.' },
        { prompt: 'Drop rows containing any missing values:\n`df.___()`', correct_answer: 'dropna', accepted_answers: ['dropna'], explanation: '`dropna()` removes rows or columns with missing entries.' }
      ],
      orders: [
        { prompt: 'Order the steps of a clean data-preprocessing pipeline:', options: ['Impute missing numeric values', 'Normalize string casing & whitespace', 'Remove exact duplicate rows'], correct_answer: ['Remove exact duplicate rows', 'Normalize string casing & whitespace', 'Impute missing numeric values'], explanation: 'Deduplicate -> standardize text -> impute missing numbers.' },
        { prompt: 'Order the lines to compute the median of non-None values:', options: ['clean = sorted(x for x in data if x is not None)', 'mid = clean[len(clean) // 2]', 'print(mid)'], correct_answer: ['clean = sorted(x for x in data if x is not None)', 'mid = clean[len(clean) // 2]', 'print(mid)'], explanation: 'Filter and sort before indexing the middle element.' }
      ],
      fixes: [
        { prompt: 'Fix `impute_mean(vals)` so `None` values are excluded from the denominator when computing the mean.', starter_code: 'def impute_mean(vals: list) -> list:\n    clean = [v for v in vals if v is not None]\n    m = sum(clean) / len(vals)\n    return [m if v is None else v for v in vals]\n', solution_code: 'def impute_mean(vals: list) -> list:\n    clean = [v for v in vals if v is not None]\n    if not clean: return vals\n    m = sum(clean) / len(clean)\n    return [m if v is None else v for v in vals]\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert impute_mean([10, None, 20]) == [10, 15.0, 20]', description: 'Divide by len(clean)' }], explanation: 'Divide by `len(clean)` instead of `len(vals)`.' },
        { prompt: 'Fix `deduplicate_by_id(rows)` so it preserves order and removes duplicate `"id"` entries.', starter_code: 'def deduplicate_by_id(rows: list) -> list:\n    return list(set(rows))\n', solution_code: 'def deduplicate_by_id(rows: list) -> list:\n    seen, out = set(), []\n    for r in rows:\n        if r["id"] not in seen:\n            seen.add(r["id"])\n            out.append(r)\n    return out\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert deduplicate_by_id([{"id": 1}, {"id": 2}, {"id": 1}]) == [{"id": 1}, {"id": 2}]', description: 'Deduplicate dicts by id' }], explanation: 'Dicts are unhashable so `set(rows)` fails; track seen IDs in a `set`.' }
      ],
      writes: [
        { prompt: 'Write `clean_records(rows: list[dict]) -> list[dict]` that drops rows with missing `"id"`, strips/lowercases `"email"`, and removes duplicate `"id"`s.', starter_code: 'def clean_records(rows: list) -> list:\n    pass\n', solution_code: 'def clean_records(rows: list) -> list:\n    seen, out = set(), []\n    for r in rows:\n        uid = r.get("id")\n        if uid is None or uid in seen:\n            continue\n        seen.add(uid)\n        cleaned = dict(r)\n        if "email" in cleaned and cleaned["email"] is not None:\n            cleaned["email"] = str(cleaned["email"]).strip().lower()\n        out.append(cleaned)\n    return out\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert clean_records([{"id": None}, {"id": 1, "email": " A@B.com "}, {"id": 1, "email": "dup"}]) == [{"id": 1, "email": "a@b.com"}]', description: 'Clean and deduplicate records' }], explanation: 'Filter missing IDs, deduplicate, and normalize emails.' },
        { prompt: 'Write `clip_outliers(vals: list[float], low: float, high: float) -> list[float]` clamping every value into `[low, high]`.', starter_code: 'def clip_outliers(vals: list, low: float, high: float) -> list:\n    pass\n', solution_code: 'def clip_outliers(vals: list, low: float, high: float) -> list:\n    return [max(low, min(high, v)) for v in vals]\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert clip_outliers([-5, 10, 200], 0, 100) == [0, 10, 100]', description: 'Winsorize/clip outliers' }], explanation: 'Use `max(low, min(high, v))` to clamp values.' },
        { prompt: 'Write `missing_report(rows: list[dict]) -> dict[str, int]` counting how many `None` or `""` values appear in each column.', starter_code: 'def missing_report(rows: list) -> dict:\n    pass\n', solution_code: 'def missing_report(rows: list) -> dict:\n    if not rows: return {}\n    cols = rows[0].keys()\n    return {c: sum(1 for r in rows if r.get(c) is None or r.get(c) == "") for c in cols}\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert missing_report([{"a": 1, "b": ""}, {"a": None, "b": "ok"}]) == {"a": 1, "b": 1}', description: 'Count missing values per column' }], explanation: 'Count `None` or empty string `""` per column.' }
      ]
    }
  ),

  makeLesson(46, 'Data Science with NumPy & Pandas', '46.4', 'Data Transformation & GroupBy', 'data_transformation_groupby', 'ds_groupby', ['46.3'],
    ['Apply Split-Apply-Combine using GroupBy', 'Join/merge datasets by key (inner vs left join)', 'Pivot and reshape tabular data', 'Implement groupby aggregations and joins in Python'],
    {
      micro1: {
        content: `### Split-Apply-Combine (\`groupby\`) \n\n\`df.groupby("category")["revenue"].sum()\` splits rows into groups, applies an aggregation (\`sum\`, \`mean\`, \`count\`), and combines the results.\n\n\`\`\`python\nsales = [{"cat": "A", "rev": 10}, {"cat": "B", "rev": 20}, {"cat": "A", "rev": 15}]\ntotals = {}\nfor s in sales:\n    totals[s["cat"]] = totals.get(s["cat"], 0) + s["rev"]\nprint(totals)\n\`\`\``,
        explanation: 'GroupBy is the workhorse of analytical reporting and feature aggregation.',
        mental_model: 'Split rows into buckets by key -> summarize each bucket -> return one row per bucket.'
      },
      micro2: {
        content: `### Merging & Joining Tables\n\n- **Inner join**: keeps only matching keys present in both tables.\n- **Left join**: keeps all left rows, filling \`None\` when right matches are missing.\n\n\`\`\`python\nusers = {1: "Ada", 2: "Lin"}\norders = [{"uid": 1, "total": 50}]\njoined = [{**o, "name": users.get(o["uid"])} for o in orders]\nprint(joined)\n\`\`\``,
        explanation: 'Indexing the right table by join key gives an O(N + M) hash join.',
        mental_model: 'A hash join builds a dictionary on one table and probes it for each row of the other.'
      },
      mcqs: [
        { prompt: 'What are the 3 phases of Pandas `groupby()`?', options: ['Split, Apply, Combine', 'Map, Filter, Sort', 'Load, Parse, Save', 'Encode, Decode, Hash'], correct_answer: 'Split, Apply, Combine', explanation: 'Split by key, apply aggregation function, combine into a summary table.' },
        { prompt: 'In `pd.merge(orders, users, on="user_id", how="left")`, what happens to an order whose `user_id` is missing from `users`?', options: ['The order row is kept with NaN for user columns', 'The order row is deleted', 'Pandas raises KeyError', 'Both tables are cleared'], correct_answer: 'The order row is kept with NaN for user columns', explanation: 'A left join preserves all rows from the left DataFrame.' },
        { prompt: 'Which Pandas method reshapes long-format data into a 2D summary matrix?', options: ['df.pivot_table()', 'df.dropna()', 'df.sort_values()', 'df.sample()'], correct_answer: 'df.pivot_table()', explanation: '`pivot_table` aggregates values across row and column dimensions.' }
      ],
      preds: [
        { code: 'data = [("eng", 100), ("sales", 80), ("eng", 120)]\ng = {}\nfor k, v in data: g.setdefault(k, []).append(v)\nprint(sum(g["eng"]))', options: ['220', '100', '120', '300'], correct_answer: '220', explanation: 'The `"eng"` group holds `[100, 120]`, whose sum is `220`.' },
        { code: 'left = [{"id": 1}, {"id": 2}]\nright = {1: "OK"}\nprint([right.get(r["id"]) for r in left])', options: ["['OK', None]", "['OK']", '[1, 2]', 'KeyError'], correct_answer: "['OK', None]", explanation: 'ID 2 has no match in `right`, so `.get(2)` yields `None`.' }
      ],
      blanks: [
        { prompt: 'Group rows by `"dept"` and compute mean `"salary"`:\n`df.___("dept")["salary"].mean()`', correct_answer: 'groupby', accepted_answers: ['groupby'], explanation: '`df.groupby("dept")` partitions rows by department.' },
        { prompt: 'Combine two DataFrames on a shared key column:\n`pd.___(df1, df2, on="id")`', correct_answer: 'merge', accepted_answers: ['merge'], explanation: '`pd.merge` performs SQL-style joins.' }
      ],
      orders: [
        { prompt: 'Order the lines to perform a GroupBy sum:', options: ['totals[k] = totals.get(k, 0) + v', 'for k, v in pairs:', 'totals = {}'], correct_answer: ['totals = {}', 'for k, v in pairs:', 'totals[k] = totals.get(k, 0) + v'], explanation: 'Initialize accumulator, iterate pairs, and sum per key.' },
        { prompt: 'Order the lines to perform a hash join:', options: ['lookup = {u["id"]: u for u in users}', 'joined = [{**o, **lookup[o["uid"]]} for o in orders if o["uid"] in lookup]'], correct_answer: ['lookup = {u["id"]: u for u in users}', 'joined = [{**o, **lookup[o["uid"]]} for o in orders if o["uid"] in lookup]'], explanation: 'Build the hash index before probing it.' }
      ],
      fixes: [
        { prompt: 'Fix `groupby_mean(rows, key_col, val_col)` so it divides each group sum by its count.', starter_code: 'def groupby_mean(rows: list, key_col: str, val_col: str) -> dict:\n    sums = {}\n    for r in rows:\n        sums[r[key_col]] = sums.get(r[key_col], 0) + r[val_col]\n    return sums\n', solution_code: 'def groupby_mean(rows: list, key_col: str, val_col: str) -> dict:\n    groups = {}\n    for r in rows:\n        groups.setdefault(r[key_col], []).append(r[val_col])\n    return {k: round(sum(vs) / len(vs), 2) for k, vs in groups.items()}\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert groupby_mean([{"k": "A", "v": 10}, {"k": "A", "v": 20}], "k", "v") == {"A": 15.0}', description: 'Compute mean per group' }], explanation: 'Collect values per group and divide `sum(vs) / len(vs)`.' },
        { prompt: 'Fix `inner_join(left, right, key)` so non-matching rows are excluded.', starter_code: 'def inner_join(left: list, right: list, key: str) -> list:\n    idx = {r[key]: r for r in right}\n    return [{**l, **idx.get(l[key], {})} for l in left]\n', solution_code: 'def inner_join(left: list, right: list, key: str) -> list:\n    idx = {r[key]: r for r in right}\n    return [{**l, **idx[l[key]]} for l in left if l[key] in idx]\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert inner_join([{"id": 1}, {"id": 2}], [{"id": 1, "n": "A"}], "id") == [{"id": 1, "n": "A"}]', description: 'Exclude unmatched rows in inner join' }], explanation: 'Filter with `if l[key] in idx` for an inner join.' }
      ],
      writes: [
        { prompt: 'Write `groupby_sum(rows: list[dict], key_col: str, val_col: str) -> dict`.', starter_code: 'def groupby_sum(rows: list, key_col: str, val_col: str) -> dict:\n    pass\n', solution_code: 'def groupby_sum(rows: list, key_col: str, val_col: str) -> dict:\n    out = {}\n    for r in rows:\n        k = r[key_col]\n        out[k] = out.get(k, 0) + r[val_col]\n    return out\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert groupby_sum([{"d": "x", "v": 3}, {"d": "x", "v": 7}, {"d": "y", "v": 2}], "d", "v") == {"x": 10, "y": 2}', description: 'GroupBy sum' }], explanation: 'Accumulate `r[val_col]` keyed by `r[key_col]`.' },
        { prompt: 'Write `left_join(left: list[dict], right: list[dict], key: str) -> list[dict]` merging matching right fields into each left row.', starter_code: 'def left_join(left: list, right: list, key: str) -> list:\n    pass\n', solution_code: 'def left_join(left: list, right: list, key: str) -> list:\n    idx = {r[key]: r for r in right}\n    return [{**l, **idx.get(l[key], {})} for l in left]\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert left_join([{"id": 1}, {"id": 2}], [{"id": 1, "role": "admin"}], "id") == [{"id": 1, "role": "admin"}, {"id": 2}]', description: 'Left join two row lists' }], explanation: 'Use `idx.get(l[key], {})` so unmatched left rows are preserved.' },
        { prompt: 'Write `pivot_sum(rows: list[dict], row_key: str, col_key: str, val_key: str) -> dict` returning nested `{row_val: {col_val: sum}}`.', starter_code: 'def pivot_sum(rows: list, row_key: str, col_key: str, val_key: str) -> dict:\n    pass\n', solution_code: 'def pivot_sum(rows: list, row_key: str, col_key: str, val_key: str) -> dict:\n    out = {}\n    for r in rows:\n        rk, ck = r[row_key], r[col_key]\n        bucket = out.setdefault(rk, {})\n        bucket[ck] = bucket.get(ck, 0) + r[val_key]\n    return out\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert pivot_sum([{"y": 2025, "q": "Q1", "rev": 10}, {"y": 2025, "q": "Q1", "rev": 5}], "y", "q", "rev") == {2025: {"Q1": 15}}', description: '2D pivot table sum' }], explanation: 'Build a two-level dictionary keyed by `row_key` then `col_key`.' }
      ]
    }
  ),

  makeLesson(46, 'Data Science with NumPy & Pandas', '46.5', 'Statistical Foundations & Distributions', 'statistical_foundations', 'ds_statistics', ['46.4'],
    ['Compute mean, median, variance, standard deviation, and quantiles', 'Understand correlation vs causation', 'Compute Pearson correlation coefficient', 'Detect skewed distributions'],
    {
      micro1: {
        content: `### Central Tendency & Spread\n\nMean measures the average, while **standard deviation (std)** and **IQR (Q3 - Q1)** measure spread. Standard deviation is sensitive to outliers; IQR is robust.\n\n\`\`\`python\nimport statistics\ndata = [10, 12, 14, 16, 18]\nprint(statistics.mean(data), statistics.median(data))\n\`\`\``,
        explanation: 'Python\'s built-in `statistics` module provides exact mean, median, stdev, and variance.',
        mental_model: 'Center tells you where data sits; spread tells you how predictable it is.'
      },
      micro2: {
        content: `### Correlation Does Not Imply Causation\n\nPearson correlation \`r\` ranges from \`-1\` (perfect inverse linear relation) to \`+1\` (perfect positive linear relation). \`r = 0\` means no linear correlation.\n\n\`\`\`python\n# Pearson r in [-1.0, 1.0]\nprint(-1.0 <= 0.85 <= 1.0)\n\`\`\``,
        explanation: 'Two variables can correlate strongly due to a hidden confounding variable.',
        mental_model: 'Correlation measures linear co-movement, not cause and effect.'
      },
      mcqs: [
        { prompt: 'If a dataset has `mean = 120` and `median = 45`, what does that indicate?', options: ['Strong right skew caused by high outliers', 'Perfectly symmetric normal distribution', 'All values are equal', 'Negative variance'], correct_answer: 'Strong right skew caused by high outliers', explanation: 'High outliers pull the mean above the median.' },
        { prompt: 'What is the valid range of Pearson correlation coefficient `r`?', options: ['[-1, 1]', '[0, 1]', '(-infinity, +infinity)', '[0, 100]'], correct_answer: '[-1, 1]', explanation: 'Pearson `r` is normalized by both standard deviations, bounding it to `[-1, 1]`.' },
        { prompt: 'Which metric is defined as `Q3 - Q1` (75th percentile minus 25th percentile)?', options: ['Interquartile Range (IQR)', 'Variance', 'Z-score', 'Standard Error'], correct_answer: 'Interquartile Range (IQR)', explanation: 'IQR captures the middle 50% of the data and ignores extreme tails.' }
      ],
      preds: [
        { code: 'import statistics\nprint(statistics.median([1, 2, 100]))', options: ['2', '34.33', '100', '1'], correct_answer: '2', explanation: 'The middle sorted value of `[1, 2, 100]` is `2`.' },
        { code: 'import statistics\nprint(statistics.pstdev([5, 5, 5]))', options: ['0.0', '5.0', '1.0', 'ZeroDivisionError'], correct_answer: '0.0', explanation: 'When all values are identical, variance and standard deviation are `0.0`.' }
      ],
      blanks: [
        { prompt: 'Using Python\'s `statistics` module, compute sample standard deviation:\n`statistics.___(data)`', correct_answer: 'stdev', accepted_answers: ['stdev'], explanation: '`statistics.stdev()` computes sample standard deviation (`n - 1` denominator).' },
        { prompt: 'Variance is the ___ of the standard deviation.', correct_answer: 'square', accepted_answers: ['square'], explanation: '`variance = std ** 2`.' }
      ],
      orders: [
        { prompt: 'Order the steps to compute population variance:', options: ['Compute squared differences from mean', 'Compute mean', 'Average the squared differences'], correct_answer: ['Compute mean', 'Compute squared differences from mean', 'Average the squared differences'], explanation: 'Mean -> squared deviations -> average.' },
        { prompt: 'Order the lines to compute median using `statistics`:', options: ['import statistics', 'print(statistics.median([4, 1, 9]))'], correct_answer: ['import statistics', 'print(statistics.median([4, 1, 9]))'], explanation: 'Import `statistics` before calling `median`.' }
      ],
      fixes: [
        { prompt: 'Fix `covariance(xs, ys)` so it divides by `len(xs)` instead of `len(xs) + 1`.', starter_code: 'def covariance(xs: list, ys: list) -> float:\n    mx, my = sum(xs)/len(xs), sum(ys)/len(ys)\n    return sum((x - mx)*(y - my) for x, y in zip(xs, ys)) / (len(xs) + 1)\n', solution_code: 'def covariance(xs: list, ys: list) -> float:\n    mx, my = sum(xs)/len(xs), sum(ys)/len(ys)\n    return sum((x - mx)*(y - my) for x, y in zip(xs, ys)) / len(xs)\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert covariance([1, 2, 3], [2, 4, 6]) == 1.3333333333333333', description: 'Population covariance' }], explanation: 'Population covariance divides by `len(xs)`.' },
        { prompt: 'Fix `iqr(sorted_vals)` so it computes `Q3 - Q1` on a sorted list.', starter_code: 'def iqr(sorted_vals: list) -> float:\n    n = len(sorted_vals)\n    return sorted_vals[n // 4] - sorted_vals[(3 * n) // 4]\n', solution_code: 'def iqr(sorted_vals: list) -> float:\n    n = len(sorted_vals)\n    return sorted_vals[(3 * n) // 4] - sorted_vals[n // 4]\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert iqr([1, 2, 3, 4, 5, 6, 7, 8]) == 4', description: 'Q3 minus Q1' }], explanation: '`Q3 - Q1` is positive; the starter code subtracted in reverse.' }
      ],
      writes: [
        { prompt: 'Write `pearson_r(xs: list[float], ys: list[float]) -> float` rounded to 4 decimal places.', starter_code: 'def pearson_r(xs: list, ys: list) -> float:\n    pass\n', solution_code: 'def pearson_r(xs: list, ys: list) -> float:\n    mx, my = sum(xs) / len(xs), sum(ys) / len(ys)\n    num = sum((x - mx) * (y - my) for x, y in zip(xs, ys))\n    den_x = sum((x - mx) ** 2 for x in xs) ** 0.5\n    den_y = sum((y - my) ** 2 for y in ys) ** 0.5\n    if den_x == 0 or den_y == 0:\n        return 0.0\n    return round(num / (den_x * den_y), 4)\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert pearson_r([1, 2, 3], [2, 4, 6]) == 1.0 and pearson_r([1, 2, 3], [6, 4, 2]) == -1.0', description: 'Pearson correlation' }], explanation: 'Normalize covariance by the product of both standard deviations.' },
        { prompt: 'Write `iqr_outlier_bounds(vals: list[float]) -> tuple[float, float]` returning `(Q1 - 1.5*IQR, Q3 + 1.5*IQR)`.', starter_code: 'def iqr_outlier_bounds(vals: list) -> tuple:\n    pass\n', solution_code: 'def iqr_outlier_bounds(vals: list) -> tuple:\n    s = sorted(vals)\n    n = len(s)\n    q1, q3 = s[n // 4], s[(3 * n) // 4]\n    iqr_val = q3 - q1\n    return (q1 - 1.5 * iqr_val, q3 + 1.5 * iqr_val)\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert iqr_outlier_bounds([1, 2, 3, 4, 5, 6, 7, 8]) == (-3.0, 13.0)', description: 'Tukey outlier fences' }], explanation: 'Sort first, locate Q1 and Q3, then compute `1.5 * IQR` fences.' },
        { prompt: 'Write `weighted_mean(values: list[float], weights: list[float]) -> float`.', starter_code: 'def weighted_mean(values: list, weights: list) -> float:\n    pass\n', solution_code: 'def weighted_mean(values: list, weights: list) -> float:\n    total_w = sum(weights)\n    if total_w == 0:\n        raise ValueError("Weights sum to 0")\n    return round(sum(v * w for v, w in zip(values, weights)) / total_w, 4)\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert weighted_mean([80, 90], [0.25, 0.75]) == 87.5', description: 'Weighted average' }], explanation: 'Multiply each value by its weight and divide by total weight.' }
      ]
    }
  ),

  makeLesson(46, 'Data Science with NumPy & Pandas', '46.6', 'Data Visualization with Matplotlib', 'matplotlib_visualization', 'ds_visualization', ['46.5'],
    ['Choose the right chart type (line, bar, scatter, histogram)', 'Understand Matplotlib Figure and Axes objects', 'Bin continuous data into histogram buckets', 'Avoid misleading axes and chart clutter'],
    {
      micro1: {
        content: `### Choosing the Right Chart\n\n- **Line chart** (\`ax.plot\`): trends over time.\n- **Bar chart** (\`ax.bar\`): comparing discrete categories.\n- **Scatter plot** (\`ax.scatter\`): relationship between two numeric variables.\n- **Histogram** (\`ax.hist\`): distribution of one numeric variable.\n\n\`\`\`python\n# Object-oriented Matplotlib API:\n# fig, ax = plt.subplots()\n# ax.plot(x, y); ax.set_title("Revenue")\nprint("Always label axes and units!")\n\`\`\``,
        explanation: 'Using the `fig, ax = plt.subplots()` OO API gives explicit control over multi-panel figures.',
        mental_model: '`Figure` is the canvas; `Axes` is an individual plot with x/y axes, title, and data.'
      },
      micro2: {
        content: `### Histograms & Binning\n\nA histogram groups continuous values into equal-width bins and counts how many fall into each bin.\n\n\`\`\`python\nscores = [12, 18, 25, 42, 49]\nbins = [0, 0, 0]  # 0-19, 20-39, 40-59\nfor s in scores:\n    bins[s // 20] += 1\nprint(bins)\n\`\`\``,
        explanation: 'Bin width controls the bias-variance trade-off of a histogram: too few bins hide detail; too many create noise.',
        mental_model: 'A histogram is a bar chart of bucketed counts.'
      },
      mcqs: [
        { prompt: 'Which plot type best shows the correlation between house square footage and price?', options: ['Scatter plot', 'Pie chart', 'Line chart', 'Stacked bar chart'], correct_answer: 'Scatter plot', explanation: 'Scatter plots display the joint distribution of two continuous variables.' },
        { prompt: 'In Matplotlib\'s object-oriented API, what does `fig, ax = plt.subplots()` return?', options: ['A Figure container and an Axes plot object', 'A Pandas DataFrame', 'A NumPy array of pixels', 'An HTML canvas'], correct_answer: 'A Figure container and an Axes plot object', explanation: 'All plotting methods (`ax.plot`, `ax.set_xlabel`) are called on `ax`.' },
        { prompt: 'Why can truncating a bar chart\'s y-axis (not starting at 0) be misleading?', options: ['It visually exaggerates small differences between bar heights', 'Matplotlib crashes if y != 0', 'Bar charts cannot display negative values', 'It hides the legend'], correct_answer: 'It visually exaggerates small differences between bar heights', explanation: 'Bar lengths encode magnitude from zero; truncating distorts proportions.' }
      ],
      preds: [
        { code: 'vals = [5, 15, 25, 29]\nbins = {0: 0, 1: 0, 2: 0}\nfor v in vals: bins[v // 10] += 1\nprint(bins)', options: ['{0: 1, 1: 1, 2: 2}', '{0: 1, 1: 2, 2: 1}', '{0: 2, 1: 1, 2: 1}', 'KeyError'], correct_answer: '{0: 1, 1: 1, 2: 2}', explanation: '5->bin 0, 15->bin 1, 25 & 29->bin 2.' },
        { code: 'bar_widths = [10, 20, 30]\nprint([round(w / max(bar_widths) * 10) for w in bar_widths])', options: ['[3, 7, 10]', '[1, 2, 3]', '[10, 20, 30]', '[0, 5, 10]'], correct_answer: '[3, 7, 10]', explanation: 'Scaling to a 10-char ASCII bar gives `[3, 7, 10]`.' }
      ],
      blanks: [
        { prompt: 'Set the x-axis label on an Axes object:\n`ax.___("Time (seconds)")`', correct_answer: 'set_xlabel', accepted_answers: ['set_xlabel'], explanation: '`ax.set_xlabel()` sets the horizontal axis label.' },
        { prompt: 'Save a Matplotlib figure to PNG:\n`fig.___("chart.png", dpi=150)`', correct_answer: 'savefig', accepted_answers: ['savefig'], explanation: '`fig.savefig()` exports the figure to disk.' }
      ],
      orders: [
        { prompt: 'Order the lines to create and label a Matplotlib line chart:', options: ['fig, ax = plt.subplots()', 'ax.plot(x, y)', 'ax.set_title("Growth")', 'fig.savefig("out.png")'], correct_answer: ['fig, ax = plt.subplots()', 'ax.plot(x, y)', 'ax.set_title("Growth")', 'fig.savefig("out.png")'], explanation: 'Create figure -> plot data -> annotate -> save.' },
        { prompt: 'Order the lines to build an ASCII bar chart:', options: ['for label, val in items:', '    print(f"{label}: " + "#" * val)'], correct_answer: ['for label, val in items:', '    print(f"{label}: " + "#" * val)'], explanation: 'Loop over pairs and render each bar.' }
      ],
      fixes: [
        { prompt: 'Fix `histogram_bins(vals, bin_size, num_bins)` so values at the upper boundary clamp to the last bin instead of raising `IndexError`.', starter_code: 'def histogram_bins(vals: list, bin_size: int, num_bins: int) -> list:\n    counts = [0] * num_bins\n    for v in vals:\n        counts[int(v // bin_size)] += 1\n    return counts\n', solution_code: 'def histogram_bins(vals: list, bin_size: int, num_bins: int) -> list:\n    counts = [0] * num_bins\n    for v in vals:\n        idx = min(num_bins - 1, max(0, int(v // bin_size)))\n        counts[idx] += 1\n    return counts\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert histogram_bins([0, 15, 30], 10, 3) == [1, 1, 1]', description: 'Clamp bin index' }], explanation: 'Clamp `idx` to `[0, num_bins - 1]`.' },
        { prompt: 'Fix `recommend_chart(x_type, y_type)` so two numeric variables return `"scatter"`.', starter_code: 'def recommend_chart(x_type: str, y_type: str) -> str:\n    if x_type == "category": return "bar"\n    return "pie"\n', solution_code: 'def recommend_chart(x_type: str, y_type: str) -> str:\n    if x_type == "time" and y_type == "numeric": return "line"\n    if x_type == "category" and y_type == "numeric": return "bar"\n    if x_type == "numeric" and y_type == "numeric": return "scatter"\n    return "histogram"\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert recommend_chart("numeric", "numeric") == "scatter" and recommend_chart("time", "numeric") == "line"', description: 'Recommend chart type' }], explanation: 'Map `(numeric, numeric)` to `"scatter"` and `(time, numeric)` to `"line"`.' }
      ],
      writes: [
        { prompt: 'Write `ascii_bar_chart(data: dict[str, int], max_width: int = 10) -> list[str]` scaling bars proportionally to `max(data.values())`.', starter_code: 'def ascii_bar_chart(data: dict, max_width: int = 10) -> list:\n    pass\n', solution_code: 'def ascii_bar_chart(data: dict, max_width: int = 10) -> list:\n    if not data: return []\n    peak = max(data.values()) or 1\n    return [f"{k}: {\'#\' * round(v / peak * max_width)}" for k, v in data.items()]\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert ascii_bar_chart({"A": 5, "B": 10}, 10) == ["A: #####", "B: ##########"]', description: 'Proportional ASCII bar chart' }], explanation: 'Scale each value by `max_width / peak`.' },
        { prompt: 'Write `moving_average(series: list[float], window: int) -> list[float]` computing simple moving averages.', starter_code: 'def moving_average(series: list, window: int) -> list:\n    pass\n', solution_code: 'def moving_average(series: list, window: int) -> list:\n    if window <= 0 or window > len(series): return []\n    return [round(sum(series[i:i+window]) / window, 2) for i in range(len(series) - window + 1)]\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert moving_average([10, 20, 30, 40], 2) == [15.0, 25.0, 35.0]', description: 'Rolling window mean' }], explanation: 'Slide a window of size `window` across the series.' },
        { prompt: 'Write `normalize_series(vals: list[float]) -> list[float]` dividing each element by `sum(vals)` (for stacked percentage charts).', starter_code: 'def normalize_series(vals: list) -> list:\n    pass\n', solution_code: 'def normalize_series(vals: list) -> list:\n    total = sum(vals)\n    if total == 0: return [0.0 for _ in vals]\n    return [round(v / total, 4) for v in vals]\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert normalize_series([25, 75]) == [0.25, 0.75]', description: 'Normalize proportions' }], explanation: 'Divide each value by `sum(vals)` while guarding against zero sum.' }
      ]
    }
  ),

  makeLesson(46, 'Data Science with NumPy & Pandas', '46.7', 'Exploratory Data Analysis (EDA) on Real Datasets', 'exploratory_data_analysis', 'ds_eda', ['46.6'],
    ['Follow a structured EDA checklist on raw datasets', 'Detect data leakage, target imbalance, and anomalies', 'Compute cohort/segment conversion metrics', 'Build an end-to-end EDA summary generator'],
    {
      micro1: {
        content: `### The EDA Checklist\n\nBefore training any model, perform **Exploratory Data Analysis**:\n1. Shape & schema (\`rows x cols\`, dtypes)\n2. Missingness & duplicates\n3. Target distribution (is the dataset imbalanced?)\n4. Feature correlations & outliers\n\n\`\`\`python\ntargets = [0, 0, 0, 0, 1]\npos_rate = sum(targets) / len(targets)\nprint(f"Positive class rate: {pos_rate:.0%}")\n\`\`\``,
        explanation: 'Discovering a 99:1 class imbalance during EDA prevents building a useless "always predict 0" model.',
        mental_model: 'EDA is detective work: interrogate your data before trusting it.'
      },
      micro2: {
        content: `### Catching Data Leakage Early\n\n**Data leakage** happens when a feature contains information that would not exist at prediction time (e.g., \`refund_issued_date\` when predicting \`will_buy\`).\n\n\`\`\`python\n# Always audit feature timestamps relative to prediction time!\nprint("EDA catches leakage before training.")\n\`\`\``,
        explanation: 'A feature with 0.99 correlation to the target is often a leakage bug, not a miracle.',
        mental_model: 'Ask for every column: "Do we actually know this value at the moment we make the prediction?"'
      },
      mcqs: [
        { prompt: 'Why is checking target class balance critical during EDA?', options: ['Severe class imbalance makes raw accuracy misleading and requires F1/PR-AUC or resampling', 'Python cannot store 0s and 1s together', 'It speeds up CSV loading', 'It removes missing values'], correct_answer: 'Severe class imbalance makes raw accuracy misleading and requires F1/PR-AUC or resampling', explanation: 'On 99% negative data, a dummy model gets 99% accuracy while catching 0 positives.' },
        { prompt: 'What is "data leakage" in a dataset?', options: ['Including features that reveal future or target-derived information unavailable at inference time', 'Saving a CSV without headers', 'Using float32 instead of float64', 'Dropping duplicate rows'], correct_answer: 'Including features that reveal future or target-derived information unavailable at inference time', explanation: 'Leakage inflates offline validation scores and fails catastrophically in production.' },
        { prompt: 'Which pair of checks detects duplicate entities and missingness?', options: ['`duplicated().sum()` and `isna().sum()`', '`head()` and `tail()`', '`plot()` and `show()`', '`to_csv()` and `to_json()`'], correct_answer: '`duplicated().sum()` and `isna().sum()`', explanation: 'Both return exact counts of data quality issues.' }
      ],
      preds: [
        { code: 'y = [0, 0, 0, 1, 0, 0, 0, 0, 0, 1]\nprint(round(sum(y) / len(y), 2))', options: ['0.2', '0.8', '2', '0.5'], correct_answer: '0.2', explanation: '2 positives out of 10 rows is `0.2` (20%).' },
        { code: 'cols = ["user_id", "age", "churn_reason"]\nsafe = [c for c in cols if "churn" not in c]\nprint(safe)', options: ["['user_id', 'age']", "['churn_reason']", "['age']", '[]'], correct_answer: "['user_id', 'age']", explanation: '`churn_reason` is post-event leakage and gets filtered out.' }
      ],
      blanks: [
        { prompt: 'Compute the positive class ratio for binary labels `y`:\n`ratio = sum(y) / ___(y)`', correct_answer: 'len', accepted_answers: ['len'], explanation: 'Sum of 1s divided by total count gives the positive class rate.' },
        { prompt: 'Features available only *after* the target event occurs cause data ___.', correct_answer: 'leakage', accepted_answers: ['leakage'], explanation: 'Data leakage invalidates model evaluation.' }
      ],
      orders: [
        { prompt: 'Order the EDA workflow steps:', options: ['Audit missing values & duplicates', 'Inspect shape and column types', 'Analyze target distribution & feature correlations'], correct_answer: ['Inspect shape and column types', 'Audit missing values & duplicates', 'Analyze target distribution & feature correlations'], explanation: 'Schema -> data quality -> distributions & relationships.' },
        { prompt: 'Order the lines to compute conversion rate per cohort:', options: ['rates = {k: round(sum(vs)/len(vs), 2) for k, vs in cohorts.items()}', 'cohorts = {"web": [1, 0, 1], "ios": [1, 1]}', 'print(rates)'], correct_answer: ['cohorts = {"web": [1, 0, 1], "ios": [1, 1]}', 'rates = {k: round(sum(vs)/len(vs), 2) for k, vs in cohorts.items()}', 'print(rates)'], explanation: 'Define cohorts -> compute mean conversion -> print.' }
      ],
      fixes: [
        { prompt: 'Fix `is_imbalanced(labels, threshold=0.1)` so it returns `True` if the minority class fraction is `< threshold`.', starter_code: 'def is_imbalanced(labels: list, threshold: float = 0.1) -> bool:\n    pos = sum(labels) / len(labels)\n    return pos < threshold\n', solution_code: 'def is_imbalanced(labels: list, threshold: float = 0.1) -> bool:\n    if not labels: return False\n    pos = sum(labels) / len(labels)\n    minority = min(pos, 1.0 - pos)\n    return minority < threshold\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert is_imbalanced([1]*9 + [0], 0.15) is True and is_imbalanced([1, 0, 1, 0], 0.15) is False', description: 'Check minority class regardless of 0 or 1' }], explanation: 'Use `min(pos, 1.0 - pos)` so imbalance is detected whether 0 or 1 is the minority.' },
        { prompt: 'Fix `eda_summary(rows)` so it handles an empty dataset without crashing.', starter_code: 'def eda_summary(rows: list) -> dict:\n    return {"rows": len(rows), "cols": len(rows[0])}\n', solution_code: 'def eda_summary(rows: list) -> dict:\n    return {"rows": len(rows), "cols": len(rows[0]) if rows else 0}\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert eda_summary([]) == {"rows": 0, "cols": 0}', description: 'Handle empty dataset' }], explanation: 'Guard `rows[0]` when `rows` is empty.' }
      ],
      writes: [
        { prompt: 'Write `cohort_conversion(events: list[dict]) -> dict[str, float]` grouping by `"channel"` and computing mean `"converted"` (0 or 1).', starter_code: 'def cohort_conversion(events: list) -> dict:\n    pass\n', solution_code: 'def cohort_conversion(events: list) -> dict:\n    groups = {}\n    for e in events:\n        groups.setdefault(e["channel"], []).append(e["converted"])\n    return {k: round(sum(vs) / len(vs), 2) for k, vs in groups.items()}\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert cohort_conversion([{"channel": "web", "converted": 1}, {"channel": "web", "converted": 0}]) == {"web": 0.5}', description: 'Cohort conversion rate' }], explanation: 'Group binary outcomes by channel and compute each group\'s mean.' },
        { prompt: 'Write `detect_constant_columns(rows: list[dict]) -> list[str]` returning column names that have `<= 1` unique non-None value.', starter_code: 'def detect_constant_columns(rows: list) -> list:\n    pass\n', solution_code: 'def detect_constant_columns(rows: list) -> list:\n    if not rows: return []\n    cols = list(rows[0].keys())\n    return [c for c in cols if len({r.get(c) for r in rows if r.get(c) is not None}) <= 1]\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert detect_constant_columns([{"a": 1, "b": 2}, {"a": 1, "b": 3}]) == ["a"]', description: 'Detect zero-variance columns' }], explanation: 'Collect unique non-None values per column in a set and check `len <= 1`.' },
        { prompt: 'Write `flag_leaky_columns(cols: list[str], forbidden_keywords: list[str]) -> list[str]` returning columns containing any forbidden keyword (case-insensitive).', starter_code: 'def flag_leaky_columns(cols: list, forbidden_keywords: list) -> list:\n    pass\n', solution_code: 'def flag_leaky_columns(cols: list, forbidden_keywords: list) -> list:\n    kws = [k.lower() for k in forbidden_keywords]\n    return [c for c in cols if any(k in c.lower() for k in kws)]\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert flag_leaky_columns(["age", "refund_date", "total"], ["refund", "cancel"]) == ["refund_date"]', description: 'Flag potential leakage columns' }], explanation: 'Check substring matches case-insensitively.' }
      ]
    }
  )
];

module.exports = { LESSONS_PART1, makeLesson };
