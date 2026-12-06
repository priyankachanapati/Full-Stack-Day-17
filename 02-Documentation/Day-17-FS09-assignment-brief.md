# Day 17 – FS09 Debugging, Performance & Mini-Project 2 – assignment brief

Source: `References/curriculum-fullstack-days-09-20.md` (A152–A157) and the learner's Day 17 request (6 Dec 2026).
Day pass: Mini-Project 2 ≥ 75 % (rubric: functional 30, retrieval ≥ 7/10 20, tests 15, performance 15, code
quality & docs 20; no criterion below 3). Starting point: Full-Stack-Day-16 `aef2241` (latest stable: 453 backend,
91 frontend, 14 E2E tests green; Day 16 PR still open, not merged).

| Id | Activity | Required output | Who |
|---|---|---|---|
| A152 | Kickoff | objectives, tool check | learner |
| A153 | Chrome DevTools debugging (video, first 15 min) | planted React bug found with a breakpoint (not console.log); network issue in DevTools; screenshots | video: learner; lab: done (automated session, see AI log) |
| A154 | VS Code Python debugger (video, first 15 min) | launch config, breakpoints, conditional breakpoint, Watch on a failing FastAPI endpoint; screenshots | video: learner; lab: done (automated session) |
| A155 | Performance & maintainability (video 03:37:35–04:28:18) | APIRouter modules, async DB, slow endpoint / N+1 fixed, before/after with a load tool | video: learner; lab: done |
| A156 | Mini-Project 2: similar resolved tickets | spec + plan, embeddings, pgvector/Chroma, endpoint, top 3 with score in UI, 10-query evaluation ≥ 7/10, p95 < 1.5 s, PR, evaluation sheet, latency, demo | done (relevance judgements need learner confirmation) |
| A157 | Review and grading | 5-minute walkthrough, 2 questions about AI-generated parts, score ≥ 75 % in LMS | learner + reviewer |

Decisions: local embedding model instead of a paid "Embedding API" (Groq has no embeddings endpoint); ChromaDB
embedded instead of pgvector (no PostgreSQL in this project); employees only get their own resolved tickets.
