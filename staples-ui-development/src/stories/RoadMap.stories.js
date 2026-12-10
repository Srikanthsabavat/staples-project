import React from 'react'
import styled from 'styled-components'
import { tokens } from '../styles/tokens'
import libraryInitiativesData from './libraryInitiativesData.json'

export default {
  title: 'Misc',
  tags: ['!autodocs', 'internal'],
  parameters: { controls: { disable: true } },
}

const { initiatives, deliveredArchive } = libraryInitiativesData

const Page = styled.article`
  max-width: 1180px;
  padding: 32px 24px 56px;
  color: ${tokens.color_black};
`

const Hero = styled.header`
  max-width: 820px;
  margin-bottom: 40px;

  h1 { margin: 0 0 12px; font-size: 32px; line-height: 1.2; }
  p { margin: 0; color: ${tokens.color_gray_700}; font-size: 17px; line-height: 1.6; }
`

const Badge = styled.span`
  display: inline-flex;
  align-items: center;
  min-height: 22px;
  padding: 2px 8px;
  border-radius: 999px;
  background: ${(props) => (props.$status === 'Completed' ? tokens.color_green_100 : tokens.color_blue_100)};
  color: ${(props) => (props.$status === 'Completed' ? tokens.color_green_800 : tokens.color_blue_800)};
  font-size: 12px;
  font-weight: 700;
  line-height: 1.2;
  white-space: nowrap;
`

const Section = styled.section`
  margin-top: 40px;
  h2 { margin: 0 0 4px; font-size: 22px; line-height: 1.3; }
`

const Archive = styled.section`
  margin-top: 56px;
  padding-top: 40px;
  border-top: 2px solid ${tokens.color_gray_300};

  h2 { margin: 0 0 4px; font-size: 24px; line-height: 1.3; }
`

const SectionDescription = styled.p`
  max-width: 760px;
  margin: 0 0 18px;
  color: ${tokens.color_gray_700};
  line-height: 1.5;
`

const CardGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 14px;
`

const Card = styled.article`
  position: relative;
  min-height: 132px;
  padding: 18px;
  border: 1px solid ${tokens.color_gray_300};
  border-radius: 8px;
  background: ${tokens.color_white};
  box-shadow: 0 1px 2px rgb(0 0 0 / 6%);
  h3 { margin: 0; padding-right: 92px; font-size: 16px; line-height: 1.35; }
  p { margin: 10px 0 0; color: ${tokens.color_gray_700}; font-size: 14px; line-height: 1.5; }
`

const CardHeading = styled.div`
  > span {
    position: absolute;
    top: 18px;
    right: 18px;
  }
`

export const LibraryInitiatives = () => (
  <Page>
    <Hero>
      <h1>
        Library Initiatives
      </h1>
      <p>
        A working collection of strategic initiatives, practical improvements, and small follow-ups that can make Staples UI more consistent, accessible, performant, and useful across Staples frontend applications.
      </p>
    </Hero>
    {initiatives.map(({ title, description, items }) => (
      <Section
        key={title}
      >
        <h2>
          {title}
        </h2>
        <SectionDescription>
          {description}
        </SectionDescription>
        <CardGrid>
          {items.map(({ title: name, description: detail, status: itemStatus }) => (
            <Card
              key={name}
            >
              <CardHeading>
                <h3>
                  {name}
                </h3>
                {itemStatus && <Badge
                  $status={itemStatus}
                >
                  {itemStatus}
                </Badge>}
              </CardHeading>
              <p>
                {detail}
              </p>
            </Card>
          ))}
        </CardGrid>
      </Section>
    ))}
    <Section>
      <h2>
        Future documentation work
      </h2>
      <SectionDescription>
        Detailed WCAG and responsive-component inventories are being held as internal drafts until they have been reviewed. The consumer-facing initiatives page will later publish a concise, validated summary and selected examples.
      </SectionDescription>
      <CardGrid>
        <Card>
          <h3>
            WCAG audit summary
          </h3>
          <p>
            Review the draft WCAG 2.0, 2.1, and 2.2 evidence, confirm component-level findings, and publish only reviewed compliance guidance.
          </p>
        </Card>
        <Card>
          <h3>
            Responsive behavior summary
          </h3>
          <p>
            Review the draft responsive inventory, verify breakpoint behavior with consuming teams, and publish a short validated overview with examples.
          </p>
        </Card>
      </CardGrid>
    </Section>
    <Archive>
      <h2>
        Delivered archive
      </h2>
      <SectionDescription>
        Highlights from the last two years. Move active work here as it is completed, and use release notes for the full change history.
      </SectionDescription>
      {deliveredArchive.map(({ title, items }) => (
        <Section
          key={title}
        >
          <h2>
            {title}
          </h2>
          <CardGrid>
            {items.map(({ title: name, description: detail, status: itemStatus }) => (
              <Card
                key={name}
              >
                <CardHeading>
                  <h3>
                    {name}
                  </h3>
                  <Badge
                    $status={itemStatus}
                  >
                    {itemStatus}
                  </Badge>
                </CardHeading>
                <p>
                  {detail}
                </p>
              </Card>
            ))}
          </CardGrid>
        </Section>
      ))}
    </Archive>
  </Page>
)

LibraryInitiatives.storyName = 'Library Initiatives'
