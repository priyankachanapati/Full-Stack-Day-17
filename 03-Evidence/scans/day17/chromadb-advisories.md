# pip-audit: 5 advisories for chromadb 1.5.9 (no fixed version published on 6 Dec 2026)

| Advisory | What it affects |
|---|---|
| PYSEC-2026-311 / CVE-2026-45829 (listed twice) | Chroma **HTTP server**: unauthenticated code injection through `/api/v2/.../collections` with a model repository and `trust_remote_code` |
| PYSEC-2026-3814 / CVE-2026-45833 | Chroma **HTTP server**: same with the UPDATE_COLLECTION permission |
| PYSEC-2026-3815 / CVE-2026-45831 | Chroma **server** authorization provider (SimpleRBAC) ignores tenant/database scope |
| PYSEC-2026-3813 / CVE-2026-45830 | Chroma **server**: authenticated users can reach other tenants' collections |

Assessment for this app: all five need a running Chroma server (its REST API or its RBAC auth). The ticket API
uses ChromaDB **embedded** (`chromadb.PersistentClient` in `knowledge/store.py`, `EphemeralClient` in tests): no Chroma
server is started, no port is opened, and no request data can choose an embedding function or `trust_remote_code`
(collections are created by our code with `embedding_function=None`; vectors come from our own model).
So the vulnerable code paths are not reachable here. Status: **accepted for the training project, not fixed**.

Conditions: never run `chroma run` / `HttpClient` for this app; update chromadb when a fixed version appears
(re-run `./scan.sh`). Alternative if a server is needed: pgvector in PostgreSQL.
Other scans: bandit 0 issues, semgrep 0 findings (323 rules, 133 files), npm audit 0.
