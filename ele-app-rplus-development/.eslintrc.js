module.exports = {
  parser: "@babel/eslint-parser",
  parserOptions: {
    ecmaVersion: 2020,      // or "latest"
    sourceType: "module",   // enables ES Modules (import/export)
  },
  env: {
    es6: true,
    node: true,
  },
  plugins: [
    // "import",
    "node",
    "promise"
  ],
  extends: [
    "eslint:recommended",
  ],
    rules: {
  }
};
