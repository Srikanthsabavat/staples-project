const { isPlainObject } = require('./utils')

function buildBaseTokenMap(section, sectionName) {
  const map = {}

  function walk(obj, pathParts = []) {
    Object.entries(obj || {}).forEach(([k, v]) => {
      const nextPath = [...pathParts, k]

      if (isPlainObject(v)) {
        walk(v, nextPath)
      } else {
        map[String(v).trim()] = nextPath.join('.')
      }
    })
  }

  walk(section.baseTokens || {}, [sectionName, 'baseTokens'])
  return map
}

module.exports = {
  buildBaseTokenMap,
}
