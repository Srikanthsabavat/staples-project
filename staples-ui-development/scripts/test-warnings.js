const { spawn } = require('child_process')
const fs = require('fs')
const path = require('path')

const tempDir = path.resolve(process.cwd(), '.tmp')
const outputFile = path.join(tempDir, 'test-output.txt')
const outputFileDisplay = '.tmp/test-output.txt'
const warningPattern = /^\s*Warning:/gm
const ansiPattern = /\x1B\[[0-?]*[ -/]*[@-~]/g

function readOutputFile() {
  const outputBuffer = fs.readFileSync(outputFile)
  const hasNullBytes = outputBuffer.includes(0)
  const encoding = hasNullBytes ? 'utf16le' : 'utf8'

  return outputBuffer.toString(encoding).replace(/^\uFEFF/, '').replace(ansiPattern, '')
}

function countWarnings() {
  if (!fs.existsSync(outputFile)) {
    console.error(`No cached test output found at ${outputFileDisplay}.`)
    console.error('Run npm run test:warnings:update to refresh the cache.')
    process.exit(1)
  }

  const output = readOutputFile()
  const warnings = output.match(warningPattern)
  const warningCount = warnings ? warnings.length : 0

  console.log(`${warningCount} warning${warningCount === 1 ? '' : 's'} in ${outputFileDisplay}`)
}

function updateWarnings() {
  const reactScriptsBin = path.resolve(process.cwd(), 'node_modules/react-scripts/bin/react-scripts.js')
  const npmCommand = process.platform === 'win32' ? 'npm.cmd' : 'npm'

  if (!fs.existsSync(reactScriptsBin)) {
    console.error('Unable to find local react-scripts test runner.')
    console.error('Run npm install before refreshing the cached test output.')
    process.exit(1)
  }

  const args = ['run', 'test:fast', '--', '--reporters=default']
  fs.mkdirSync(tempDir, { recursive: true })
  const outputStream = fs.createWriteStream(outputFile)
  const testProcess = spawn(npmCommand, args, {
    shell: process.platform === 'win32',
  })

  testProcess.stdout.pipe(outputStream, { end: false })
  testProcess.stderr.pipe(outputStream, { end: false })

  testProcess.on('error', error => {
    outputStream.end()
    console.error(error.message)
    process.exit(1)
  })

  testProcess.on('close', code => {
    outputStream.end(() => {
      countWarnings()

      if (code !== 0) {
        console.error(`Test command exited with code ${code}. See ${outputFileDisplay} for details.`)
        process.exit(code)
      }
    })
  })
}

const command = process.argv[2] || 'count'

if (command === 'count') {
  countWarnings()
} else if (command === 'update') {
  updateWarnings()
} else {
  console.error(`Unknown test warning command: ${command}`)
  console.error('Use "count" or "update".')
  process.exit(1)
}
