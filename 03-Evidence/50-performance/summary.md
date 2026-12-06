# Performance before / after (Day 17)

Same machine, same synthetic database (perf/seed_perf.py: 401 users, 5,000 tickets, 2,000 comments, fixed seed),
uvicorn with 1 worker, `hey -n 500 -c 10` after a 20-request warm-up. Raw output: `before/`, `after/`.
Before = Day 16 code (commit b5de017). After = APIRouter modules + async SQLAlchemy (aiosqlite) + the fixes below.

| Endpoint | SQL statements before → after | avg ms before → after | p95 ms before → after | p99 ms before → after | req/s before → after |
|---|---|---|---|---|---|
| GET /tickets?limit=100 (agent) | 103 → 4 | 152 → 99 | 188 → 136 | 211 → 147 | 65 → 100 |
| GET /tickets/5000/comments (60 comments) | 63 → 5 | 78 → 46 | 108 → 86 | 119 → 92 | 128 → 214 |
| GET /dashboard (agent, 5,000 tickets) | 2 → 4 | 1020 → 13 | 1169 → 17 | 1255 → 54 | 10 → 761 |

What changed and why:
- **N+1 in the ticket list**: `to_ticket()` read `ticket.requester.name`, a lazy load per ticket (100 tickets from
  100 different employees = 100 extra SELECTs). Now `selectinload(Ticket.requester)`: one `IN` query.
- **N+1 in the comment list**: `author_name` lazy-loaded each author (60 extra SELECTs). Now `selectinload(Comment.author)`.
- **Slow dashboard**: all 5,000 rows were loaded and the due date of every active ticket was computed in Python
  (day-by-day loop). Now status counts are a `GROUP BY`; tickets that are certainly overdue are counted in SQL
  (`sla.overdue_windows`); Python only checks tickets close to their deadline. Same numbers (test with 600 random tickets).
- **Async I/O**: auth, tickets, comments, dashboard and knowledge routes use `AsyncSession` (aiosqlite); Argon2 runs
  in a worker thread. I did not measure async on its own: on SQLite with one process most of the gain comes from
  the query changes above, and the async change mainly stops requests that wait on the database from holding a
  worker thread. The AI-triage and agent routes stay synchronous (their modules use the sync ORM).
- Remaining cost in the list endpoint is Python work per ticket (due date, Pydantic), not the database.
