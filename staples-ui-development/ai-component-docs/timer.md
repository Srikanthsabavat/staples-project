# Timer

Timer renders an animated circular countdown. Set start to true to begin the animation, and use duration to control how long it runs. Timer does not render a text label, so place it in an accessible wrapper when the progress meaning needs to be announced.

## Import

Import directly from the component module to preserve tree shaking.

```js
import { Timer } from 'staples-ui/dist/components/Timer/Timer'
```

## Props

| Prop | Type | Default | Category | Description |
|---|---|---|---|---|
| `customCSS` | PropTypes.string | - | Markup | Additional CSS applied to the SVG timer. |
| `duration` | PropTypes.number | - | Behavior | Countdown duration in milliseconds. |
| `endCallback` | PropTypes.func | - | Behavior | Callback invoked when the elapsed time reaches duration. |
| `id` | PropTypes.string | - | Markup | The unique id for the component. |
| `size` | PropTypes.number | - | Appearance | Diameter of the timer in pixels. |
| `start` | PropTypes.bool | - | Behavior | Starts the countdown when true. The timer is paused when false. |
| `stroke` | PropTypes.number | - | Appearance | Width of the progress ring in pixels. |

## Example

This example is generated from the Storybook base story arguments.

```jsx
<div aria-label="Countdown timer" role="img">
    <Timer
  customCSS=""
  duration={5000}
  id=""
  size={100}
  start
  stroke={5}
 />
  </div>
```
