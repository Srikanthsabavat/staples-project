import React, { useEffect, useRef, useState } from 'react'
import styled from 'styled-components'
import { Table } from '../components/Table/Table'
import { TokenPalette, Page } from '../doc-components'
import { colorTokenDocs } from '../doc-components/colorTokenDocs'
import { tokens } from '../styles/tokens'
import { baseTokens, typographyTokens, iconTokens, borderTokens, backgroundTokens, inkTokens, staplesBrandTokens, privateBrandTokens } from '../styles/tokens/colors'
import { Bold, Text, Heading, SubHeading, Swatch, ColorSwatchBadge, TradeMark, TokenBadge } from '../styles/tokens.styles'
import { LegacyColors } from './LegacyColors'

const paletteTokens = { ...baseTokens.redPalette, ...baseTokens.pinkPalette, ...baseTokens.earthPalette, ...baseTokens.orangePalette, ...baseTokens.yellowPalette, ...baseTokens.greenPalette, ...baseTokens.bluePalette, ...baseTokens.navyPalette, ...baseTokens.tealPalette, ...baseTokens.grayPalette, ...baseTokens.transparentWhitePalette, ...baseTokens.transparentBlackPalette }

const TailwindDetails = styled.details`
  background: ${tokens.background_subtle};
  border: 1px solid ${tokens.color_border_primary};
  border-radius: 4px;
  color: ${tokens.color_text_primary};
  font-family: Motiva, Helvetica, Arial, sans-serif;
  margin-bottom: 16px;
  padding: 12px;

  summary {
    cursor: pointer;
    font-weight: 700;
  }

  p {
    line-height: 1.5;
    margin: 12px 0 0;
  }
`

const GuidanceSection = styled.section`
  background: ${tokens.background_subtle};
  border: 1px solid ${tokens.color_border_primary};
  border-radius: 4px;
  color: ${tokens.color_text_primary};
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

const TailwindGrid = styled.div`
  display: grid;
  gap: 12px;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  margin-top: 12px;
`

const TailwindPanel = styled.div`
  background: ${tokens.background_primary};
  border: 1px solid ${tokens.color_border_primary};
  border-radius: 4px;
  padding: 12px;

  h3 {
    font-size: 15px;
    margin: 0 0 8px;
  }
`

const TailwindCode = styled.pre`
  background: ${tokens.color_gray_100};
  border: 1px solid ${tokens.color_border_primary};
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

