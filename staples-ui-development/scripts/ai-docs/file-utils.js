const fs = require('fs')
const path = require('path')
const {
  ROOT_DIR,
  IGNORE_DIRS,
  VALID_COMPONENT_EXTENSIONS,
} = require('./config')

function walk(dir, files = []) {
  if (!fs.existsSync(dir)) {
    return files
  }

  fs.readdirSync(dir).forEach((item) => {
    const fullPath = path.join(dir, item)
    const stat = fs.statSync(fullPath)

    if (stat.isDirectory()) {
      if (!IGNORE_DIRS.has(item)) {
        walk(fullPath, files)
      }

      return
    }

    if (VALID_COMPONENT_EXTENSIONS.has(path.extname(item))) {
      files.push(fullPath)
    }
  })

  return files
}

function readFile(filePath) {
  return fs.readFileSync(filePath, 'utf8')
}

function writeFile(filePath, content) {
  fs.writeFileSync(filePath, normalizeOutput(content), 'utf8')
}

function normalizeOutput(content) {
  return `${content.trim()}\n`.replace(/\r\n/g, '\n')
}

function getRelative(filePath) {
  return path.relative(ROOT_DIR, filePath).replace(/\\/g, '/')
}

function cleanValue(value) {
  return String(value || '')
    .replace(/\|/g, '\\|')
    .replace(/\n/g, ' ')
    .trim()
}

function toFileName(value) {
  return value
    .replace(/([a-z])([A-Z])/g, '$1-$2')
    .replace(/[^A-Za-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .toLowerCase()
}

module.exports = {
  walk,
  readFile,
  writeFile,
  normalizeOutput,
  getRelative,
  cleanValue,
  toFileName,
}
