export const ModalDocs = `
A modal is a message box that is displayed on top of your screen.

## Required Subcomponents
  - Modal.Header (heading title element inside the modal and is required to show the close button in modal)
  - Modal.Body (main content area inside the modal)


## Optional Subcomponents
  - Modal.Footer (appears below body content)


## Required Props
  - showModal (boolean) : This is mandatory prop. This will used to open or close the modal.

  
`
export const WithHTMLCode = `
const ModalContent = () => (
 <React.Fragment>
    <StyledText>
      Lorem Ipsum is simply dummy text of the printing and typesetting industry.
      Lorem Ipsum has been the industry's standard dummy text ever since the
      1500s, when an unknown printer took a galley of type and scrambled it to
      make a type.
    </StyledText>
    <StyledButtonWrapper>
      <Button variant="text">Cancel</Button>
      <Button variant="primary">Button</Button>
    </StyledButtonWrapper>
  </React.Fragment>
)
  
const ModalStory = (args) => (
  <Modal {...args}>
    <Modal.Header>
      <StyledH2>Heading</StyledH2>
    </Modal.Header>
    <Modal.Body>
      <ModalContent />
    </Modal.Body>
    <Modal.Footer>
      <div>Footer</div>
    </Modal.Footer>    
  </Modal>
)
`