const recommendedRoles = {
  color_text_primary: <>
    Use for primary text, such as body copy, sentence case headers, and buttons.
  </>,
  color_text_subtle: <>
    Use for secondary text, such as navigation, subtle button links, subheadings, and original price when product is on sale.
  </>,
  color_text_subtlest: <>
    Use for tertiary text, input field placeholder, helper text and Sku item and model number.
  </>,
  color_text_inverse: <>
    Use for text on bold backgrounds.
  </>,
  color_text_disabled: <>
    Use for text in a disabled state.
  </>,
  color_text_brand: <>
    Use for text that reinforces the Staples brand.
  </>,
  color_text_danger: <>
    Use for critical text, such as input field error messaging.
  </>,
  color_text_accent_green: <>
    Use for text to communicate a favorable outcome, such as input field success messaging.
  </>,
  color_text_accent_orange: <>
    Use for badges.
  </>,
  color_text_accent_blue: <>
    Use for badges.
  </>,
  color_text_accent_pink: <>
    Use for badges.
  </>,
  color_text_link: <>
    Use for links in a default state.
  </>,
  color_text_link_hover: (
    <>
      Use as hover state when using
      {' '}
      <Bold>
        color_text_link
      </Bold>
      . Add an underline for hovered state.
    </>
  ),
  color_text_link_secondary: <>
    Use for inline text links and secondary navigation such as footer links, and breadcrumbs in a default or hovered state. Include under line when user within body copy
  </>,
  color_text_link_secondary_hover: (
    <>
      Use as hover state when using
      {' '}
      <Bold>
        color_text_link_secondary
      </Bold>
      . Add an underline for hovered state.
    </>
  ),
  color_text_link_inverse: <>
    Use for text links with text decoration underline for bold colors backgrounds.
  </>,
  color_text_link_inverse_hover: (
    <>
      Use as hover state when using
      {' '}
      <Bold>
        color_text_link_inverse
      </Bold>
      . Remove the underline text decoration for hovered state.
    </>
  ),
  color_icon_primary: <>
    Use for primary text, such as body copy, sentence case headers, and buttons
  </>,
  color_icon_subtle: <>
    Use for secondary text, such as navigation, subtle button links, subheadings, and original price when product is on sale
  </>,
  color_icon_subtlest: <>
    Use for tertiary text, input field placeholder, helper text and Sku item and model number
  </>,
  color_icon_inverse: <>
    Use for text on bold backgrounds
  </>,
  color_icon_disabled: <>
    Use for text in a disabled state
  </>,
  color_icon_brand: <>
    Use for text that reinforces the Staples brand
  </>,
  color_icon_EasyRewardsPlus:  <>
    Use on icons that aren’t the Easy Rewards Plus icon but need to support the brand.
  </>,
  color_border_primary: <>
    Use to visually group or separate UI elements, such as flat cards or side panel dividers.
  </>,
  color_border_bold: <>
    A neutral border option that passes min 3:1 contrast ratios.
  </>,
  color_border_boldest: <>
    A neutral border option that passes min 3:1 contrast ratios.
  </>,
  color_border_subtle: <>
    A neutral border option please note this is only to be use on elements that do not require to pass accessibility color contrast.
  </>,
  color_border_inverse: <>
    Use for borders on bold backgrounds.
  </>,
  color_border_disabled: <>
    Use for borders of elements in a disabled state.
  </>,
  color_border_brand: <>
    Use for borders to emphasize the Staples brand.
  </>,
  color_border_EasyRewardsPlus:  <>
    Use for borders to emphasize the EasyRewards Plus brand.
  </>,
  color_border_brand_active: <>
    Use as border to indicate when an interactive component using background_brand is active.
  </>,
  color_border_selected: <>
    Use to visually denote the selected or open state of elements, providing clear indicators for borders, tabs, menu items, and similar components.
  </>,
  color_border_focus: <>
    Use for focus rings of elements in a focus state this stroke will have a dash style and position inside 1px from the component.
  </>,
  color_border_danger: <>
    Use for borders communicating critical information, such as the borders on invalid text fields.
  </>,
  color_border_warning: <>
    Use for borders communicating caution.
  </>,
  color_border_success: <>
    Use for borders communicating a favorable outcome, such as the borders on validated text fields.
  </>,
  color_border_info: <>
    Use for borders communicating information.
  </>,
  color_border_accent_blue: <>
    Use for borders badges.
  </>,
  color_border_accent_green: <>
    Use for borders badges.
  </>,
  color_border_accent_orange: <>
    Use for borders badges.
  </>,
  color_border_accent_pink: <>
    Use for borders badges.
  </>,
  color_border_accent_yellow: <>
    Use for borders badges.
  </>,
  background_overlay: <>
    This style is designated for the semi-transparent screen overlay that appears to dim the background when modals, sheets, or header dropdown menus are active.
  </>,
  background_primary: <>
    Default background color for interactive elements.
  </>,
  background_subtle: <>
    Use to add contrast or bring attention to a section on the page.
  </>,
  background_subtle_business: <>
    Use to add contrast or bring attention to a section on the page. This can only be used on Staples Business
  </>,
  background_bold: <>
    Use to add contrast or bring attention to a section on the page.
  </>,
  background_boldest: <>
    Use to add contrast or bring attention to a section on the page.
  </>,
  background_brand: <>
    Use for primary button, and tags.
  </>,
  background_EasyRewardsPlus: <>
    Use for when highlighting content about the EasyRewards Plus brand
  </>,
  background_accent_blue: <>
    Use for badges.
  </>,
  background_accent_green: <>
    Use for text to communicate a favorable outcome, such as input field success messaging.
  </>,
  background_accent_orange: <>
    Use for badges.
  </>,
  background_accent_pink: <>
    Use for badges.
  </>,
  background_accent_yellow: <>
    Use for badges.
  </>,
  background_primary_hover: (
    <>
      Use as hover state for any interactive components using
      {' '}
      <Bold>
        background_primary
      </Bold>
      .
    </>
  ),
  background_primary_active: (
    <>
      Use as active state for any interactive components using
      {' '}
      <Bold>
        background_primary
      </Bold>
      .
    </>
  ),
  background_secondary: <>
    Use on secondary buttons and to visually group or separate sections of the site such as carousels and monetization components.
  </>,
  background_secondary_hover: (
    <>
      Use as hover state for any interactive components using
      {' '}
      <Bold>
        background_secondary
      </Bold>
      .
    </>
  ),
  background_secondary_active: (
    <>
      Use as active state for any interactive components using
      {' '}
      <Bold>
        background_secondary
      </Bold>
      .
    </>
  ),
  background_brand_hover: (
    <>
      Use as hover effect for any interactive components using
      {' '}
      <Bold>
        background_brand
      </Bold>
      .
    </>
  ),
  background_brand_active: (
    <>
      Use as active state for any interactive components using
      {' '}
      <Bold>
        background_brand
      </Bold>
      .
    </>
  ),
  background_premium: <>
    Use for buttons within the Premium brand.
  </>,
  background_premium_hover: (
    <>
      Use as hover effect for any interactive components using
      {' '}
      <Bold>
        background_premium
      </Bold>
      .
    </>
  ),
  background_premium_active: (
    <>
      Use as active effect for any interactive components using
      {' '}
      <Bold>
        background_premium
      </Bold>
      .
    </>
  ),
  background_disabled: <>
    Use for backgrounds of elements in a disabled state.
  </>,
  background_danger: <>
    Use for borders communicating error and critical information, such as the background for notifications, or dual tone icons.
  </>,
  background_warning: <>
    Use as background to communicating caution, such as the background for notifications, or dual tone icons.
  </>,
  background_success: <>
    Use as background to communicating a favorable outcome, such as the background for notifications, or dual tone icons.
  </>,
  background_info: <>
    Use as background to communicating information, such as the background for notifications, or dual tone icons.
  </>,
  background_other: <>
    Use as background to communicating none important information, such as the background for notifications, or dual tone icons.
  </>,
}

