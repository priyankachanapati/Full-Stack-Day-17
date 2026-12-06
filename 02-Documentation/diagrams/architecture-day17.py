import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib.patches import FancyBboxPatch

fig, ax = plt.subplots(figsize=(12, 6.4), dpi=160)
ax.set_xlim(0, 120); ax.set_ylim(0, 64); ax.axis("off")
INK, MUTED = "#1f2933", "#52606d"
def box(x, y, w, h, title, lines, color):
    ax.add_patch(FancyBboxPatch((x, y), w, h, boxstyle="round,pad=0.4,rounding_size=1.2", fc=color, ec=INK, lw=1.1))
    ax.text(x + w / 2, y + h - 2.6, title, ha="center", va="top", fontsize=10.5, weight="bold", color=INK)
    for i, line in enumerate(lines):
        ax.text(x + w / 2, y + h - 6.6 - i * 3.1, line, ha="center", va="top", fontsize=8.3, color=MUTED)
def arrow(x1, y1, x2, y2, label="", dy=1.2):
    ax.annotate("", xy=(x2, y2), xytext=(x1, y1), arrowprops=dict(arrowstyle="-|>", color=INK, lw=1.1))
    if label: ax.text((x1 + x2) / 2, (y1 + y2) / 2 + dy, label, ha="center", fontsize=7.8, color=MUTED)

box(1, 44, 28, 17, "React UI", ["TicketDetailPage → SimilarTickets", "KnowledgePage (#/knowledge)", "score bar · resolution · states"], "#e8f1fb")
box(44, 40, 34, 21, "FastAPI routers", ["system · auth · tickets · ai · agent", "knowledge: /tickets/{id}/similar", "/knowledge/search · /knowledge/reindex", "AsyncCurrentUser · AsyncAccessibleTicket", "Server-Timing: embed · search · db"], "#fdf3e3")
box(91, 46, 28, 15, "SQLite (async)", ["SQLAlchemy AsyncSession", "aiosqlite · visible_to re-check", "resolution = latest agent comment"], "#e9f5ec")
box(44, 8, 34, 20, "knowledge/ (worker thread)", ["KnowledgeBase: upsert · remove · sync", "embed_query · nearest(limit, owner,", "exclude) · safe_sync (background)"], "#f3eefb")
box(1, 8, 28, 17, "Local model", ["all-MiniLM-L6-v2 (ONNX, 384 dim)", "onnxruntime on CPU, ~20 ms/query", "no API key, text stays local"], "#fbeaea")
box(91, 8, 28, 17, "ChromaDB (embedded)", ["PersistentClient · KNOWLEDGE_DIR", "cosine · metadata: requester_id,", "status, category"], "#eef2f6")

arrow(29.8, 53, 43.6, 53, "HTTP + token", dy=1.6)
arrow(78.4, 53, 90.6, 53, "async", dy=1.6)
arrow(61, 39.6, 61, 28.4)
ax.text(62.2, 34, "run_in_threadpool", ha="left", va="center", fontsize=7.8, color=MUTED)
ax.text(62.5, 34, "", fontsize=1)
arrow(43.6, 17, 29.8, 17, "embed(text)", dy=1.6)
arrow(78.4, 17, 90.6, 17, "query / upsert", dy=1.6)
ax.text(61, 2.2, "PATCH /tickets/{id}/status → resolved/closed: upsert · reopened: remove (BackgroundTasks; failure logged, status kept)", ha="center", fontsize=8.3, color=INK)
fig.savefig("architecture-day17.png", bbox_inches="tight", facecolor="white")
