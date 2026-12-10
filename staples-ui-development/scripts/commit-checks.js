const { spawn, spawnSync } = require('child_process')
const fs = require('fs')
const path = require('path')

const root = path.resolve(__dirname, '..')
const logPath = path.join(root, '.tmp', 'commit-checks.log')
const mode = process.argv[2] || 'check'
const files = process.argv.slice(3)
const relatedTestFileLimit = 80
const commands = {
  check: ['lint-staged/bin/lint-staged.js', '--concurrent', 'false', '--quiet'],
  eslint: ['eslint/bin/eslint.js', '--fix', ...files],
  stylelint: ['stylelint/bin/stylelint.mjs', '--fix', ...files],
  'test-staged': [],
}

if (!commands[mode]) throw new Error(`Unknown commit check: ${mode}`)
fs.mkdirSync(path.dirname(logPath), { recursive: true })
if (mode === 'check') fs.writeFileSync(logPath, '')

const started = Date.now()
const write = (message) => {
  fs.appendFileSync(logPath, message)
  process.stdout.write(message)
}
const getStagedSourceFiles = () => {
  const result = spawnSync('git', ['diff', '--cached', '--name-only', '--diff-filter=ACMR'], {
    cwd: root,
    encoding: 'utf8',
  })
  if (result.status !== 0) {
    throw new Error(`Could not read staged files: ${result.stderr || 'git diff failed'}`)
  }
  return result.stdout.split(/\r?\n/).filter((file) => /^(src\/.*\.(?:js|jsx|scss))$/.test(file))
}

const createStagedTestCommand = () => {
  const stagedFiles = getStagedSourceFiles()
  const base = [
    'react-scripts/bin/react-scripts.js', 'test', '--watchAll=false',
    '--runInBand', '--coverage=false', '--bail', '--passWithNoTests',
  ]
  if (stagedFiles.length === 0) return { command: null, stagedFiles }
  if (stagedFiles.length > relatedTestFileLimit) return { command: base, stagedFiles, fullSuite: true }
  return { command: [...base, '--findRelatedTests', ...stagedFiles], stagedFiles, fullSuite: false }
}

let command = commands[mode]
let stagedTestDetails
if (mode === 'test-staged') {
  stagedTestDetails = createStagedTestCommand()
  command = stagedTestDetails.command
}
write(`\n[${mode}] Started ${new Date().toISOString()} (${files.length} files)\n`)
if (mode === 'check') write(`Live output: ${logPath}\n`)
else if (mode === 'test-staged') {
  if (stagedTestDetails.stagedFiles.length === 0) write('[test-staged] No staged source files require tests.\n')
  else if (stagedTestDetails.fullSuite) write(`[test-staged] Running the full suite once for ${stagedTestDetails.stagedFiles.length} staged source files; this avoids duplicate related-test runs.\n`)
  else write(`[test-staged] Running tests related to ${stagedTestDetails.stagedFiles.length} staged source files once.\n`)
} else write(`[${mode}] Checking ${files.length} staged file${files.length === 1 ? '' : 's'}\n`)

if (mode === 'check' && process.platform === 'win32'
  && !['true', '1'].includes(process.env.CI)
  && process.env.COMMIT_CHECKS_VIEWER !== '0') {
  try {
    // Start-Process creates the interactive window; this short-lived launcher
    // reports startup errors instead of silently discarding PowerShell output.
    const readyPath = `${logPath}.viewer-${process.pid}.json`
    if (fs.existsSync(readyPath)) fs.unlinkSync(readyPath)
    const viewer = spawn('powershell.exe', [
      '-NoProfile', '-NonInteractive', '-File', path.join(__dirname, 'open-commit-checks.ps1'),
      '-LogPath', logPath, '-ReadyPath', readyPath,
    ], {
      cwd: root,
      windowsHide: true,
      stdio: ['ignore', 'pipe', 'pipe'],
    })
    viewer.stdout.on('data', (chunk) => write(chunk.toString()))
    viewer.stderr.on('data', (chunk) => write(`[viewer] ${chunk.toString()}`))
    viewer.on('error', (error) => {
      write(`Could not open progress window: ${error.message}. Follow ${logPath} manually.\n`)
    })
    viewer.on('close', (code) => {
      if (code !== 0) write(`Progress viewer launch failed (code ${code}). Follow ${logPath} manually.\n`)
    })
  } catch (error) {
    write(`Could not open progress window: ${error.message}. Follow ${logPath} manually.\n`)
  }
} else if (mode === 'check') {
  write(`Progress viewer skipped: platform=${process.platform}, CI=${process.env.CI || 'unset'}, COMMIT_CHECKS_VIEWER=${process.env.COMMIT_CHECKS_VIEWER || 'unset'}\n`)
}

if (mode === 'test-staged' && command === null) {
  write('[test-staged] Passed after 0s\n')
  process.exit(0)
}

const child = spawn(process.execPath, [path.join(root, 'node_modules', command[0]), ...command.slice(1)], {
  cwd: root,
  env: { ...process.env, CI: 'true', FORCE_COLOR: '0' },
  stdio: ['ignore', 'pipe', 'pipe'],
})
const onOutput = (chunk) => {
  // Nested tasks already write their live output to this file. lint-staged may
  // replay it on failure, which is useful in the Git client's output too.
  write(chunk.toString())
}
child.stdout.on('data', onOutput)
child.stderr.on('data', onOutput)
const timer = setInterval(() => {
  write(`[${mode}] Still running (${Math.round((Date.now() - started) / 1000)}s)\n`)
}, 15000)
child.on('error', (error) => {
  write(`[${mode}] Failed to start: ${error.message}\n`)
})
child.on('close', (code, signal) => {
  clearInterval(timer)
  if (mode === 'check' && code === 0) {
    write(`[check] Lint passed after ${Math.round((Date.now() - started) / 1000)}s. Running Jest once.\n`)
    const testRunner = spawn(process.execPath, [__filename, 'test-staged'], {
      cwd: root,
      env: { ...process.env, COMMIT_CHECKS_VIEWER: '0' },
      stdio: 'inherit',
    })
    testRunner.on('close', (testCode, testSignal) => {
      if (testCode !== 0) write('[check] Tests failed. Fix the failure above, then run git commit again.\n')
      write(`[check] ${testCode === 0 ? 'Passed' : 'Failed'} after ${Math.round((Date.now() - started) / 1000)}s${testSignal ? ` (${testSignal})` : ''}\n`)
      process.exitCode = testCode === 0 ? 0 : 1
    })
    return
  }
  if (mode === 'check' && code !== 0) {
    write(`[check] Failed after ${Math.round((Date.now() - started) / 1000)}s${signal ? ` (${signal})` : ''}\n`)
    write('[check] Lint failed. Fix the failure above, then run git commit again.\n')
    process.exitCode = 1
    return
  }
  write(`[${mode}] ${code === 0 ? 'Passed' : 'Failed'} after ${Math.round((Date.now() - started) / 1000)}s${signal ? ` (${signal})` : ''}\n`)
  process.exitCode = code === 0 ? 0 : 1
})
for (const signal of ['SIGINT', 'SIGTERM']) {
  process.on(signal, () => child.kill(signal))
}
