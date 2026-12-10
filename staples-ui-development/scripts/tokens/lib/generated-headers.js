const {
  GENERATED_HEADER_TEXT,
} = require('./constants')

function hasGeneratedHeader(content) {
  return content.includes(GENERATED_HEADER_TEXT)
}

module.exports = {
  hasGeneratedHeader,
}