const TailwindAlphaGuidance = () => (
  <TailwindDetails>
    <summary>
      Tailwind token preset alpha
    </summary>
    <p>
      Tailwind support is in alpha while Staples UI still supports IE. The generated Tailwind preset is CSS custom-property backed, so it is intended for modern browser surfaces that already load the generated token CSS. Existing JavaScript and SCSS token outputs continue to resolve to raw values for current IE compatibility. Prefer contextual token utilities for product UI, and treat base palette utilities as lower-level fallbacks.
    </p>
    <TailwindGrid>
      <TailwindPanel>
        <h3>
          Setup
        </h3>
        <TailwindCode>
          {`// tailwind.config.js
module.exports = {
  presets: [
    require('staples-ui/dist/styles/tokens/tailwind.config'),
  ],
}

// App entry
import 'staples-ui/dist/styles/tokens/tokens.css'`}
        </TailwindCode>
      </TailwindPanel>
      <TailwindPanel>
        <h3>
          Utility examples
        </h3>
        <TailwindCode>
          {`bg-primary
bg-brand
bg-brand-hover
text-primary
text-link
border-primary
border-brand
fill-brand
text-title-bold-01
font-sans
shadow-01`}
        </TailwindCode>
      </TailwindPanel>
      <TailwindPanel>
        <h3>
          Theme switching
        </h3>
        <TailwindCode>
          {`<div data-sui-theme="southwest">
  <button className="bg-brand text-inverse">
    SWS action
  </button>
</div>`}
        </TailwindCode>
      </TailwindPanel>
    </TailwindGrid>
    <p>
      Tailwind classes respond to the generated CSS variables, not to styled-components ThemeProvider by itself. Use the Southwest theme attribute or class on an ancestor when a Tailwind surface needs Southwest colors.
    </p>
  </TailwindDetails>
)

