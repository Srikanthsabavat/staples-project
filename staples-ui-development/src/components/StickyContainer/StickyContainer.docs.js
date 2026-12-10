export const stickyDocs = `
The Sticky Container is a full width, short content area that will sit statically on the page until the user scrolls past it. At that
point the container will stick to the top and/or bottom of the page. This container should have full width content, and should have a small vertical size.
It should begin as static content within page content, the position of the static content will determine the scroll point of the component.

NOTE: In Storybook docs mode the simulation may not be pixel perfect. The sticky container should hide its static content area when in the flow of the page. Please see the canvas view of the example.`

export const stickyCode = `<StickyContainer
  stickToAbove
  topMargin={50}>
    <Container> For content that should follow the max-width of the page, wrap it in a Container comoponent. </Container>
    For 100% width content, do not use the Container.
</StickyContainer>`
