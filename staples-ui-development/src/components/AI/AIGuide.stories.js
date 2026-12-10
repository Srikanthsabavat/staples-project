import React, { useState } from 'react'

export default {
  title: 'Misc',
  tags: ['!autodocs', 'stable'],
}

const aiUsageSnippet = `This project uses staples-ui.

Before creating or modifying UI, check the main staples-ui AI manifest:

node_modules/staples-ui/AI_COMPONENT_GUIDE.md

Use that manifest as the entry point for component usage, forms, tokens, accessibility guidance, and related AI documentation.

When building components or features:
- Prefer existing staples-ui components, subcomponents, patterns, and utilities before creating new implementations.
- Follow the imports, props, form guidance, tokens, and accessibility patterns referenced by the manifest.
- Preserve existing accessibility and keyboard behavior.
- Do not invent props, components, or token names.`

const copyToClipboard = (value, onCopied) => {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(value).then(() => {
      onCopied(true)
    })

    return
  }

  const textarea = document.createElement('textarea')
  textarea.value = value
  textarea.setAttribute('readonly', '')
  textarea.style.position = 'absolute'
  textarea.style.left = '-9999px'
  document.body.appendChild(textarea)
  textarea.select()
  document.execCommand('copy')
  document.body.removeChild(textarea)
  onCopied(true)
}

const AIUsageGuideDemo = () => {
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    copyToClipboard(aiUsageSnippet, setCopied)

    window.setTimeout(() => {
      setCopied(false)
    }, 2000)
  }

  return (
    <div
      style={{ maxWidth: 960, padding: 24, fontFamily: 'Arial, sans-serif' }}
    >
      <h1>
        AI Usage Guide
      </h1>

      <p>
        Copy this instruction block into a consuming project AI instruction file so assistants know to use the staples-ui AI manifest as their starting point.
      </p>

      <p>
        Suggested locations include
        {' '}
        <code>
          .github/copilot-instructions.md
        </code>
        ,
        <code>
          {' '}
          AGENTS.md
        </code>
        ,
        {' '}
        <code>
          .cursor/rules/staples-ui.mdc
        </code>
        , or another project-level AI instruction file.
      </p>

      <h2>
        Copy this snippet
      </h2>

      <button
        type="button"
        onClick={handleCopy}
        style={{
          marginBottom: 12,
          padding: '8px 12px',
          cursor: 'pointer',
        }}
      >
        {copied ? 'Copied' : 'Copy snippet'}
      </button>

      <pre
        style={{
          padding: 16,
          background: '#f6f8fa',
          border: '1px solid #d0d7de',
          borderRadius: 6,
          overflowX: 'auto',
          whiteSpace: 'pre-wrap',
        }}
      >
        <code>
          {aiUsageSnippet}
        </code>
      </pre>
    </div>
  )
}

export const AIUsageGuide = (args) => (
  <AIUsageGuideDemo
    {...args}
  />
)
