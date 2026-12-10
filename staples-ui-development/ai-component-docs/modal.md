# Modal

A modal is a message box that is displayed on top of your screen.

## Required Subcomponents
  - Modal.Header (heading title element inside the modal and is required to show the close button in modal)
  - Modal.Body (main content area inside the modal)


## Optional Subcomponents
  - Modal.Footer (appears below body content)


## Required Props
  - showModal (boolean) : This is mandatory prop. This will used to open or close the modal.

## Import

Import directly from the component module to preserve tree shaking.

```js
import { Modal } from 'staples-ui/dist/components/Modal/Modal'
```

## Props

| Prop | Type | Default | Category | Description |
|---|---|---|---|---|
| `ariaLabels` | PropTypes.object | - | ADA | (Array of objects) Aria label for the Modal. key/values: btnAriaLabel: "Modal, Back". |
| `children` | PropTypes.oneOfType([ PropTypes.arrayOf(PropTypes.node), PropTypes.node, ]).isRequired | - | Markup | - |
| `closeOnBackdropClick` | PropTypes.bool | - | Callbacks | Boolean that controls whether a click outside closes the modal. Default is true. |
| `customCSS` | PropTypes.string | - | Markup | To customize the css properties. |
| `focusOnModalClosed` | PropTypes.object | - | Appearance | Is a HTMLElement, return focus to the passed in HTMLElement. |
| `fullscreen` | PropTypes.bool | - | Appearance | Boolean, which when true will make the modal take up entire viewport. Default is false. |
| `hasCloseButton` | PropTypes.bool | - | Appearance | Is a Boolean, which makes close button on modal to be hidden/visible. |
| `height` | PropTypes.string | - | Appearance | set height of modal body. This prop will be applicable only for bottom modal |
| `id` | PropTypes.string | - | Markup | Unique id for modal. |
| `isOverlay` | PropTypes.bool | - | Appearance | set ovelay of modal either true or false. Default is true |
| `onClose` | PropTypes.func | - | Callbacks | Callback function when Modal closes |
| `placement` | PropTypes.oneOf(['center', 'bottom']) | - | Appearance | set position of modal either center or bottom. Default is center |
| `showBackBtn` | PropTypes.bool | - | Appearance | Is a Boolean, it removes the back button when set as false. Default is true. |
| `showModal` | PropTypes.bool.isRequired | - | Appearance | Boolean that controls modal open state eg. true. Default is false |

## Example

This example is generated from the Storybook base story arguments.

```jsx
import { Button } from 'staples-ui/dist/components/Button/Button'

<Modal
  hasCloseButton
>
    <Modal.Header>
      <StyledH2>
        Heading
      </StyledH2>
    </Modal.Header>
    <Modal.Body>
      <ModalContent />
      <StyledButtonWrapper>
        <Button variant="text">
          Cancel
        </Button>
        <Button variant="primary">
          Button
        </Button>
      </StyledButtonWrapper>
    </Modal.Body>
    <Modal.Footer>
      <div>
        Footer
      </div>
    </Modal.Footer>
  </Modal>
```
