import React from 'react'
import styled from 'styled-components'
import { StickyContainer } from '../components/StickyContainer/StickyContainer'
import { tokens } from '../styles/tokens'

const Container = styled.div`
  display: flex;
  flex-direction: column;
  max-width: 1400px;
`

const Text = styled.div`
  font-size: 2rem;
  font-weight: bold;
`

const colornames = ['color_navy_100', 'color_navy_200', 'color_navy_300', 'color_navy_400', 'color_navy_600']

const Square = styled.div`
  width: 100vw;
  height: 400px;
  background-color: ${(props) => tokens[props.color]};
`

export const TestStory = () => {
  return (
    <Container>
      <Text>
        Testing Sticky Container
      </Text>
      <Square
        color={colornames[0]}
      />
      <Square
        color={colornames[1]}
      />
      <Square
        color={colornames[2]}
      />
      <StickyContainer
        stickToAbove
      >
        {' '}
        Sticky Above
        {' '}
      </StickyContainer>
      <Square
        color={colornames[0]}
      />
      <Square
        color={colornames[1]}
      />
      <StickyContainer
        stickToBelow
      >
        {' '}
        Sticky Below
        {' '}
      </StickyContainer>
      <Square
        color={colornames[0]}
      />
      <Square
        color={colornames[1]}
      />
      <Square
        color={colornames[2]}
      />
    </Container>
  )
}

export default {
  component: TestStory,
  title: 'Utilities/Test',
  tags: ['!autodocs', 'internal'],
}
