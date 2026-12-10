export const buttonDocs = `
The button is an inline element with default margins. To customize spacing and appearance use the props below including className and width.

In using an Icon inside the button, the sizes should be as follows:

 * Button size <kbd>md</kbd> -> Icon size <kbd>24</kbd>
 * Button size <kbd>sm</kbd> -> Icon size <kbd>20</kbd>
 * Button size <kbd>xs</kbd> -> Icon size <kbd>16</kbd>

The icon will be colored the same as the button text. A default margin of 6px will be used between icon and text.`

export const buttonCode = `
  import CogIcon from 'staples-ui/dist/icons/cog'

  <Button
    variant="primary"
    onClickHandler={() => buttonClickFn()}
    size="sm"
    width="100%">
    <CogIcon size={22} />
    Button Example
  </Button>

  // with Tooltip component
    <Tooltip
      backgroundcolor="background_primary"
      behavior="solid"
      id="ButtonTooltip"
      position="top"
      openModal={false}
      triggerElement={<Button>Button Example</Button>}>
      Button with Tooltip
    </Tooltip>

  // with Popover component
    <Popover
      backgroundcolor="background_primary"
      id="ButtonPopover"
      position="top"
      openModal={false}
      showCaret
      onHoverPopover={false}
      triggerElement={<Button>Button Example</Button>}>
      Button with Popover
      </Popover>
`
