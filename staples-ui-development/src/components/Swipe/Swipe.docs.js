import { Title, Subtitle, Description, Primary, Controls, Source, Heading } from '@storybook/addon-docs/blocks'
import React from 'react'

export const docs = `
###Swipe component

Wrapper component to handle childrens swipe event.

`

export const codeExample = `
<Swipe 
    onSwipeForward={ () => {}}
    onSwipeBack={ () => {}}
>
    // SwipeContent
</Swipe>
`

export const docPage = () => (
  <>
    <Title />
    <Subtitle />
    <Description />
    <Primary />
    <Controls />
    <Heading>
      Import example
    </Heading>
    <Source
      language="jsx"
      code={`import { Swipe } from './Swipe'

<Swipe 
    onSwipeForward={ () => {}}
    onSwipeBack={ () => {}}
>
    // SwipeContent
</Swipe>
      `}
    />
  </>
)
