import React, { useEffect } from 'react'
import styled from 'styled-components'
import { Table } from '../components/Table/Table'
import { Page } from '../doc-components'
import { tokens as designTokens } from '../styles/tokens'
import { baseTokens, titleTokens, bodyCopyTokens, priceLinkTokens } from '../styles/tokens/typography'
import { Text, Heading, Section, SectionHeader, Card, CustomTable, Row, Header, Preview, Title, TokenBadge, SubHeading, Cell } from '../styles/tokens.styles'

const baseTypographyTokens = { ...baseTokens.fontFamilies, ...baseTokens.fontSize, ...baseTokens.fontWeight, ...baseTokens.letterSpacing, ...baseTokens.lineHeight }

const GuidanceSection = styled.section`
  background: ${designTokens.background_subtle};
  border: 1px solid ${designTokens.color_border_primary};
  border-radius: 4px;
  color: ${designTokens.color_text_primary};
  font-family: Motiva, Helvetica, Arial, sans-serif;
  margin-bottom: 16px;
  padding: 12px;

  h2 {
    font-size: 18px;
    margin: 0;
  }

  p {
    line-height: 1.5;
    margin: 12px 0 0;
  }
`

const GuidanceGrid = styled.div`
  display: grid;
  gap: 12px;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  margin-top: 12px;
`

const GuidancePanel = styled.div`
  background: ${designTokens.background_primary};
  border: 1px solid ${designTokens.color_border_primary};
  border-radius: 4px;
  padding: 12px;

  h3 {
    font-size: 15px;
    margin: 0 0 8px;
  }
`

const Code = styled.pre`
  background: ${designTokens.color_gray_100};
  border: 1px solid ${designTokens.color_border_primary};
  border-radius: 4px;
  font-family: Consolas, Monaco, 'Courier New', monospace;
  font-size: 13px;
  line-height: 1.5;
  margin: 8px 0 0;
  overflow-x: auto;
  padding: 12px;
  white-space: pre-wrap;
`

const getComputedValue = (cssVar) => {
  const rootStyles = getComputedStyle(document.documentElement)
  const match = cssVar.match(/var\((--[^)]+)\)/)

  if (!match) return cssVar

  const varName = match[1]
  return rootStyles.getPropertyValue(varName).trim()
}

const preview = {
  title_bold_01: 'Title 01',
  title_bold_02: 'Title 02',
  title_bold_03: 'Title 03',
  title_bold_04: 'Title 04',
  title_bold_05: 'Title 05',
  title_bold_06: 'Title 06',
  title_bold_07: 'Title 07',
  title_bold_08: 'Title 08',
  title_bold_09: 'Title 09',
  title_bold_10: 'Title 10',
  title_medium_01: 'Title 01',
  title_medium_02: 'Title 02',
  title_medium_03: 'Title 03',
  title_medium_04: 'Title 04',
  title_medium_05: 'Title 05',
  title_medium_06: 'Title 06',
  title_medium_07: 'Title 07',
  title_medium_08: 'Title 08',
  title_medium_09: 'Title 09',
  title_medium_10: 'Title 10',
  body_01: (
    <>
      This body text style is designed for comfortable reading in longer paragraphs. With a slightly increased line height compared to our
      {' '}
      <b>
        <i>
          'body-Compact-01'
        </i>
      </b>
      {' '}
      style, it improves readability for blocks of text exceeding four lines. It\'s also ideal for extended body copy within components like accordions and structured lists.
    </>
  ),
  body_01_light: (
    <>
      This body text style is designed for comfortable reading in longer paragraphs. With a slightly increased line height compared to our
      {' '}
      <b>
        <i>
          'body-Compact-01'
        </i>
      </b>
      {' '}
      style, it improves readability for blocks of text exceeding four lines. It\'s also ideal for extended body copy within components like accordions and structured lists.
    </>
  ),
  body_compact_01: 'Designed for short paragraphs (up to four lines in length), and is frequently used within components.',
  body_compact_light_01: 'Designed for short paragraphs (up to four lines in length), and is frequently used within components.',
  body_02: (
    <>
      Designed for readability in longer paragraphs (four lines or more), this style features a slightly increased line height compared to
      {' '}
      <b>
        <i>
          'Body-Compact-02'
        </i>
      </b>
      . It's commonly used in expressive layouts.
    </>
  ),
  body_light_02: (
    <>
      Designed for readability in longer paragraphs (four lines or more), this style features a slightly increased line height compared to
      {' '}
      <b>
        <i>
          'Body-Compact-02'
        </i>
      </b>
      . It's commonly used in expressive layouts.
    </>
  ),
  body_compact_02: 'Designed for short paragraphs, up to four lines in length. Use in expressive components.',
  body_compact_light_02: 'Designed for short paragraphs, up to four lines in length. Use in expressive components.',
  detail_02: 'Design for small print information such as terms and conditions, or when space is limited and secondary text is needed.',
  price_tag_01: 'Price 01',
  price_tag_02: 'Price 01',
  sale_price_tag_01: 'Price 02',
  sale_price_tag_02: 'Price 02',
  link_01: 'Line 01',
  link_02: 'Line 02',
}

