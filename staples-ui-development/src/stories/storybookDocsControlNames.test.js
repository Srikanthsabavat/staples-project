import { fixStorybookDocsControlNames } from '../../.storybook/docsControlNames'

describe('fixStorybookDocsControlNames', () => {
  it('adds the argument description to a short existing accessible name', () => {
    document.body.innerHTML = `
      <table class="docblock-argstable">
        <tbody>
          <tr>
            <td>id</td>
            <td>The unique id for the component</td>
            <td><textarea name="id" aria-label="id"></textarea></td>
          </tr>
        </tbody>
      </table>
    `

    fixStorybookDocsControlNames()

    expect(document.querySelector('textarea')).toHaveAttribute(
      'aria-label',
      'id: The unique id for the component'
    )
  })

  it('preserves meaningful accessible names and labelled controls', () => {
    document.body.innerHTML = `
      <table class="docblock-argstable">
        <tbody>
          <tr>
            <td>label</td>
            <td>Visible label text</td>
            <td><input name="label" aria-label="Set the label text" /></td>
          </tr>
          <tr>
            <td>value</td>
            <td>Current value</td>
            <td><input name="value" aria-labelledby="value-label" /></td>
          </tr>
        </tbody>
      </table>
    `

    fixStorybookDocsControlNames()

    expect(document.querySelector('[name="label"]')).toHaveAttribute('aria-label', 'Set the label text')
    expect(document.querySelector('[name="value"]')).not.toHaveAttribute('aria-label')
  })
})
