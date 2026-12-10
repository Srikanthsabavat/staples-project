# Accordion

The Accordion is a compound component. It has 3 sub components Item, Header and Body. The accordion width is determined by its container, it will expand to the width of its parent. In the small viewport the accordion will reduce the title text size and the content margins.
customCSS prop also available for sub components.
## Required Props
***eventKey*** (string, number) : This is mandatory prop. This should be a unique key for every Item.

***activeKey*** (string, number) : activeKey depends on eventKey like, If you want to open any accordion Item (As a default) then Please pass eventKey id into activeKey.

## Optional Props
***subTitle*** (string) : This is optional prop for subtitle text.

## Subcomponents
- Item (Required)
- Header
- Body

## Base Accordion Example -
```
 <Accordion {...args}>
    <Accordion.Item eventKey="0" subTitle="Headphones, Laptops etc.">
      <Accordion.Header customCSS="padding: 0px;">Title</Accordion.Header>
      <Accordion.Body>content</Accordion.Body>
    </Accordion.Item>
  </Accordion>

```

## Group Accordion Example -
```
<Accordion {...args} activeKey="1">
{GroupAccordionExamples.map((item, index) => (
  <Accordion.Item eventKey={item.id} key={index} subTitle={item.subTitle}>
    <Accordion.Header>{item.title}</Accordion.Header>
    <Accordion.Body>{item.content}</Accordion.Body>
  </Accordion.Item>
))}
</Accordion>

```

## Import

Import directly from the component module to preserve tree shaking.

```js
import { Accordion } from 'staples-ui/dist/components/Accordion/Accordion'
```

## Props

| Prop | Type | Default | Category | Description |
|---|---|---|---|---|
| `activeKey` | PropTypes.oneOfType([PropTypes.string, PropTypes.number]) | - | Appearance | The activeKey depends on eventKey. If you want to open any accordion Item (As a default) then pass the eventKey id into activeKey. |
| `children` | PropTypes.oneOfType([ PropTypes.arrayOf(PropTypes.node), PropTypes.node, PropTypes.string, ]) | - | Appearance | Accordion sub-components: Item, Header and Body. |
| `className` | - | - | DEPRECATED | Please use customCSS. |
| `customCSS` | PropTypes.string | - | Markup | To customize the css properties. You can pass this prop for sub component (Item, Body and Header) as well |
| `dataTimeout` | - | - | DEPRECATED | Removed dataTimeout prop accordion to QA. Confirmed with domain teams, They have not used this prop in development. |
| `errorCallback` | - | - | DEPRECATED | It depends on dataTimeout, We removed dataTimeout prop |
| `errorText` | - | - | DEPRECATED | It depends on dataTimeout, We removed dataTimeout prop |
| `id` | PropTypes.string | - | Markup | The unique id for the component. |
| `loadingText` | PropTypes.oneOfType([PropTypes.node, PropTypes.string]) | - | Appearance | Optional message for the loading content that appears beneath loading spinner. Only available when children is blank; can come in as either a string or HTML. |
| `lock` | PropTypes.bool | - | State Control | Lock the accordion in either the open or closed state |
| `maxHeight` | PropTypes.oneOfType([PropTypes.string, PropTypes.number]) | - | Appearance | Pixel amount of the maximum height the container should have and will allow scrolling on overflow. Uses custom scrollbar. If none is given it will default to the height of the given content. |
| `maxWidth` | PropTypes.oneOfType([PropTypes.string, PropTypes.number]) | - | Appearance | set maxwidth prop if needed |
| `mode` | PropTypes.oneOf(['single', 'multiple', 'all']) | - | Appearance | Allow group to Expand/Open All and Collapse/Close All one at a time , or multiple. |
| `onClickCallBack` | PropTypes.func | - | Callbacks | It is used to show notification window on close button for accordion and drawer combination. Parameters sent with callback (accordionToggle, itemNumber) |
| `onClose` | PropTypes.func | - | Callbacks | Callback for when an accordion is closed. |
| `onOpen` | PropTypes.func | - | Callbacks | Callback for when an accordion is opened. Parameter is the index of the accordion item. |
| `renderWhenClosed` | PropTypes.bool | - | Appearance | For SSR / SEO. Smaller dom content or render content for SEO. |
| `showNotificationError` | - | - | State Control | It is Item sub-component prop. It is used to show notification window on close button for accordion and drawer combination. |
| `variant` | PropTypes.oneOf(['gray', 'white']) | - | Appearance | Variant will change the background. Default variant is white. |

## Example

This example is generated from the Storybook base story arguments.

```jsx
<Accordion
  onOpen={fn()}
  onClose={fn()}
 onOpen={key => console.log('Opened:', key)} onClose={key => console.log('Closed:', key)}>
    <Accordion.Item eventKey="0" subTitle="Headphones, Laptops etc.">
      <Accordion.Header>
        <div>
          Title
        </div>
      </Accordion.Header>
      <Accordion.Body>
        {textString}
      </Accordion.Body>
    </Accordion.Item>
  </Accordion>
```
