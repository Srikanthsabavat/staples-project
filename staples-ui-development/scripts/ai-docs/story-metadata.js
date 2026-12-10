const fs = require('fs')
const path = require('path')
const parser = require('@babel/parser')
const generate = require('@babel/generator').default
const { readFile } = require('./file-utils')
const { ROOT_DIR, PACKAGE_NAME } = require('./config')

function parse(content) {
  return parser.parse(content, {
    sourceType: 'module',
    plugins: ['jsx', 'classProperties', 'objectRestSpread'],
  })
}

function propertyName(property) {
  if (!property || !property.key) return null
  return property.key.name || property.key.value || null
}

function getProperty(object, name) {
  if (!object || object.type !== 'ObjectExpression') return null
  const property = object.properties.find((item) => propertyName(item) === name)
  return property ? property.value : null
}

function literalValue(node) {
  if (!node) return undefined
  if (
    node.type === 'StringLiteral' ||
    node.type === 'NumericLiteral' ||
    node.type === 'BooleanLiteral'
  ) {
    return node.value
  }
  if (node.type === 'NullLiteral') return null
  if (node.type === 'TemplateLiteral' && node.expressions.length === 0) {
    return node.quasis.map((part) => part.value.cooked).join('')
  }
  return undefined
}

function collectBindings(ast) {
  const imports = new Map()
  const variables = new Map()
  const exports = new Map()

  ast.program.body.forEach((statement) => {
    if (statement.type === 'ImportDeclaration') {
      statement.specifiers.forEach((specifier) => {
        imports.set(specifier.local.name, {
          imported: specifier.imported ? specifier.imported.name : 'default',
          source: statement.source.value,
        })
      })
    }

    const declaration =
      statement.type === 'ExportNamedDeclaration'
        ? statement.declaration
        : statement

    if (declaration && declaration.type === 'VariableDeclaration') {
      declaration.declarations.forEach((item) => {
        if (item.id.type === 'Identifier') {
          variables.set(item.id.name, item.init)
          if (statement.type === 'ExportNamedDeclaration')
            exports.set(item.id.name, item.init)
        }
      })
    }
  })

  return { imports, variables, exports }
}

function resolveModule(fromFile, request) {
  if (!request.startsWith('.')) return null
  const base = path.resolve(path.dirname(fromFile), request)
  return (
    [base, `${base}.js`, `${base}.jsx`, path.join(base, 'index.js')].find(
      (candidate) => fs.existsSync(candidate)
    ) || null
  )
}

function resolveText(node, bindings, storyFile, seen = new Set()) {
  const direct = literalValue(node)
  if (direct !== undefined) return String(direct).trim()
  if (!node || node.type !== 'Identifier' || seen.has(node.name)) return ''
  seen.add(node.name)

  if (bindings.variables.has(node.name)) {
    return resolveText(
      bindings.variables.get(node.name),
      bindings,
      storyFile,
      seen
    )
  }

  const imported = bindings.imports.get(node.name)
  if (!imported) return ''
  const moduleFile = resolveModule(storyFile, imported.source)
  if (!moduleFile) return ''
  const moduleAst = parse(readFile(moduleFile))
  const moduleBindings = collectBindings(moduleAst)
  return resolveText(
    moduleBindings.exports.get(imported.imported),
    moduleBindings,
    moduleFile,
    seen
  )
}

function renderNode(node, maxLength = 180) {
  if (!node) return ''
  const value = generate(node, {
    compact: true,
    jsescOption: { quotes: 'single' },
  }).code
  return value.length <= maxLength ? value : ''
}

function extractProps(argTypes, bindings, storyFile) {
  if (!argTypes || argTypes.type !== 'ObjectExpression') return []

  return argTypes.properties
    .map((property) => {
      const config = property.value
      const table = getProperty(config, 'table')
      const defaultValue = getProperty(table, 'defaultValue')
      return {
        name: propertyName(property),
        description: resolveText(
          getProperty(config, 'description'),
          bindings,
          storyFile
        ),
        category: resolveText(
          getProperty(table, 'category'),
          bindings,
          storyFile
        ),
        defaultValue: resolveText(
          getProperty(defaultValue, 'summary'),
          bindings,
          storyFile
        ),
      }
    })
    .filter((prop) => prop.name)
}

function objectValues(node) {
  if (!node || node.type !== 'ObjectExpression') return new Map()
  return new Map(
    node.properties
      .filter((property) => property.type === 'ObjectProperty')
      .map((property) => [propertyName(property), property.value])
  )
}

function findBaseArgs(ast, bindings, meta) {
  const args = objectValues(getProperty(meta, 'args'))
  const base = bindings.exports.get('Base')
  if (base && base.type === 'ObjectExpression') {
    objectValues(getProperty(base, 'args')).forEach((value, name) =>
      args.set(name, value)
    )
  }

  ast.program.body.forEach((statement) => {
    if (
      statement.type !== 'ExpressionStatement' ||
      statement.expression.type !== 'AssignmentExpression'
    )
      return
    const left = statement.expression.left
    if (
      left.type === 'MemberExpression' &&
      left.object.name === 'Base' &&
      left.property.name === 'args'
    ) {
      objectValues(statement.expression.right).forEach((value, name) =>
        args.set(name, value)
      )
    }
  })
  return args
}

