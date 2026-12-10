import React from 'react'
import styled from 'styled-components'
import { typography } from '../styles/fonts'
import { tokens } from '../styles/tokens'
import { getKeyVals } from '../utility/helpers'

const TypeHeading = styled.h2`
  font-family: ${(props) => props.font};
  text-transform: capitalize;
  padding: 40px 0 10px;
  color: ${tokens.color_gray_300};
`
const TypeSize = styled.h4`
  padding: 0;
  margin: 5px 0;
  font-weight: 400;
  font-family: ${typography.type.motiva_bold};
`

const TypeSentence = styled.div`
  font-family: ${(props) => props.font};
  font-size: ${(props) => props.size};
`

const Container = styled.div`
  display: flex;
  flex-flow: column nowrap;
`

const Row = styled.div`
  display: flex;
  align-items: center;
  padding: 10px;
  p {
    margin: 0;
  }
`

const Column = styled.div`
  flex: 1;
  h1,
  h2,
  h3,
  h4,
  p {
    font-family: ${(props) => props.fontWeight};
    font-size: ${(props) => `${props.size}px`};
    line-height: ${(props) => `${props.lineHeight}px`};
  }
  font-family: Motiva-Medium;
`
const Bar = styled.div`
  padding: 10px;
  background-color: rgba(243, 243, 243, 1);
  font-size: 26px;
  color: rgba(77, 77, 79, 1);
  font-family: Motiva-Bold;
  margin: 20px 0;
`

export const Specimen = () => {
  return (
    <React.Fragment>
      <>
        <>
          <Bar>Web</Bar>
          <Container>
            <Row>
              <Column>Style Name</Column>
              <Column>Font weight</Column>
              <Column>Size</Column>
              <Column>Line Height</Column>
            </Row>
            {webTypo.map((item, index) => {
              return (
                <Row key={index}>
                  <Column>{item.tagName}</Column>
                  <Column
                    fontWeight={item.fontWeight}
                    size={item.size}
                    lineHeight={item.lineHeight}
                  >
                    <item.tag>{item.fontWeightName}</item.tag>
                  </Column>
                  <Column>{item.size}px</Column>
                  <Column>{item.lineHeight}px</Column>
                </Row>
              )
            })}
          </Container>
        </>

        <>
          <Bar>Mobile</Bar>
          <Container>
            <Row>
              <Column>Style Name</Column>
              <Column>Font weight</Column>
              <Column>Size</Column>
              <Column>Line Height</Column>
            </Row>
            {mobileTypo.map((item, index) => {
              return (
                <Row key={index}>
                  <Column>{item.tagName}</Column>
                  <Column
                    fontWeight={item.fontWeight}
                    size={item.size}
                    lineHeight={item.lineHeight}
                  >
                    <item.tag>{item.fontWeightName}</item.tag>
                  </Column>
                  <Column>{item.size}px</Column>
                  <Column>{item.lineHeight}px</Column>
                </Row>
              )
            })}
          </Container>
        </>

        <>
          <Bar>Marketing H1s</Bar>
          <Container>
            <Row>
              <Column>Style Name</Column>
              <Column>Font weight</Column>
              <Column>Size</Column>
              <Column>Line Height</Column>
            </Row>
            {marketingTypo.map((item, index) => {
              return (
                <Row key={index}>
                  <Column>{item.tagName}</Column>
                  <Column
                    fontWeight={item.fontWeight}
                    size={item.size}
                    lineHeight={item.lineHeight}
                  >
                    <item.tag>{item.fontWeightName}</item.tag>
                  </Column>
                  <Column>{item.size}px</Column>
                  <Column>{item.lineHeight}px</Column>
                </Row>
              )
            })}
          </Container>
        </>
      </>

      {types.map((type, index) => (
        <div key={index}>
          <TypeHeading>{type.name.replace(/_/g, ' ')}</TypeHeading>
          {sizes.map((size, i) => (
            <div key={i}>
              <TypeSize>{size.fontSize}</TypeSize>
              <TypeSentence
                size={size.fontSize}
                font={type.value}
              >
                The quick brown fox jumps over the lazy dog.&nbsp;
              </TypeSentence>
            </div>
          ))}
        </div>
      ))}
    </React.Fragment>
  )
}

