# OptionPicker

Option pickers are a variety of radio button that display text or graphic elements in boxes rather than traditional radio button display.

  ## Required Subcomponents
   - OptionPicker.OptionsListItem (component that holds the label and can be used with tooltip component)
    - index: This will be returned from onClickHandler
   - OptionPicker.OptionsListLabel (label for the option)
    - type: These are the type strings: selected, deselected, unavailable, disabled, error, unavailable-strike, unavailable-strike-selected

  Selection uses the picker's active option. Click an option or use the arrow keys to change it. Use the existing defaultActiveOption prop for an initial selection, or setActiveOption through a ref to change it programmatically. Selected borders follow this state, including options with type="selected" or type="unavailable-strike-selected"; these type names do not pin an option as selected. Error and unavailable styling is retained.


  ## Optional Subcomponents
   - OptionPicker.OptionPickerTitle (If your option picker needs a title.)


   ## Ref
   ***setActiveOption*** : Method setActiveOption passed from ref (only wanted to change the option position without calling the onClick.)

  ## Accessibility
  Existing usage works without new props. OptionPicker automatically uses an OptionPickerTitle inside the group or immediately before it as its accessible name. Titles receive an ID when one is not supplied. Groups without a title use Options as a fallback name.

  ariaLabel and ariaLabelledBy are optional overrides for a custom name or a title elsewhere on the page. ariaDescribedBy and errorMsg are optional when an application needs additional help text or specific validation wording.

  Use errorMsg on OptionPicker for a validation error such as a missing selection. OptionsListItem also accepts errorMsg to explain why an option marked type="error" is invalid. Its default is "This option is invalid. Choose another option." Existing ariaDescribedBy help text is retained.

  An error option marks the group invalid when it is selected. An unselected error option keeps its own description without invalidating the group. Validation state clears when the error prop is cleared or a valid option is selected.

  Error descriptions and option IDs are generated per instance. Do not depend on generated IDs in application selectors.

  ## Help beside an option
  Use Tooltip with a named button for plan details. Keep the help button beside OptionsListItem in the DOM, even if it appears inside the option card visually. This gives help its own action and accessible name without changing the selected option. The protection-plan examples demonstrate this pattern.

## Import

Import directly from the component module to preserve tree shaking.

```js
import { OptionPicker } from 'staples-ui/dist/components/OptionPicker/OptionPicker'
```

## Props

| Prop | Type | Default | Category | Description |
|---|---|---|---|---|
| `ariaDescribedBy` | PropTypes.string | - | Accessibility | IDs of help text for the whole group. Existing descriptions are retained when an error is shown. |
| `ariaLabel` | PropTypes.string | - | Accessibility | Optional group-name override. Existing OptionPickerTitle content is used automatically when it is inside or immediately before the picker. Groups without a title fall back to Options. |
| `ariaLabelledBy` | PropTypes.string | - | Accessibility | Optional ID of a title elsewhere on the page. Titles inside or immediately before the picker are associated automatically. Takes precedence over ariaLabel. |
| `children` | PropTypes.oneOfType([ PropTypes.arrayOf(PropTypes.node), PropTypes.node, ]).isRequired | - | Appearance | Use the sub-components described above and see the code example for how to configure children. |
| `customCSS` | PropTypes.string | - | Markup | To customize the css properties |
| `defaultActiveOption` | PropTypes.number | - | Markup | To pass default active option index. Default is -1 |
| `errorMsg` | PropTypes.string | - | Accessibility | Shows a group validation error, describes the group, and marks it invalid. Clear this prop when validation succeeds. |
| `id` | PropTypes.string | - | Markup | The unique id for the component. |
| `onClickHandler` | PropTypes.func | - | Callbacks | Returns index of option clicked |
| `size` | PropTypes.oneOf(['md', 'lg']) | - | Appearance | There are two sizes of option picker md, lg. Default is md |
| `variant` | PropTypes.oneOf(['vertical', 'horizontal']) | - | - | - |

## Example

This example is generated from the Storybook base story arguments.

```jsx
<OptionPickerDemo
  customCSS=""
  size="md"
  defaultActiveOption={1}
 />
```