const BaseTokenTable = ({ heading, token }) => {
  useEffect(() => {
    document
      .getElementById(Object.keys(token)[0])
      .closest('table')
      .querySelectorAll('th')
      .forEach((cell) => {
        cell.style.backgroundColor = '#F3F3F3'
      })
  }, [token])

  const rowsData = (token) => {
    const data = []
    Object.keys(token).forEach((key) => {
      data.push([<TokenBadge
        id={key}
      >
        {key}
      </TokenBadge>, <Text>
        {getComputedValue(token[key])}
      </Text>])
    })
    return data
  }

  return (
    <>
      <SubHeading
        style={{ paddingTop: '10px', paddingBottom: '5px' }}
      >
        {heading}
      </SubHeading>
      <Table
        data={{
          headings: [
            {
              title: <Text>
                Tokens
              </Text>,
            },
            {
              title: <Text>
                Value
              </Text>,
            },
          ],
          rows: rowsData(token),
        }}
        height=""
      />
    </>
  )
}

const TypographyCard = ({ title, token }) => (
  <Card>
    <CustomTable>
      <Header>
        <Cell>
          Property
        </Cell>
        <Cell>
          Base Token
        </Cell>
        <Cell>
          Value
        </Cell>
      </Header>
      {Object.entries(token).map(([key, value]) => {
        const matchedToken = Object.keys(baseTypographyTokens).find((tokensKey) => getComputedValue(baseTypographyTokens[tokensKey]) === getComputedValue(value))
        return (
          <Row
            key={key}
          >
            <Cell>
              {key}
            </Cell>
            <Cell>
              {matchedToken ? <TokenBadge>
                {matchedToken}
              </TokenBadge> : ''}
            </Cell>

            <Cell>
              {getComputedValue(value)}
            </Cell>
          </Row>
        )
      })}
    </CustomTable>

    <Preview>
      <Title
        {...token}
      >
        {title}
      </Title>
    </Preview>
  </Card>
)

const DesignTokenSection = ({ token }) =>
  Object.entries(token).map(([key, item]) => (
    <Section
      key={key}
    >
      <SectionHeader>
        <TokenBadge>
          {key}
        </TokenBadge>
      </SectionHeader>
      <TypographyCard
        title={preview[key]}
        token={item}
      />
    </Section>
  ))

const typographyTokenDocs = `
### Contextual Tokens

Typography contextual tokens represent predefined text styles based on usage and hierarchy. Use these tokens instead of manually defining typography styles from base font-size, line-height, weight, and spacing tokens. Base typography tokens are available for cases where a single property is needed and no contextual style matches the design intent.

Typography JavaScript and SCSS values currently resolve to raw token values for runtime compatibility with Edge IE mode. CSS custom properties such as \`var(--sui-font-size-03)\` are not the supported integration path yet because IE does not support \`var()\`. Once IE mode support is removed, Staples UI will support CSS custom properties as the primary token output instead of raw resolved values.

Typography style tokens such as \`tokens.title_bold_05\` are JavaScript objects. Spread or return the object when applying the whole style.

### javascript and styled-components
~~~js
import { tokens } from 'staples-ui/dist/styles/tokens';

const Title = styled.div\`
  \${() => tokens.title_bold_05}
  color: \${tokens.color_text_primary};
\`;

const Example = () => (
  <Title>
    Title Text
  </Title>
);
~~~

Always prefer contextual tokens when they match the intended use case.

Object-style typography tokens can also be spread into plain style objects:

~~~js
const titleStyles = {
  ...tokens.title_bold_05,
  color: tokens.color_text_primary,
};
~~~

### Using Base Tokens

If you need to use a single typography property (for example, only font-size), you can use base tokens.

~~~js
import { tokens } from 'staples-ui/dist/styles/tokens';

const Body = styled.div\`
  font-size: \${tokens.font_size_01};
\`;

const Example = () => (
  <Body>
    This text is using font_size_01 base token
  </Body>
);
~~~

### SCSS

SCSS typography style variables are Sass maps. Iterate over the map to emit each declaration.

~~~scss
@import 'staples-ui/dist/styles/tokens/tokens';

.title {
  @each $property, $value in $title_bold_05 {
    #{$property}: $value;
  }

  color: $color_text_primary;
}
~~~
`