const ColorIntegrationGuidance = () => (
  <GuidanceSection>
    <h2>
      Color token integration notes
    </h2>
    <p>
      Use contextual color tokens when the color is tied to UI intent, such as text, icons, borders, backgrounds, state, or feedback. Base palette tokens are available when no contextual token describes the use case, but they should not be the default choice for product UI.
    </p>
    <TailwindGrid>
      <TailwindPanel>
        <h3>
          JavaScript and styled-components
        </h3>
        <TailwindCode>
          {`import { tokens } from 'staples-ui/dist/styles/tokens'

const ErrorText = styled.p\`
  color: \${tokens.color_text_danger};
\`

const BrandSurface = styled.div\`
  background: \${tokens.background_brand};
  color: \${tokens.color_text_inverse};
\``}
        </TailwindCode>
      </TailwindPanel>
      <TailwindPanel>
        <h3>
          SCSS
        </h3>
        <TailwindCode>
          {`@import 'staples-ui/dist/styles/tokens/tokens';

.error-message {
  color: $color_text_danger;
}

.brand-surface {
  background: $background_brand;
  color: $color_text_inverse;
}`}
        </TailwindCode>
      </TailwindPanel>
      <TailwindPanel>
        <h3>
          CSS custom properties
        </h3>
        <TailwindCode>
          {`import 'staples-ui/dist/styles/tokens/tokens.css'

.error-message {
  color: var(--sui-color-text-danger);
}`}
        </TailwindCode>
      </TailwindPanel>
    </TailwindGrid>
    <p>
      JavaScript and SCSS token exports currently resolve to raw values for Edge IE mode compatibility. Use the generated CSS custom property file only on modern browser surfaces that can support CSS variables.
    </p>
  </GuidanceSection>
)

const BaseColorGuidance = () => (
  <GuidanceSection>
    <h2>
      Base token usage notes
    </h2>
    <p>
      Base color tokens expose palette values and brand colors. They are useful for matching a specific color value, charts, illustrations, or rare cases where contextual intent does not exist. For most app and component styling, prefer the contextual token story so theme intent stays clear.
    </p>
  </GuidanceSection>
)

const Palettes = () => {
  const Container = styled.div`
    display: flex;
    flex-wrap: wrap;
    gap: 20px;
  `
  const Card = styled.div`
    flex: ${(props) => (props.singleColumn ? '1 1 100%' : '1 1 calc(50% - 20px)')};
    overflow: hidden;
  `

  const containerRef = useRef(null)
  const [singleColumn, setSingleColumn] = useState(false)

  useEffect(() => {
    const checkOverflow = () => {
      setSingleColumn(false)
      const cards = containerRef.current.querySelectorAll('.card')
      for (let card of cards) {
        let table = card.querySelector('div[data-testid="container"]')
        if (table.scrollWidth > table.clientWidth) {
          setSingleColumn(true)
          return
        }
      }
    }

    checkOverflow()
    window.addEventListener('resize', checkOverflow)
    return () => window.removeEventListener('resize', checkOverflow)
  }, [])

  return (
    <Container
      ref={containerRef}
    >
      <Card
        singleColumn={singleColumn}
        className="card"
      >
        <TokenPalette
          paletteName="Red Palette"
          colors={baseTokens.redPalette}
          code="HEX"
        />
      </Card>
      <Card
        singleColumn={singleColumn}
        className="card"
      >
        <TokenPalette
          paletteName="Pink Palette"
          colors={baseTokens.pinkPalette}
          code="HEX"
        />
      </Card>
      <Card
        singleColumn={singleColumn}
        className="card"
      >
        <TokenPalette
          paletteName="Earth Palette"
          colors={baseTokens.earthPalette}
          code="HEX"
        />
      </Card>
      <Card
        singleColumn={singleColumn}
        className="card"
      >
        <TokenPalette
          paletteName="Orange Palette"
          colors={baseTokens.orangePalette}
          code="HEX"
        />
      </Card>
      <Card
        singleColumn={singleColumn}
        className="card"
      >
        <TokenPalette
          paletteName="Yellow Palette"
          colors={baseTokens.yellowPalette}
          code="HEX"
        />
      </Card>
      <Card
        singleColumn={singleColumn}
        className="card"
      >
        <TokenPalette
          paletteName="Green Palette"
          colors={baseTokens.greenPalette}
          code="HEX"
        />
      </Card>
      <Card
        singleColumn={singleColumn}
        className="card"
      >
        <TokenPalette
          paletteName="Blue Palette"
          colors={baseTokens.bluePalette}
          code="HEX"
        />
      </Card>
      <Card
        singleColumn={singleColumn}
        className="card"
      >
        <TokenPalette
          paletteName="Navy Palette"
          colors={baseTokens.navyPalette}
          code="HEX"
        />
      </Card>
      <Card
        singleColumn={singleColumn}
        className="card"
      >
        <TokenPalette
          paletteName="Teal Palette"
          colors={baseTokens.tealPalette}
          code="HEX"
        />
      </Card>
      <Card
        singleColumn={singleColumn}
        className="card"
      >
        <TokenPalette
          paletteName="Gray Palette"
          colors={baseTokens.grayPalette}
          code="HEX"
        />
      </Card>
      <Card
        singleColumn={singleColumn}
        className="card"
      >
        <TokenPalette
          paletteName="Transparent White Palette"
          colors={baseTokens.transparentWhitePalette}
          code="RGBA"
        />
      </Card>
      <Card
        singleColumn={singleColumn}
        className="card"
      >
        <TokenPalette
          paletteName="Transparent Black Palette"
          colors={baseTokens.transparentBlackPalette}
          code="RGBA"
        />
      </Card>
    </Container>
  )
}

