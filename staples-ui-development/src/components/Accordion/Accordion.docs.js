export const AccordionDocs = `The Accordion is a compound component. It has 3 sub components Item, Header and Body. The accordion width is determined by its container, it will expand to the width of its parent. In the small viewport the accordion will reduce the title text size and the content margins.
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
\`\`\`
 <Accordion {...args}>
    <Accordion.Item eventKey="0" subTitle="Headphones, Laptops etc.">
      <Accordion.Header customCSS="padding: 0px;">Title</Accordion.Header>
      <Accordion.Body>content</Accordion.Body>
    </Accordion.Item>
  </Accordion>

\`\`\`

## Group Accordion Example - 
\`\`\`
<Accordion {...args} activeKey="1">
{GroupAccordionExamples.map((item, index) => (
  <Accordion.Item eventKey={item.id} key={index} subTitle={item.subTitle}>
    <Accordion.Header>{item.title}</Accordion.Header>
    <Accordion.Body>{item.content}</Accordion.Body>
  </Accordion.Item>
))}
</Accordion>

\`\`\`
`
export const WithHTMLCode = `
const AccordionNode = () => (
  <div>
    <div>
      <span>Accordion Title</span>
      <Counter>(counter 1 to 5)</Counter>
      <span style={{ padding: '0 15px' }}>
        <Button size="sm">Here is a button</Button>
      </span>
    </div>
  </div>
)

  return (
    <Accordion {...args}>
    <Accordion.Item eventKey="0">
      <Accordion.Header>
        <AccordionNode />
      </Accordion.Header>
      <Accordion.Body>{textString}</Accordion.Body>
    </Accordion.Item>
  </Accordion>
  )
`