/**
 * Helpers so the story can still feed Column the exact strings it expects.
 * roles store full stacks (with quotes/fallbacks), Column wants the base face name like "Motiva-Bold".
 */
const getFaceNameFromStack = (stack) => {
  // stack example: '"Motiva-Bold", "Motiva", Helvetica, Arial, sans-serif'
  const first = String(stack).split(',')[0] // '"Motiva-Bold"'
  return first.replace(/"/g, '').trim() // Motiva-Bold
}

const getFaceDisplayName = (faceName) => {
  // Keep your existing display naming. Minimal and predictable.
  if (faceName === 'Motiva') return 'Motiva Sans Regular'
  if (faceName === 'Motiva-Light') return 'Motiva Sans Light'
  if (faceName === 'Motiva-Medium') return 'Motiva Sans Medium'
  if (faceName === 'Motiva-Bold') return 'Motiva Sans Bold'
  return faceName
}

const makeRow = ({ tag, tagName, role }) => {
  const fontWeight = getFaceNameFromStack(role.fontFamily)

  return {
    tag,
    tagName,
    fontWeight,
    fontWeightName: getFaceDisplayName(fontWeight),
    size: role.fontSize,
    lineHeight: role.lineHeight,
  }
}

const makeSmRow = ({ tag, tagName, role }) => {
  const sm = role.sm || {}
  const fontFamily = sm.fontFamily || role.fontFamily
  const fontWeight = getFaceNameFromStack(fontFamily)

  return {
    tag,
    tagName,
    fontWeight,
    fontWeightName: getFaceDisplayName(fontWeight),
    size: sm.fontSize ?? role.fontSize,
    lineHeight: sm.lineHeight ?? role.lineHeight,
  }
}

// Build the same three arrays, but from typography.roles (source of truth)
const webTypo = [
  makeRow({ tag: 'h1', tagName: 'H1', role: typography.roles.h1 }),
  makeRow({ tag: 'h2', tagName: 'H2', role: typography.roles.h2 }),
  makeRow({ tag: 'h3', tagName: 'H3', role: typography.roles.h3 }),
  makeRow({ tag: 'h4', tagName: 'H4', role: typography.roles.h4 }),
  makeRow({ tag: 'p', tagName: 'Body', role: typography.roles.body }),
  makeRow({ tag: 'p', tagName: 'Body Emphasis', role: typography.roles.body_emphasis }),
  makeRow({ tag: 'p', tagName: 'Mini', role: typography.roles.mini }),
  makeRow({ tag: 'p', tagName: 'Legal', role: typography.roles.legal }),
]

const mobileTypo = [
  makeSmRow({ tag: 'h1', tagName: 'H1', role: typography.roles.h1 }),
  makeSmRow({ tag: 'h2', tagName: 'H2', role: typography.roles.h2 }),
  makeSmRow({ tag: 'h3', tagName: 'H3', role: typography.roles.h3 }),
  makeSmRow({ tag: 'h4', tagName: 'H4', role: typography.roles.h4 }),
  makeSmRow({ tag: 'p', tagName: 'Body', role: typography.roles.body }),
  makeSmRow({ tag: 'p', tagName: 'Body Emphasis', role: typography.roles.body_emphasis }),
  makeSmRow({ tag: 'p', tagName: 'Body Light', role: typography.roles.body_light }),
  makeRow({ tag: 'p', tagName: 'Body 2', role: typography.roles.body_2 }),
  makeRow({ tag: 'p', tagName: 'Body 2 Emphasis', role: typography.roles.body_2_emphasis }),
  makeRow({ tag: 'p', tagName: 'Body 2 Light', role: typography.roles.body_2_light }),
  makeSmRow({ tag: 'p', tagName: 'Mini', role: typography.roles.mini }),
]

const marketingTypo = [
  makeRow({ tag: 'h1', tagName: 'Mkt H1 LG', role: typography.roles.mkt_h1_lg }),
  makeRow({ tag: 'h1', tagName: 'Mkt H1 XL', role: typography.roles.mkt_h1_xl }),
]

const sizes = [
  { fontSize: '10px' },
  { fontSize: '12px' },
  { fontSize: '14px' },
  { fontSize: '18px' },
  { fontSize: '24px' },
  { fontSize: '36px' },
]

const types = getKeyVals(typography.type)
