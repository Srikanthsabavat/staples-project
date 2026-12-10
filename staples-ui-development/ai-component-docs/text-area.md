# TextArea

The TextArea component helps to filter the results.

## Import

Import directly from the component module to preserve tree shaking.

```js
import { TextArea } from 'staples-ui/dist/components/TextArea/TextArea'
```

## Props

| Prop | Type | Default | Category | Description |
|---|---|---|---|---|
| `ariaLabel` | PropTypes.string | - | ADA | Aria label for field. Default is empty string. |
| `clearClickHandler` | PropTypes.func | - | Callbacks | callback function on click of clear button of TextArea. |
| `customCSS` | PropTypes.string | - | Markup | To customize the css properties |
| `disabled` | PropTypes.bool | - | Appearance | Disable the Text Area so the no input can be given. |
| `errorMsg` | PropTypes.string | - | Appearance | Error message of the Text Area. |
| `height` | PropTypes.number | - | Appearance | Height of the Text Area. |
| `id` | PropTypes.string | - | Markup | Id of the Text Area wrapper. |
| `isRequired` | PropTypes.bool | - | Appearance | Boolean for making the field mandatory. |
| `label` | PropTypes.string | - | Appearance | Label of the Text Area. |
| `labelBGColor` | PropTypes.string | - | Appearance | Change label background for Label |
| `maxLength` | PropTypes.number | - | State Control | Max number of characters that can be given in the Text Area. |
| `name` | PropTypes.string | - | Markup | Name of the Text Area. We use it as id of Text Area. |
| `onBlur` | PropTypes.func | - | Callbacks | Callback fires onBlur. Parameters sent with callback (this, event, value). |
| `onChange` | PropTypes.func | - | Callbacks | Callback fires onChange. Parameters sent with callback (this, event, value). |
| `placeholder` | PropTypes.string | - | Appearance | Place Holder for the Text Area. |
| `value` | PropTypes.string | - | Markup | Default value set into textarea. |

## Example

This example is generated from the Storybook base story arguments.

```jsx
<StoryContainer>
      <TextArea
  name="Notes"
  placeholder="Hint text"
  height={68}
  maxLength={100}
  label="Notes"
 />
    </StoryContainer>
```
