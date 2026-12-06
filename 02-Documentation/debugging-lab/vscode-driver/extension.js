// Day 17: drives the real VS Code Python debugger through the public VS Code API, step by step, so that each
// state can be photographed (screencapture of the VS Code window by capture-vscode.sh). It sets a normal and a
// conditional breakpoint, starts the launch configuration from .vscode/launch.json, adds Watch expressions,
// continues and steps. It only runs when the folder holds the state directory below (lab runs only).
const vscode = require('vscode')
const fs = require('fs')
const path = require('path')

const STATE = path.join(__dirname, 'state')
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
const log = (text) => fs.appendFileSync(path.join(STATE, 'driver.log'), `${new Date().toISOString()} ${text}\n`)
async function step(name) { // tell the capture script to take a picture; wait until it has
  fs.writeFileSync(path.join(STATE, `${name}.ready`), '')
  log(`ready ${name}`)
  while (!fs.existsSync(path.join(STATE, `${name}.done`))) await sleep(200)
}
let stopped = null
const nextStop = () => new Promise((resolve) => { stopped = resolve })

async function lineOf(uri, text) {
  const doc = await vscode.workspace.openTextDocument(uri)
  for (let i = 0; i < doc.lineCount; i++) if (doc.lineAt(i).text.includes(text)) return [doc, i]
  throw new Error(`not found: ${text}`)
}
async function watch(doc, line, text) { // select the text in the editor, then "Debug: Add to Watch"
  const editor = await vscode.window.showTextDocument(doc, { preview: false })
  const start = doc.lineAt(line).text.indexOf(text)
  editor.selection = new vscode.Selection(line, start, line, start + text.length)
  await vscode.commands.executeCommand('editor.debug.action.selectionToWatch')
  await sleep(400)
}

async function run() {
  const folder = vscode.workspace.workspaceFolders[0]
  const src = (name) => vscode.Uri.joinPath(folder.uri, 'backend', 'src', 'ticket_api', name)
  vscode.debug.registerDebugAdapterTrackerFactory('*', {
    createDebugAdapterTracker: () => ({
      onDidSendMessage: (m) => {
        if (m.type === 'event' && m.event === 'stopped') { log(`stopped ${JSON.stringify(m.body)}`); stopped?.(m.body) }
      },
    }),
  })
  vscode.debug.removeBreakpoints(vscode.debug.breakpoints) // start clean
  await vscode.commands.executeCommand('workbench.debug.viewlet.action.removeAllWatchExpressions')
  const [mainDoc, routeLine] = await lineOf(src('main.py'), 'return schemas.Dashboard(**sla.summarise')
  const [slaDoc, loopLine] = await lineOf(src('sla.py'), 'counts[status] += 1')
  vscode.debug.addBreakpoints([
    new vscode.SourceBreakpoint(new vscode.Location(mainDoc.uri, new vscode.Position(routeLine, 0))),
    new vscode.SourceBreakpoint(new vscode.Location(slaDoc.uri, new vscode.Position(loopLine, 0)), true,
      'status not in counts'), // conditional: only the row that cannot be counted
  ])
  await vscode.window.showTextDocument(slaDoc, { preview: false, selection: new vscode.Range(loopLine, 0, loopLine, 0) })
  await vscode.commands.executeCommand('workbench.view.debug')
  await step('01-breakpoints-set')

  const ok = await vscode.debug.startDebugging(folder, 'Ticket API (uvicorn, debug database)')
  log(`startDebugging ${ok}`)
  for (let i = 0; i < 100; i++) { try { if ((await fetch('http://127.0.0.1:8060/health')).ok) break } catch {} await sleep(300) }
  let stop = nextStop()
  await step('02-server-running') // the capture script now sends GET /dashboard
  await stop
  await sleep(1200)
  await step('03-paused-in-route')

  stop = nextStop()
  await vscode.commands.executeCommand('workbench.action.debug.continue')
  await stop // the conditional breakpoint: first row whose status is not a key of counts
  await sleep(1000)
  await watch(slaDoc, loopLine, 'counts[status]')
  await watch(slaDoc, loopLine, 'status')
  const [, countsLine] = await lineOf(src('sla.py'), 'counts = {"total": 0')
  await watch(slaDoc, countsLine, 'STATUSES')
  await vscode.window.showTextDocument(slaDoc, { preview: false, selection: new vscode.Range(loopLine, 0, loopLine, 0) })
  await sleep(800)
  await step('04-conditional-breakpoint-watch')

  // FastAPI turns the KeyError into a 500, so no "uncaught exception" stop: continue and read the server log.
  await vscode.commands.executeCommand('workbench.action.debug.continue')
  await sleep(2500)
  await vscode.commands.executeCommand('workbench.action.terminal.focus')
  await sleep(800)
  await step('05-continued-500-traceback')

  await vscode.commands.executeCommand('workbench.action.debug.stop')
  await sleep(1500)
  await step('06-stopped')
}

exports.activate = () => {
  if (!fs.existsSync(STATE)) return
  run().then(() => log('finished')).catch((e) => log(`error ${e.stack}`))
}