function findReturnedJsx(node) {
  if (!node) return null
  if (node.type === 'JSXElement' || node.type === 'JSXFragment') return node
  if (
    node.type === 'ArrowFunctionExpression' ||
    node.type === 'FunctionExpression'
  ) {
    if (node.body.type !== 'BlockStatement') return findReturnedJsx(node.body)
    const returned = node.body.body.find(
      (statement) => statement.type === 'ReturnStatement'
    )
    return returned ? findReturnedJsx(returned.argument) : null
  }
  return null
}

function findBaseTemplate(bindings) {
  const base = bindings.exports.get('Base')
  if (!base) return null
  if (base.type === 'ObjectExpression')
    return findReturnedJsx(getProperty(base, 'render'))
  if (
    base.type === 'CallExpression' &&
    base.callee.type === 'MemberExpression'
  ) {
    const template = base.callee.object
    if (template.type === 'Identifier')
      return findReturnedJsx(bindings.variables.get(template.name))
  }
  return findReturnedJsx(base)
}

function renderExample(componentName, args, template) {
  const attributes = []
  let children = null
  args.forEach((node, name) => {
    if (name === 'children') {
      const value = literalValue(node)
      if (typeof value === 'string') children = value
      return
    }
    const value = literalValue(node)
    if (value === false || value === null || (value === undefined && !node))
      return
    if (value === true) {
      attributes.push(name)
      return
    }
    if (typeof value === 'string') {
      attributes.push(`${name}=${JSON.stringify(value)}`)
      return
    }
    const rendered = renderNode(node)
    if (rendered) attributes.push(`${name}={${rendered}}`)
  })

  if (template) {
    const renderedTemplate = generate(template, { retainLines: false }).code
    const spread = attributes.length ? attributes.slice(0, 10).join('\n  ') : ''
    return renderedTemplate
      .replace(/\s*\{\.\.\.args\}/, spread ? `\n  ${spread}\n` : '')
      .replace(/\s+>/g, '\n>')
  }

  const open = attributes.length
    ? `<${componentName}\n  ${attributes.slice(0, 10).join('\n  ')}\n>`
    : `<${componentName}>`
  return children ? `${open}${children}</${componentName}>` : `${open} />`
}

function extractStoryMetadata(storyFile) {
  const ast = parse(readFile(storyFile))
  const bindings = collectBindings(ast)
  const exportDefault = ast.program.body.find(
    (item) => item.type === 'ExportDefaultDeclaration'
  )
  if (!exportDefault || exportDefault.declaration.type !== 'ObjectExpression')
    return null
  const meta = exportDefault.declaration
  const componentNode = getProperty(meta, 'component')
  if (!componentNode || componentNode.type !== 'Identifier') return null
  const componentName = componentNode.name
  const componentImport = bindings.imports.get(componentName)
  if (!componentImport) return null
  const sourceFile = resolveModule(storyFile, componentImport.source)
  if (!sourceFile || sourceFile.includes('.stories.')) return null

  const parameters = getProperty(meta, 'parameters')
  const docs = getProperty(parameters, 'docs')
  const description = getProperty(docs, 'description')

  const example = renderExample(
    componentName,
    findBaseArgs(ast, bindings, meta),
    findBaseTemplate(bindings)
  )
  const iconImports = [...bindings.imports.entries()]
    .filter(([name, imported]) => imported.source.includes('/icons/') && new RegExp(`\\b${name}\\b`).test(example))
    .map(([name, imported]) => {
      const iconPath = imported.source.slice(imported.source.indexOf('/icons/'))
      return `import ${imported.imported === 'default' ? name : `{ ${imported.imported}${name === imported.imported ? '' : ` as ${name}`} }`} from 'staples-ui/dist${iconPath}'`
    })
  const componentImports = [...bindings.imports.entries()]
    .filter(([name]) => name !== componentName && new RegExp(`<${name}(?:\\s|[/>])`).test(example))
    .flatMap(([name, imported]) => {
      const file = resolveModule(storyFile, imported.source)
      if (!file || !file.startsWith(path.join(ROOT_DIR, 'src', 'components') + path.sep)) return []
      const modulePath = path.relative(path.join(ROOT_DIR, 'src'), file).replace(/\\/g, '/').replace(/\.(js|jsx)$/, '')
      const specifier = imported.imported === 'default' ? name : `{ ${imported.imported}${name === imported.imported ? '' : ` as ${name}`} }`
      return [`import ${specifier} from '${PACKAGE_NAME}/dist/${modulePath}'`]
    })
  const exampleImports = [...componentImports, ...iconImports]

  return {
    componentName,
    importedName: componentImport.imported,
    sourceFile,
    description: resolveText(
      getProperty(description, 'component'),
      bindings,
      storyFile
    ),
    storyProps: extractProps(
      getProperty(meta, 'argTypes'),
      bindings,
      storyFile
    ),
    example: [...exampleImports, ...(exampleImports.length ? [''] : []), example].join('\n'),
  }
}

module.exports = {
  extractStoryMetadata,
  getProperty,
  literalValue,
}
