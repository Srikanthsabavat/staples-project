export const ToggleDocs = `Toggle is a control that is used to quickly switch between two possible states. It is a compound component and it has 2 sub components Button and Text.

## Required Subcomponents
- Toggle.Button (adds the controls and styling for Toggle)


## Optional Subcomponents
- Toggle.Text (text that can appear to the left or right of the toggle button depending on if this subcomponent is placed above or below the Toggle.Button subcomponent)

`

export const ToggleCode = `

Base Toggle Example:

  <Toggle { ...args }>
    <Toggle.Button />
  </Toggle>

-----

Toggle with Text on Right: 

  <Toggle { ...args }>
    <Toggle.Button />
    <Toggle.Text>text</Toggle.Text>
  </Toggle>

-----

  Toggle with Text on Left:

  <Toggle { ...args }>
    <Toggle.Text>text</Toggle.Text>
    <Toggle.Button />
  </Toggle>

-----

Toggle with square variant:

<Toggle
    {...args} variant="square" leftText="Personal"
    rightText="Shared">
    <Toggle.Button />
  </Toggle>

`
