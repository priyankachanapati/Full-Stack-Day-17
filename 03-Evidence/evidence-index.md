# Day 17 – Evidence index

Live = produced by a real run at the time. Saved = a stored result displayed again. Debugger pictures are
screenshots of the real Chrome DevTools front end and the real VS Code window (sessions driven by scripts in
`02-Documentation/debugging-lab/`; the bearer token is masked). App pictures are frames of the demo video.

| Folder / file | Shows | Live / saved |
|---|---|---|
| `00-baseline/00-baseline-offline-tests.txt` | copied Day 16 code: 453 backend, 24 + 5, 91 frontend | live |
| `10-debugging/devtools/bug-01..07` | Network 422 (`status=high`), Problem body, `/dashboard` 500 without CORS header, Console CORS error, breakpoint line 33, paused Scope + Call Stack, step into `changeFilters` (`next = {status: 'medium'}`) | live |
| `10-debugging/devtools/fixed-01..02` | after the fix: `priority=high` → 200 | live |
| `10-debugging/vscode/vscode-01..06` | breakpoints set, server under the debugger, paused in the route, conditional breakpoint + Watch (`KeyError: 'in_progress'`, `STATUSES` misspelled), 500 traceback, stopped | live |
| `10-debugging/01..03-*.txt` | failing tests with the planted bugs; regression tests fail with the bugs and pass after the fix | live |
| `20-coverage/01-backend-coverage-terminal.txt`, `html/`, `coverage.json` | 501 passed, 97 % (lines + branches) | live |
| `30-e2e/summary.txt`, `run-1..3/` | Playwright 15/15 in three consecutive runs (HTML reports local only) | live |
| `40-regression/01-final-offline-tests.txt` | backend 501, activities 24 + 5, frontend 101, lint and type checks | live |
| `50-performance/summary.md`, `before/`, `after/` | SQL statements and hey latency before/after (N+1, dashboard) | live |
| `60-knowledge-base/evaluation-sheet.md`, `eval-run-1/` | 10 queries, top 3, scores, judgements (10/10; learner confirmation pending) | live |
| `60-knowledge-base/latency.md`, `latency/` | hey p95 210 / 233 ms, Server-Timing breakdown, cProfile, reindex time | live |
| `scans/day17/` | bandit 0, semgrep 0, npm audit 0; pip-audit: 5 chromadb server advisories, assessed in `chromadb-advisories.md` | live |
| `70-demo/Day-17-FS09-demo.mp4`, `01..05-*.png` | 2 min 20 s recording of the running app (no captions) and frames from it | live |

## Pending (needs the learner or the reviewer)
Videos A153–A155, own hands-on repetition of the debugger steps, confirming the relevance judgements, PR review and
merge decision, 5-minute walkthrough and reviewer questions, rubric score and LMS.