const TypographyIntegrationGuidance = () => (
  <GuidanceSection>
    <h2>
      Typography token integration notes
    </h2>
    <p>
      Use contextual typography tokens when the design calls for a complete text style. Base font-size, line-height, font-weight, and letter-spacing tokens are available when only one property is needed and no contextual style matches the design intent.
    </p>
    <GuidanceGrid>
      <GuidancePanel>
        <h3>
          JavaScript and styled-components
        </h3>
        <Code>
          {`import { tokens } from 'staples-ui/dist/styles/tokens'

const Title = styled.h2\`
  \${() => tokens.title_bold_05}
  color: \${tokens.color_text_primary};
\`

const titleStyles = {
  ...tokens.title_bold_05,
  color: tokens.color_text_primary,
}`}
        </Code>
      </GuidancePanel>
      <GuidancePanel>
        <h3>
          SCSS
        </h3>
        <Code>
          {`@import 'staples-ui/dist/styles/tokens/tokens';

.title {
  @each $property, $value in $title_bold_05 {
    #{$property}: $value;
  }

  color: $color_text_primary;
}`}
        </Code>
      </GuidancePanel>
      <GuidancePanel>
        <h3>
          Base token fallback
        </h3>
        <Code>
          {`import { tokens } from 'staples-ui/dist/styles/tokens'

const FinePrint = styled.p\`
  font-size: \${tokens.font_size_01};
  line-height: \${tokens.line_height_02};
\``}
        </Code>
      </GuidancePanel>
    </GuidanceGrid>
    <p>
      JavaScript and SCSS typography tokens currently resolve to raw values for Edge IE mode compatibility. CSS custom properties should only be used on modern browser surfaces that already load the generated token CSS.
    </p>
  </GuidanceSection>
)

const BaseTypographyGuidance = () => (
  <GuidanceSection>
    <h2>
      Base token usage notes
    </h2>
    <p>
      Base typography tokens expose individual CSS property values. Prefer contextual typography styles for normal headings, body copy, prices, and links so hierarchy and design intent stay consistent.
    </p>
  </GuidanceSection>
)

export const BaseTokens = () => (
  <Page>
    <BaseTypographyGuidance />
    <Heading>
      Base Tokens
    </Heading>
    <BaseTokenTable
      heading="Font Families"
      token={baseTokens.fontFamilies}
    />
    <BaseTokenTable
      heading="Font Size"
      token={baseTokens.fontSize}
    />
    <BaseTokenTable
      heading="Line Height"
      token={baseTokens.lineHeight}
    />
    <BaseTokenTable
      heading="Font Weight"
      token={baseTokens.fontWeight}
    />
    <BaseTokenTable
      heading="Letter Spacing"
      token={baseTokens.letterSpacing}
    />
  </Page>
)

export const ContextualTokens = () => (
  <Page>
    <TypographyIntegrationGuidance />
    <Heading>
      Title Design Tokens
    </Heading>
    <DesignTokenSection
      token={titleTokens}
    />
    <Heading>
      Body Copy Design Tokens
    </Heading>
    <DesignTokenSection
      token={bodyCopyTokens}
    />
    <Heading>
      Price and Link Design Tokens
    </Heading>
    <DesignTokenSection
      token={priceLinkTokens}
    />
  </Page>
)

export default {
  component: BaseTokens,
  title: 'Utilities/Tokens/Typography',
  tags: ['autodocs', 'stable'],
  parameters: {
    docs: {
      description: {
        component: typographyTokenDocs,
      },
    },
  },
}
