# Day 17 debugging lab (A153, A154)

Two bugs were planted on purpose (`planted-frontend-bug.patch`, `planted-backend-bug.patch`), found with real
debuggers (no `console.log`, no print statements), then removed (`git apply -R`) and covered by regression tests.

| | React bug (Chrome DevTools) | Backend bug (VS Code Python debugger) |
|---|---|---|
| Planted change | `TicketFilters.tsx` line 33: priority `onChange` writes into `status` (copy-paste error) | `sla.py`: `STATUSES` spells `"in-progress"` instead of `"in_progress"` |
| Symptom | Choosing a priority shows "Check the listed fields." | SLA dashboard shows "Cannot reach the server" |
| Network tab | `GET /tickets?status=high…` → 422, Problem body: field `status` | `GET /dashboard` → 500, no `Access-Control-Allow-Origin`; Console: CORS error |
| Debugger | Breakpoint on line 33, Scope shows `filters`, Call Stack; Step into → `changeFilters`: `next = {status: 'medium'}` | Breakpoint in the route, conditional breakpoint `status not in counts` in `summarise`; Watch `counts[status]` = `KeyError`, `STATUSES` = `('open', 'in-progress', …)` |
| Root cause | the handler builds the object with the wrong key | the dict keys come from a misspelled constant; the first in-progress ticket raises `KeyError` |
| Fix | key `priority` again | spelling restored |
| Regression test | `frontend/src/components/TicketFilters.test.tsx` | `backend/tests/test_debugging_lab.py` (statuses equal the model's, dashboard counts an in-progress ticket) |

Second root cause found in DevTools: a 500 produced by FastAPI's catch-all handler leaves the CORS middleware, so the
browser hides it as a CORS failure. Fixed with `errors.UnexpectedErrors` (added inside CORS) and tested
(`test_a_500_still_carries_the_cors_header`).

## How the sessions were run
- `debug-lab/prepare.sh` (backend) makes a fresh seed database and the git-ignored `backend/.env.debug`.
- DevTools: `devtools-session.mjs` opens Chrome's own DevTools front end for the app tab (remote-debugging port) and
  uses it like a person: Network panel, Console, Quick Open, gutter breakpoint, Scope, Call Stack, step buttons.
  The Authorization header value is masked in every picture.
- VS Code: `capture-vscode.sh` starts VS Code 1.148 with a separate profile, the Python + Python Debugger extensions
  and `vscode-driver/` (a small extension that sets the breakpoints, starts `.vscode/launch.json`, adds the Watch
  expressions and continues). Each state is a `screencapture` of the VS Code window.
- These runs were automated by Claude Code. Repeating them by hand (F5, clicking the gutter, typing the condition)
  is the learner's practice item and is listed as pending in the submission checklist.
