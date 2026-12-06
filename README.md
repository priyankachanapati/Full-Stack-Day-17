# Full-Stack-Day-17 – FS09 Debugging, Performance & Mini-Project 2

Ticket application from Full-Stack-Day-16 (branch `001-automated-testing-refactoring`, commit `aef2241`, copied
unchanged; manifest `02-Documentation/reused-code-day16-aef2241.sha256`). Work on branch
`001-debugging-performance-kb-search`. All Day 16 features and tests are kept.

![Architecture](02-Documentation/diagrams/architecture-day17.png)

| Part | Where |
|---|---|
| Debugging lab (DevTools, VS Code), planted bugs, regression tests | `02-Documentation/debugging-lab/`, `01-Code/.vscode/launch.json`, `backend/tests/test_debugging_lab.py` |
| APIRouter modules, shared dependencies, async sessions | `backend/src/ticket_api/routers/`, `dependencies.py`, `database.py` |
| N+1 and dashboard fixes, performance tests and harness | `routers/tickets.py`, `sla.overdue_windows`, `tests/test_performance.py`, `backend/perf/` |
| Mini-Project 2 spec and plan | `01-Code/specs/005-knowledge-base-search/` |
| Knowledge base (local embeddings, ChromaDB) | `backend/src/ticket_api/knowledge/`, `routers/knowledge.py` |
| UI | `frontend/src/components/SimilarTickets.tsx`, `SuggestionList.tsx`, `pages/KnowledgePage.tsx` |
| Tests | `tests/test_knowledge_store.py`, `tests/test_knowledge_api.py`, `src/pages/Knowledge.test.tsx`, `e2e/knowledge-base.spec.ts` |
| Evaluation | `backend/eval/knowledge/`, `03-Evidence/60-knowledge-base/evaluation-sheet.md` |
| Evidence | `03-Evidence/` (index: `evidence-index.md`) |

## Results
- Debugging: React filter bug (wrong key → 422) and backend dashboard bug (misspelled status → 500) found with
  breakpoints; extra fix: 500 responses now carry CORS headers.
- Performance (5,000 tickets, hey -c 10): ticket list 103 → 4 SQL statements, p95 188 → 136 ms; comments 63 → 5,
  p95 108 → 86 ms; dashboard p95 1,169 → 17 ms.
- Knowledge base: 10/10 evaluation queries relevant (top-1); p95 210 ms (search), 233 ms (similar) with 2,040 tickets.
- Tests: backend 501 (453 kept), coverage 97 % with branches; frontend 101 (91 kept); Playwright 15/15 × 3 runs;
  activities 24 + 5. Scans: bandit, semgrep, npm audit 0; chromadb server advisories not reachable (embedded use).

## Run

    01-Code/run-tests.sh                                   # backend, activities, frontend (offline)
    cd 01-Code/frontend && npm run e2e                     # Playwright (uses the local model once, ~80 MB download)
    cd 01-Code/backend && perf/load_test.sh <dir> <label>  # performance before/after harness
    cd 01-Code/backend && perf/kb_load_test.sh <dir>       # knowledge-base latency
    cd 01-Code/backend && PYTHONPATH=src uv run python eval/knowledge/run_kb_eval.py <dir>

Environment: `KNOWLEDGE_DIR` (ChromaDB folder, default `knowledge-db`), `KNOWLEDGE_ENABLED=0` turns the feature off.

Document (private Google Doc): https://docs.google.com/document/d/1PM58RPxVje2YkSYb4Go8fkWwjZzlvIsCo8XZMPacChI/edit – its file links point to branch `001-debugging-performance-kb-search`.
Demo video (Google Drive, anyone with the link can view): https://drive.google.com/file/d/1wYXfmOlS2In5yz2dunkwutrEJoYRAW0R/view
