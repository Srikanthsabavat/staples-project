# Swipe

###Swipe component

Wrapper component to handle childrens swipe event.

## Import

Import directly from the component module to preserve tree shaking.

```js
import { Swipe } from 'staples-ui/dist/components/Swipe/Swipe'
```

## Props

| Prop | Type | Default | Category | Description |
|---|---|---|---|---|
| `children` | PropTypes.oneOfType([ PropTypes.arrayOf(PropTypes.node), PropTypes.node, ]).isRequired | - | - | Children component |
| `onSwipeBack` | PropTypes.func | - | Callbacks | Function that would be called on Swipe Back |
| `onSwipeForward` | PropTypes.func | - | Callbacks | Function that would be called on Swipe Forward |

## Example

This example is generated from the Storybook base story arguments.

```jsx
<Swipe> />
```
