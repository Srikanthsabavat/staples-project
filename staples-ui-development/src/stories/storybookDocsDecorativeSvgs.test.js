import { hideStorybookDocsDecorativeSvgs } from '../../.storybook/docsDecorativeSvgs'

describe('hideStorybookDocsDecorativeSvgs', () => {
  it('hides unnamed decorative SVGs in Storybook Docs Args tables', () => {
    document.body.innerHTML = `
      <table class="docblock-argstable">
        <tbody>
          <tr>
            <td><svg data-testid="decorative"></svg></td>
          </tr>
        </tbody>
      </table>
      <svg data-testid="outside-table"></svg>
    `

    hideStorybookDocsDecorativeSvgs()

    expect(document.querySelector('[data-testid="decorative"]')).toHaveAttribute('aria-hidden', 'true')
    expect(document.querySelector('[data-testid="outside-table"]')).not.toHaveAttribute('aria-hidden')
  })

  it('preserves named SVGs and SVGs inside interactive controls', () => {
    document.body.innerHTML = `
      <table class="docblock-argstable">
        <tbody>
          <tr>
            <td>
              <svg data-testid="labelled" aria-label="Status"></svg>
              <svg data-testid="titled"><title>Status</title></svg>
              <button type="button"><svg data-testid="interactive"></svg></button>
            </td>
          </tr>
        </tbody>
      </table>
    `

    hideStorybookDocsDecorativeSvgs()

    expect(document.querySelector('[data-testid="labelled"]')).not.toHaveAttribute('aria-hidden')
    expect(document.querySelector('[data-testid="titled"]')).not.toHaveAttribute('aria-hidden')
    expect(document.querySelector('[data-testid="interactive"]')).not.toHaveAttribute('aria-hidden')
  })
})
