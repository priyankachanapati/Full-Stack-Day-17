# 5-minute walkthrough script (A157 review)

Have open: the app (seeded with `02-Documentation/demo/prepare_demo.py`), the PR, this repo, the Google Doc.

| Time | Show | Say (short) |
|---|---|---|
| 0:00–0:30 | Ticket page of "VPN keeps dropping during calls" | Goal: agents reuse fixes from resolved tickets. Under each ticket the 3 most similar resolved tickets, with a similarity score and the resolution note. |
| 0:30–1:15 | Knowledge base page: "paper stuck in the copier again" | Search by meaning: "copier" and "paper stuck" find "Printer on floor 2 jams constantly". Model all-MiniLM-L6-v2 runs locally: no API key, ticket text stays on the machine; Groq has no embeddings endpoint. |
| 1:15–2:00 | Resolve "Second screen stays black", search again | When a ticket becomes resolved/closed it is embedded and stored in ChromaDB in a background task; reopened tickets are removed. Reindex endpoint for agents. |
| 2:00–2:30 | Sign in as Asha, search | Employees only get their own resolved tickets: filtered in ChromaDB by requester and again in the database with `visible_to`; every result is re-read from the DB. |
| 2:30–3:15 | `03-Evidence/60-knowledge-base/evaluation-sheet.md` | 10 queries written before the first run, judged on the top-1 result: 10/10 relevant (≥ 7 needed). Limits: small synthetic corpus, some shared words, low margin on Q4. |
| 3:15–3:50 | `latency.md` | p95 210 ms (search) and 233 ms (similar) with hey, 10 concurrent, 2,040 tickets; target 1.5 s. Server-Timing and cProfile: ~96 % of the time is the model (~20 ms). |
| 3:50–4:30 | `50-performance/summary.md`, `routers/` | Routers split by area; async DB; N+1 fixed (103 → 4 statements); dashboard p95 1,169 → 17 ms, same numbers proven by a test. |
| 4:30–5:00 | Debugging screenshots | DevTools: 422 in Network, breakpoint + step into showed the wrong key; VS Code: conditional breakpoint `status not in counts` + Watch showed the misspelled status. Tests: 501 backend (97 % branch coverage), 101 frontend, 15 E2E × 3 runs. |

## Likely questions about AI-generated parts (answer honestly)
1. *Which parts were AI-generated?* All code, tests, the evaluation corpus and the queries (Claude Code). I decided the
   requirements, the local-model choice and reviewed the results (see `ai-usage-log.md`).
2. *How do you know the AI-written search is correct and safe?* Tests for ranking, self-exclusion, employee filter,
   stale index entries, 401/403/404/422/503; the evaluation set was fixed before running; the DB re-check means a
   wrong index cannot leak a ticket.
3. *Why is the evaluation trustworthy?* It is small and synthetic; the queries were committed before the first run;
   the full top 3 is published; my own judgement column is in the sheet.
4. *What did the async change actually bring?* Mostly the query changes; async frees worker threads while waiting on
   the DB; not measured on its own (stated in the summary).
