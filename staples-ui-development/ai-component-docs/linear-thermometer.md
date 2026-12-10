# LinearThermometer

The linear thermometer is responsive to the container it is placed in and is fluid width. The Linear Thermometer is a compound component. It has 4 sub components StartLabel, MainLabel, EndLabel and LinearCapLabel.

## Required Subcomponents
 - MainLabel

## Optional Subcomponents
 - StartLabel
 - EndLabel
 - LinearCapLabel

## Base LinearThermometer Example -
```
<LinearThermometer
    amount={24}
    total={100}
    {...args}
  ><LinearThermometer.MainLabel /></LinearThermometer>

```

## LinearThermometer with Labels Example -
```
 const label = 'Linear Thermometer'
 const beginText = '0'
 const endText = '99'
 const capText = '$100'

 <LinearThermometer
    amount={24}
    total={100}
    {...args}
  >
    <LinearThermometer.StartLabel>{label}</LinearThermometer.StartLabel>
    <LinearThermometer.MainLabel>
      <LinearThermometer.LinearCapLabel>{capText}</LinearThermometer.LinearCapLabel>
    </LinearThermometer.MainLabel>
    <LinearThermometer.EndLabel>
      <div>{beginText}</div>
      <div>{endText}</div>
    </LinearThermometer.EndLabel>
  </LinearThermometer>

```

## Import

Import directly from the component module to preserve tree shaking.

```js
import { LinearThermometer } from 'staples-ui/dist/components/LinearThermometer/LinearThermometer'
```

## Props

| Prop | Type | Default | Category | Description |
|---|---|---|---|---|
| `amount` | PropTypes.number | - | Appearance | The amount of progress. For dollar, send the amount spent. For percent send a number between 0 - 100. |
| `ariaLabel` | PropTypes.string | - | ADA | What the screen reader should read to the user when label is not there. |
| `backgroundColor` | PropTypes.string | - | Appearance | Sets the color unfilled part of the component. Please put color name like color_gray_100 |
| `children` | PropTypes.oneOfType([ PropTypes.arrayOf(PropTypes.node), PropTypes.node, PropTypes.string, ]) | - | - | - |
| `className` | PropTypes.string | - | DEPRECATED | Please use customCSS. |
| `color` | PropTypes.string | - | Appearance | Sets the color of filled part the component. Please put color name like color_gray_100 |
| `customCSS` | PropTypes.string | - | Markup | To customize the css properties |
| `id` | PropTypes.string | - | Markup | The unique id for the component. |
| `size` | PropTypes.oneOf(['sm', 'lg']) | - | Appearance | The height of the line and the text size. Use sm or lg. Does not affect the width. |
| `total` | PropTypes.number | - | Appearance | The total that the amount is out of. For percent this will be 100, for dollar amount send the total dollar that is needed to complete. |

## Example

This example is generated from the Storybook base story arguments.

```jsx
<LinearThermometer amount={24} total={100}>
    <LinearThermometer.MainLabel />
  </LinearThermometer>
```
