# Retrieval evaluation sheet – 10 queries (Mini-Project 2)

Model `all-MiniLM-L6-v2` (local), 40 resolved/closed tickets indexed (synthetic corpus `backend/eval/knowledge/`),
queries and relevant areas fixed and committed before the first run (commit "Evaluation set (before the first run)").
Run: `PYTHONPATH=src uv run python eval/knowledge/run_kb_eval.py` – through the real API (`GET /knowledge/search?limit=3`) as an agent.

**Rule (spec 005):** a query is relevant when the top-1 suggestion solves the same problem (same problem area and a
fix that would help the person). Judged by reading the title, description and resolution of each suggestion.

Judgements below were made by Claude Code when the run finished (6 Dec 2026). **Learner confirmation: pending** –
mark each row in the last column (agree / disagree + reason) before the review.

| Query | Text | Top-1 suggestion (score) | Relevant? | #2 / #3 | Notes | Learner check |
|---|---|---|---|---|---|---|
| Q1 | my remote access keeps cutting out and I have to reconnect all the time | VPN disconnects every 30 minutes (0.58) | **Yes** | Wireless drops when moving between floors (0.35); VPN login says password wrong (0.32) | Top-1 is the VPN disconnect ticket; its fix (client update) fits. #2 (Wi-Fi roaming) and #3 (VPN password) are other problems. | pending |
| Q2 | paper stuck in the copier again | Printer on floor 2 jams constantly (0.61) | **Yes** | Printer prints faded pages (0.51); Print jobs stay in the queue (0.43) | "copier" and "paper stuck" found the paper-jam ticket. #2 and #3 are printer tickets with other problems. | pending |
| Q3 | I changed my password and now I am locked out | Account locked after password change (0.83) | **Yes** | Forgot my Windows password (0.62); Password expired message at login (0.61) | Exact problem and the right fix (old password saved on the phone). #2 and #3 are related password tickets. | pending |
| Q4 | switched to a new mobile and the two-factor app is empty | New phone, authenticator codes missing (0.47) | **Yes** | MFA push notifications do not arrive (0.30); Desk phone has no dial tone (0.28) | Right ticket, but the lowest top-1 score (0.47); #3 (desk phone) shows that 'phone' alone pulls in unrelated tickets. | pending |
| Q5 | no new mails are coming into my inbox | Outlook not receiving new emails (0.72) | **Yes** | Shared mailbox not visible in Outlook (0.36); MFA push notifications do not arrive (0.32) | Right ticket (mailbox over quota). #3 (MFA notifications) is unrelated. | pending |
| Q6 | second screen stays dark when plugged into the dock | External monitor not detected (0.76) | **Yes** | Screen flickers on docking station (0.56); Meeting room screen does not turn on (0.30) | Right ticket (dock firmware). #2 also docking/display, useful; #3 unrelated. | pending |
| Q7 | people in the call cannot hear me speaking | Teams microphone not working (0.63) | **Yes** | Echo during Teams calls (0.56); Desk phone has no dial tone (0.47) | Right ticket (wrong microphone in Teams); #2 (echo) related; #3 desk phone unrelated but close in score (0.467). | pending |
| Q8 | notebook battery empty very quickly | Laptop battery drains in an hour (0.73) | **Yes** | Laptop does not charge (0.48); Laptop will not turn on (0.39) | Right ticket (battery health); #2 and #3 are other power problems. | pending |
| Q9 | permission denied when I open a folder on the network share | Access denied to finance share (0.62) | **Yes** | Cannot save files to team folder (0.52); Network drive S: missing (0.42) | Right ticket (group membership); #2 (read-only rights) is also a valid answer. | pending |
| Q10 | pc got really sluggish since the latest patch | Computer very slow after update (0.63) | **Yes** | Wi-Fi very slow in meeting room B (0.31); Screen flickers on docking station (0.26) | Right ticket (slow after update); #2 and #3 unrelated. | pending |

**Result: 10 / 10 relevant (pass ≥ 7/10).** Automatic area check agrees: top-1 area match 10/10, area in top 3 10/10.
Median latency of these 10 calls in-process: 21.0 ms (load test: `latency.md`).

## Honest limits
- The corpus and the queries are synthetic and small (40 tickets, 13 areas, 10 queries) and were written by Claude Code
  for this evaluation; real tickets are messier. Several queries still share a key word with their ticket
  ("battery", "password", "inbox"), which makes them easier.
- Score margins are small in places: Q4 top-1 0.47; Q7 unrelated #3 at 0.467. A score threshold would hide weak
  suggestions, but I did not add one: with 10 queries there is too little data to choose it.
- Ranks 2–3 are often the same area but a different problem; the UI shows the score so the agent can judge.
- The full top 3 with resolutions: `eval-run-1/top3.md`; raw data: `eval-run-1/results.json`.
