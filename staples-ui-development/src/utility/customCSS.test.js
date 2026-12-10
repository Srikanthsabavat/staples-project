import { cleanup, render } from '@testing-library/react'
import React from 'react'
import { scopeCustomCSS, useScopedCustomCSS } from './customCSS'

const TestCustomCSS = ({ customCSS = null, label = 'item' }) => {
  const customClassName = useScopedCustomCSS('sui-test-custom-css', customCSS)

  return (
    <div className={['sui-test-custom-css', customClassName].filter(Boolean).join(' ')}>
      {label}
    </div>
  )
}

const getManagedStyleElement = () => document.getElementById('sui-custom-css')
const getCustomClassName = (container) => (
  Array.from(container.firstChild.classList).find(className => className.includes('--custom-'))
)
const countTextOccurrences = (text, pattern) => (
  text.match(new RegExp(pattern, 'g')) || []
).length

describe('customCSS utilities', () => {
  afterEach(() => {
    cleanup()
  })

  it('scopes declarations to the generated selector', () => {
    expect(scopeCustomCSS('.component--custom', 'width: 500px; height: auto;')).toBe(
      '.component--custom { width: 500px; height: auto; }'
    )
  })

  it('scopes nested pseudo selectors', () => {
    expect(scopeCustomCSS('.component--custom', 'border-radius: 8px; &:hover { opacity: 0.5; }')).toBe(
      '.component--custom { border-radius: 8px; }\n.component--custom:hover { opacity: 0.5; }'
    )
  })

  it('scopes nested selectors inside media queries', () => {
    expect(scopeCustomCSS('.component--custom', '@media (max-width: 600px) { & { width: 100%; } &:hover { opacity: 0.8; } }')).toBe(
      '@media (max-width: 600px) {\n.component--custom { width: 100%; }\n.component--custom:hover { opacity: 0.8; }\n}'
    )
  })

  it('flattens nested child selectors without swallowing later scoped rules', () => {
    const firstRule = scopeCustomCSS(
      '.component--custom-a',
      `overflow-x:hidden;
      width: 100%; height: 200px; max-width: 100%;
      img{width: width:100% ; height: 100% }`
    )
    const secondRule = scopeCustomCSS('.component--custom-b', 'position: inherit; height:100%')
    const styleText = `${firstRule}\n${secondRule}`

    expect(styleText).toContain('.component--custom-a { overflow-x:hidden;')
    expect(styleText).toContain('.component--custom-a img { width: width:100% ; height: 100% }')
    expect(styleText).toContain('.component--custom-b { position: inherit; height:100% }')
    expect(styleText).not.toContain('max-width: 100%;\n      img{')
  })

  it('does not wrap an unbalanced nested selector into the parent declaration block', () => {
    expect(scopeCustomCSS('.component--custom', 'width: 100%; img { height: 100%;')).toBe(
      '.component--custom { width: 100%; }'
    )
  })

  it('ignores unsupported values when scoping CSS', () => {
    expect(scopeCustomCSS('.component--custom', null)).toBe('')
    expect(scopeCustomCSS('.component--custom', undefined)).toBe('')
    expect(scopeCustomCSS('.component--custom', [])).toBe('')
    expect(scopeCustomCSS('.component--custom', 123)).toBe('')
    expect(scopeCustomCSS('.component--custom', true)).toBe('')
    expect(scopeCustomCSS('.component--custom', false)).toBe('')
  })

  it('normalizes object customCSS declarations', () => {
    expect(scopeCustomCSS(
      '.component--custom',
      {
        maxWidth: '88px',
        maxHeight: '88px',
        objectFit: 'contain',
        WebkitLineClamp: 2,
        msOverflowStyle: 'none',
        color: null,
        display: false,
        width: () => '100px',
      }
    )).toBe(
      '.component--custom { max-width: 88px; max-height: 88px; object-fit: contain; -webkit-line-clamp: 2; -ms-overflow-style: none; }'
    )
  })

  it('normalizes styled-components css fragment arrays', () => {
    expect(scopeCustomCSS(
      '.component--custom',
      ['width: 500px;', [' &:hover { opacity: 0.5; }']]
    )).toBe(
      '.component--custom { width: 500px; }\n.component--custom:hover { opacity: 0.5; }'
    )
  })

  it('creates and cleans up the managed stylesheet', () => {
    const { container, unmount } = render(
      <TestCustomCSS customCSS="width: 500px;" />
    )
    const styleElement = getManagedStyleElement()
    const customClassName = getCustomClassName(container)

    expect(styleElement).toBeTruthy()
    expect(styleElement).toHaveAttribute('data-sui-custom-css', 'true')
    expect(customClassName).toMatch(/^sui-test-custom-css--custom-[a-z0-9]+$/)
    expect(customClassName.length).toBeLessThan(40)
    expect(customClassName).not.toContain('width')
    expect(styleElement.textContent).toContain('width: 500px;')

    unmount()

    expect(getManagedStyleElement()).toBeNull()
  })

  it('does not create a custom class or style element for invalid customCSS values', () => {
    const invalidValues = [null, undefined, '', '   ', {}, [], 123, true, false, () => 'width: 500px;']

    invalidValues.forEach((invalidValue) => {
      const { container, unmount } = render(
        <TestCustomCSS customCSS={invalidValue} />
      )

      expect(getCustomClassName(container)).toBeUndefined()
      expect(getManagedStyleElement()).toBeNull()

      unmount()
    })
  })

  it('keeps multiple instance styles isolated until each instance unmounts', () => {
    const first = render(
      <TestCustomCSS
        customCSS="width: 500px;"
        label="first"
      />
    )
    const second = render(
      <TestCustomCSS
        customCSS="height: 250px;"
        label="second"
      />
    )

    expect(getManagedStyleElement().textContent).toContain('width: 500px;')
    expect(getManagedStyleElement().textContent).toContain('height: 250px;')

    first.unmount()

    expect(getManagedStyleElement().textContent).not.toContain('width: 500px;')
    expect(getManagedStyleElement().textContent).toContain('height: 250px;')

    second.unmount()

    expect(getManagedStyleElement()).toBeNull()
  })

  it('keeps shared styles mounted until every matching instance unmounts', () => {
    const first = render(
      <TestCustomCSS customCSS="width: 500px;" />
    )
    const second = render(
      <TestCustomCSS customCSS="width: 500px;" />
    )
    const firstClassName = getCustomClassName(first.container)
    const secondClassName = getCustomClassName(second.container)

    expect(firstClassName).toBe(secondClassName)
    expect(getManagedStyleElement().textContent).toContain('width: 500px;')
    expect(countTextOccurrences(getManagedStyleElement().textContent, 'width: 500px;')).toBe(1)

    first.unmount()

    expect(getManagedStyleElement().textContent).toContain('width: 500px;')
    expect(countTextOccurrences(getManagedStyleElement().textContent, 'width: 500px;')).toBe(1)

    second.unmount()

    expect(getManagedStyleElement()).toBeNull()
  })

  it('uses different short classes for different customCSS values', () => {
    const first = render(
      <TestCustomCSS customCSS="width: 500px;" />
    )
    const second = render(
      <TestCustomCSS customCSS="height: 250px;" />
    )

    expect(getCustomClassName(first.container)).not.toBe(getCustomClassName(second.container))
    expect(getManagedStyleElement().textContent).toContain('width: 500px;')
    expect(getManagedStyleElement().textContent).toContain('height: 250px;')
  })
})
