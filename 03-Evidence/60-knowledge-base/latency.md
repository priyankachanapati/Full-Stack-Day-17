# Knowledge-base latency and profile (Mini-Project 2)

Setup (`backend/perf/kb_load_test.sh`): 2,040 resolved/closed tickets indexed (the 40 evaluation tickets + 2,000
generated), real model `all-MiniLM-L6-v2` on the laptop CPU, ChromaDB on disk, 1 uvicorn worker,
`hey -n 500 -c 10` after a warm-up. Raw output in `latency/`.

| Endpoint | p50 | p95 | p99 | avg | req/s | Target |
|---|---|---|---|---|---|---|
| `GET /knowledge/search?q=…&limit=3` | 166 ms | **210 ms** | 236 ms | 165 ms | 60 | p95 < 1,500 ms ✔ |
| `GET /tickets/{id}/similar?limit=3` | 175 ms | **233 ms** | 1,134 ms | 191 ms | 52 | p95 < 1,500 ms ✔ |

Where the time goes (Server-Timing header, 50 sequential requests, median): embed 22 ms, vector search 1 ms,
database 0.8 ms. cProfile of 50 searches (`latency/cprofile-50-searches.txt`): 0.96 s of 1.00 s is
`onnxruntime … run` (the model), 0.013 s the Chroma query, 0.002 s the tokenizer.

Reading the numbers:
- One request alone takes ~25 ms. With 10 at once, requests wait for each other because the model uses the CPU
  (about 60 embeddings per second with one worker), so p50 rises to ~170 ms. The p99 of 1.1 s on `/similar` is a few
  requests that waited behind others; I saw it once and did not tune it.
- Embedding runs in a worker thread (`run_in_threadpool`), so other endpoints stay responsive meanwhile.
- First use loads the model (~1.4 s). Indexing is slower: `POST /knowledge/reindex` of 2,040 tickets took 42 s
  (`latency/reindex.txt`), which is acceptable for an occasional admin action. One resolved ticket is indexed in
  about 20 ms after its status change, in a background task.
- Possible next steps if needed: more uvicorn workers, a cache for repeated queries, batching for reindex.
