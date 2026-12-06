# Day 17 training videos – what to watch (not yet watched by the learner)

Viewing ranges come from the curriculum (A153–A155). The notes under "What to look for" describe the topics of the
lesson from the curriculum's learning objectives; they are **not** a summary of the videos, which have not been watched.

| Id | Video | Watch | Time |
|---|---|---|---|
| A153 | Debugging JavaScript – Chrome DevTools 101 – https://www.youtube.com/watch?v=H0XScE08hy8 | first 15 minutes (runtime not verified in the curriculum) | 15 min |
| A154 | Debug Python Like a Pro in VS Code – https://www.youtube.com/watch?v=06eQ41TuJRs | first 15 minutes (runtime not verified) | 15 min |
| A155 | Python FastAPI Tutorial: Full Course for Beginners (Corey Schafer) – https://www.youtube.com/watch?v=iukOehU5aF4 | 03:37:35–04:28:18, chapters "Sync vs Async: Converting Your App to Asynchronous" and "Routers: Organizing Routes into Modules with APIRouter" (the Routers chapter may be optional) | 51 min |

## What to look for, and where it is in this project
- **DevTools (A153)**: Sources panel, line breakpoints instead of `console.log`, step over / into / out, Scope and
  Call Stack, the Network panel (status, headers, response). In this repo: `03-Evidence/10-debugging/devtools/`.
- **VS Code (A154)**: `launch.json`, breakpoints, conditional breakpoints, Watch expressions, the Variables and Call
  Stack views. In this repo: `01-Code/.vscode/launch.json`, `03-Evidence/10-debugging/vscode/`.
- **FastAPI async and routers (A155)**: `async def` routes only help when the work inside awaits I/O; blocking work
  belongs in a thread; `APIRouter` groups routes by area. In this repo: `routers/`, `database.py`
  (`get_async_session`), `run_in_threadpool` for Argon2 and embeddings.

## My learning summary
To be written by the learner after watching (3–5 sentences per video).
