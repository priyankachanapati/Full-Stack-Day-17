"""Day 17 demo data: Asha and Ben (employees), Chen (agent), the 40 evaluation tickets as resolved/closed tickets
with the agent's resolution comment, and a few open tickets. Synthetic data only.

Usage (in 01-Code/backend, fresh DATABASE_URL): DEMO_PASSWORD=... PYTHONPATH=src uv run python \
    ../../02-Documentation/demo/prepare_demo.py
"""

import json
import os
from datetime import timedelta
from pathlib import Path

from ticket_api.database import SessionLocal
from ticket_api.models import Comment, Ticket, User, utc_now
from ticket_api.security import hasher

CORPUS = Path("eval/knowledge/resolved_tickets.json")
OPEN = [
    ("VPN keeps dropping during calls", "My remote connection falls over whenever I am in a Teams meeting.", 0, "high"),
    ("Second screen stays black", "The monitor on my dock shows nothing since this morning.", 0, "medium"),
    ("Locked out after changing password", "I changed my password yesterday and now my account keeps locking.", 1, "high"),
]


def main() -> None:
    password_hash = hasher.hash(os.environ["DEMO_PASSWORD"])
    with SessionLocal() as db:
        people = [
            User(name="Asha Example", email="asha@example.com", role="employee", password_hash=password_hash),
            User(name="Ben Example", email="ben@example.com", role="employee", password_hash=password_hash),
            User(name="Chen Example", email="chen@example.com", role="agent", password_hash=password_hash),
        ]
        db.add_all(people)
        db.flush()
        agent = people[2]
        start = utc_now() - timedelta(days=20)
        for i, item in enumerate(json.loads(CORPUS.read_text())["tickets"]):
            created = start + timedelta(hours=9 * i)
            ticket = Ticket(title=item["title"], description=item["description"], category=item["category"],
                            status="closed" if i % 3 == 0 else "resolved", requester_id=people[i % 2].id,
                            created_at=created, updated_at=created)
            db.add(ticket)
            db.flush()
            db.add(Comment(ticket_id=ticket.id, author_id=agent.id, body=item["resolution"]))
        for title, description, owner, priority in OPEN:
            db.add(Ticket(title=title, description=description, requester_id=people[owner].id, priority=priority))
        db.commit()
    print("Demo data ready.")


if __name__ == "__main__":
    main()