const DesignColors = ({ heading, colors }) => {
  const rowsData = (colors) => {
    const data = []
    Object.keys(colors).forEach((key) => {
      data.push([
        <TokenBadge
          id={key}
        >
          {key}
        </TokenBadge>,
        <Text
          className="recommended-roles"
        >
          {recommendedRoles[key] ? recommendedRoles[key] : ''}
        </Text>,
        <ColorSwatchBadge
          white={colors[key] == '#FFFFFF' ? true : false}
        >
          <Swatch
            color={colors[key]}
          />
          {key == 'background_subtle_business' ? 'brand_staples_business_oat' : Object.keys(paletteTokens).find((tokenKey) => getComputedValue(paletteTokens[tokenKey]) === getComputedValue(colors[key]))}
        </ColorSwatchBadge>,
      ])
    })
    return data
  }

  useEffect(() => {
    document
      .getElementById(Object.keys(colors)[0])
      .closest('table')
      .querySelectorAll('th')
      .forEach((cell) => {
        if (cell.querySelector('div').classList.contains('recommended-roles')) cell.style.minWidth = '255px'
        cell.style.backgroundColor = '#F3F3F3'
      })
    document
      .getElementById(Object.keys(colors)[0])
      .closest('table')
      .querySelectorAll('td')
      .forEach((cell) => {
        if (cell.querySelector('div').classList.contains('recommended-roles')) cell.style.minWidth = '255px'
        cell.style.padding = '5px'
      })
  }, [colors])

  return (
    <div
      style={{ paddingBottom: '10px', paddingtop: '5px' }}
    >
      <SubHeading>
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
              title: <Text
                className="recommended-roles"
              >
                Recommended Role
              </Text>,
            },
            {
              title: <Text>
                Base Token
              </Text>,
            },
          ],
          rows: rowsData(colors),
        }}
        height=""
      />
    </div>
  )
}

const TableTemplate = ({ heading, colors, ...args }) => {
  useEffect(() => {
    document
      .getElementById(Object.keys(colors)[0])
      .closest('table')
      .querySelectorAll('th')
      .forEach((cell) => {
        cell.style.backgroundColor = '#F3F3F3'
      })
    document
      .getElementById(Object.keys(colors)[0])
      .closest('table')
      .querySelectorAll('td')
      .forEach((cell) => {
        cell.style.padding = '5px'
      })
  }, [colors]) // added colors as dependency

  const rowsData = (colors) => {
    const data = []
    Object.keys(colors).forEach((key) => {
      data.push([
        <TokenBadge
          id={key}
        >
          {key}
        </TokenBadge>,
        <Text>
          {getComputedValue(colors[key])}
        </Text>,
        !args.ink && Object.keys(paletteTokens).find((tokenKey) => getComputedValue(paletteTokens[tokenKey]) === getComputedValue(colors[key])) ? <TokenBadge>
          {Object.keys(paletteTokens).find((tokenKey) => getComputedValue(paletteTokens[tokenKey]) === getComputedValue(colors[key]))}
        </TokenBadge> : '',
        <span
          style={{ marginLeft: '18px' }}
        >
          <Swatch
            color={colors[key]}
            size="lg"
          />
        </span>,
      ])
    })
    return data
  }

  return (
    <div
      style={{ paddingTop: '10px' }}
    >
      <SubHeading>
        {heading}
        {args.tm === 'TM' && <TradeMark>
          &trade;
        </TradeMark>}
        {args.tm == 'R' && <TradeMark>
          &reg;
        </TradeMark>}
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
                Hex
              </Text>,
            },
            {
              title: <Text>
                Base Token
              </Text>,
            },
            {
              title: <Text>
                Example
              </Text>,
            },
          ],
          rows: rowsData(colors),
        }}
        height=""
      />
    </div>
  )
}

