# BreadBox

## data prop
  data is an array of objects like so:

    data = [
      {
        type: 'brand',
        breadItems: [
          {
            value: 'HP',
            ariaLabel: 'HP',
            id: 1,
          },
          {
            value: 'TRU Red (59)',
            ariaLabel: 'TRU Red (59)',
            id: 2,
          },
          {
            value: 'Brother',
            ariaLabel: 'Brother',
            id: 3,
          },
          {
            value: 'Dell',
            ariaLabel: 'Dell',
            id: 4,
          },
          {
            value: 'Lenova',
            ariaLabel: 'Lenova',
            id: 5,
          },
          {
            value: 'Sony',
            ariaLabel: 'Sony',
            id: 6,
          },
          {
            value: 'iBall',
            ariaLabel: 'iBall',
            id: 7,
          },
        ],
      },
      {
        type: 'environment',
        breadItems: [
          {
            value: 'Any Eco Feature',
            ariaLabel: 'Any Eco Feature',
            id: 8,
          },
          {
            value: 'TRU Orange (59)',
            ariaLabel: 'TRU Orange (59)',
            id: 9,
          },
          {
            value: 'Brother',
            ariaLabel: 'Brother',
            id: 10,
          },
          {
            value: 'Dell',
            ariaLabel: 'Dell',
            id: 11,
          },
        ],
      },
      {
        type: 'rating',
        breadItems: [
          {
            value: 'Rating 10',
            ariaLabel: 'Rating 10',
            id: 12,
          },
          {
            value: 'Rating 40',
            ariaLabel: 'Rating 40',
            id: 13,
          },
        ],
      },
    ]

## Import

Import directly from the component module to preserve tree shaking.

```js
import { BreadBox } from 'staples-ui/dist/components/BreadBox/BreadBox'
```

## Props

| Prop | Type | Default | Category | Description |
|---|---|---|---|---|
| `ariaLabel` | PropTypes.string | - | Attributes | It represent ariaLabel of breadbox |
| `clearAllHandler` | PropTypes.func | - | Callback | clearAllHandler is callback function to clear all the breadbox |
| `customCSS` | PropTypes.string | - | Markup | To customize the css properties |
| `data` | PropTypes.array.isRequired | - | Props | we need to pass data props as a object |
| `handleOptionClick` | PropTypes.func | - | Callback | (function) callback upon clicking breadbox which returns the parameters of the event(e), value, type and id from the data prop. |
| `height` | PropTypes.number | - | Appearance | Set the inline height for breadbox. Height props allow numbers only |
| `id` | PropTypes.string | - | Markup | optional id |

## Example

This example is generated from the Storybook base story arguments.

```jsx
<BreadBoxStoryDemo />
```