const TypographyColors = ({ colors }) => {
  return (
    <div
      style={{ paddingBottom: '10px' }}
    >
      <Heading>
        Typography Colors
      </Heading>
      <DesignColors
        heading={'Text'}
        colors={colors.textColors}
      />
      <DesignColors
        heading={'Link'}
        colors={colors.linkColors}
      />
    </div>
  )
}

const IconColors = ({ colors }) => {
  return (
    <div
      style={{ paddingBottom: '10px' }}
    >
      <Heading>
        Icon Colors
      </Heading>
      <DesignColors
        heading={'Icon'}
        colors={colors}
      />
    </div>
  )
}

const BorderColors = ({ colors }) => {
  return (
    <div
      style={{ paddingBottom: '10px' }}
    >
      <Heading>
        Border Colors
      </Heading>
      <DesignColors
        heading={'Border'}
        colors={colors}
      />
    </div>
  )
}

const BackgroundColors = ({ colors }) => {
  return (
    <div
      style={{ paddingBottom: '10px' }}
    >
      <Heading>
        Background Colors
      </Heading>
      <DesignColors
        heading={'Overlay'}
        colors={colors.overlay}
      />
      <DesignColors
        heading={'Background'}
        colors={colors.background}
      />
      <DesignColors
        heading={'Background - Interactive'}
        colors={colors.backgroundInteractive}
      />
      <DesignColors
        heading={'Background Support'}
        colors={colors.backgroundSupport}
      />
    </div>
  )
}

const InkColors = ({ colors }) => {
  return (
    <>
      <Heading>
        Ink Colors
      </Heading>
      <TableTemplate
        colors={colors}
        ink
      />
    </>
  )
}

const StaplesBrandColors = ({ colors }) => {
  return (
    <div
      style={{ paddingTop: '10px' }}
    >
      <Heading>
        Staples Brand Specific Programs Colors
      </Heading>
      <TableTemplate
        heading="Staples"
        colors={colors.staples}
      />
      <TableTemplate
        heading="Easy Rewards"
        colors={colors.easyRewards}
      />
      <TableTemplate
        heading="Rewards"
        colors={colors.rewards}
      />
      <TableTemplate
        heading="Staples Programs"
        colors={colors.programs}
      />
    </div>
  )
}

const PrivateBrandColors = ({ colors }) => {
  return (
    <div
      style={{ paddingTop: '10px' }}
    >
      <Heading>
        Private Brands
      </Heading>
      <TableTemplate
        heading="Pick Me Up Provision"
        tm={'TM'}
        colors={colors.pickMeUpProvision}
      />
      <TableTemplate
        heading="Perk"
        tm={'TM'}
        colors={colors.perk}
      />
      <TableTemplate
        heading="PerkEco"
        tm={'TM'}
        colors={colors.perkEco}
      />
      <TableTemplate
        heading="Staples +  Tech"
        colors={colors.staplesTech}
      />
      <TableTemplate
        heading="True Red"
        tm={'TM'}
        colors={colors.trueRed}
      />
      <TableTemplate
        heading="workplace2.0"
        tm={'TM'}
        colors={colors.workplace}
      />
      <TableTemplate
        heading="Alera"
        colors={colors.alera}
      />
      <TableTemplate
        heading="Quill"
        tm={'R'}
        colors={colors.quill}
      />
      <TableTemplate
        heading="UNIVERSAL"
        colors={colors.universal}
      />
    </div>
  )
}

export const BaseTokens = () => {
  return (
    <Page>
      <BaseColorGuidance />
      <Palettes />
    </Page>
  )
}

export const ContextualTokens = () => (
  <Page>
    <ColorIntegrationGuidance />
    <TailwindAlphaGuidance />
    <TypographyColors
      colors={typographyTokens}
    />
    <IconColors
      colors={iconTokens}
    />
    <BorderColors
      colors={borderTokens}
    />
    <BackgroundColors
      colors={backgroundTokens}
    />
    <InkColors
      colors={inkTokens}
    />
    <StaplesBrandColors
      colors={staplesBrandTokens}
    />
    <PrivateBrandColors
      colors={privateBrandTokens}
    />
  </Page>
)

export const DeprecatedColors = () => <LegacyColors />

export default {
  title: 'Utilities/Tokens/Colors',
  tags: ['autodocs', 'stable'],
  component: BaseTokens,
  parameters: {
    docs: {
      description: {
        component: colorTokenDocs,
      },
    },
  },
}

DeprecatedColors.storyName = 'Colors (Deprecated)'
