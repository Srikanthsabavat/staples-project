import PropTypes from 'prop-types'
import React from 'react'
import styled, { ThemeProvider } from 'styled-components'
import { Spinner } from '../components/Animations/Spinner'
import { Button } from '../components/Button/Button'
import { Icon } from '../components/Icon/Icon'
import { LinearThermometer } from '../components/LinearThermometer/LinearThermometer'
import { RadialThermometer } from '../components/RadialThermometer/RadialThermometer'
import { Timer } from '../components/Timer/Timer'
import { Page } from '../doc-components'
import { colors } from '../styles/colors'
import { themes } from '../styles/theme'
import { tokens } from '../styles/tokens'

const themeEntries = Object.entries(themes)

const keyValues = [
  { label: 'Brand color', path: 'components.color' },
  { label: 'Primary button', path: 'components.button.background.primary' },
  { label: 'Brand icon', path: 'tokens.color_icon_brand' },
  { label: 'Spinner', path: 'components.spinner.brandcolor' },
  { label: 'Timer', path: 'components.timer.color' },
]

const activeValueGroups = [
  { label: 'Brand', paths: ['components.color', 'components.colorName'] },
  {
    label: 'Button',
    paths: ['components.button.background', 'components.button.hover', 'components.button.textColor'],
  },
  { label: 'Icon', paths: ['tokens.color_icon_brand', 'components.icon.brandcolorname'] },
  { label: 'Spinner', paths: ['components.spinner.brandcolor'] },
  { label: 'Timer', paths: ['components.timer.color'] },
]

const compatibilityValueGroups = [
  { label: 'Theme ID', path: 'id' },
  { label: 'Icon compatibility color', path: 'components.icon.brandcolor' },
  { label: 'Drawer colors', path: 'components.drawer' },
  { label: 'Link colors', path: 'components.link' },
]

const getThemeValue = (theme, path) => path.split('.').reduce((value, key) => value?.[key], theme)

const resolveColor = (value) => tokens[value] || colors[value] || value

const flattenValues = (theme, path) => {
  const value = getThemeValue(theme, path)

  if (typeof value !== 'object' || value === null) {
    return [{ label: path.split('.').slice(-1)[0], value }]
  }

  return Object.entries(value).map(([label, nestedValue]) => ({ label, value: nestedValue }))
}

const Intro = styled.div`
  max-width: 760px;

  p {
    font-size: 16px;
    line-height: 1.55;
  }
`

const Section = styled.section`
  margin-top: 36px;
`

const SectionIntro = styled.p`
  color: ${tokens.color_text_subtle};
  line-height: 1.5;
  margin: 8px 0 0;
  max-width: 760px;
`

const ComparisonTableWrap = styled.div`
  border: 1px solid ${tokens.color_border_primary};
  border-radius: 8px;
  margin-top: 16px;
  overflow-x: auto;
`

const ComparisonTable = styled.table`
  border-collapse: collapse;
  min-width: 620px;
  width: 100%;

  th,
  td {
    border-bottom: 1px solid ${tokens.color_border_primary};
    padding: 12px 16px;
    text-align: left;
    vertical-align: middle;
  }

  th {
    background: ${tokens.background_subtle};
    font-size: 13px;
  }

  tbody tr:last-child td,
  tbody tr:last-child th {
    border-bottom: 0;
  }

  code {
    color: ${tokens.color_text_subtle};
    font-size: 12px;
  }
`

const ThemeGrid = styled.div`
  display: grid;
  gap: 20px;
  grid-template-columns: repeat(auto-fit, minmax(340px, 1fr));
  margin-top: 16px;
`

const ThemeCard = styled.article`
  border: 1px solid ${tokens.color_border_primary};
  border-radius: 8px;
  min-width: 0;
  overflow: hidden;
`

const ThemeHeader = styled.header`
  align-items: center;
  background: ${(props) => props.theme.components.color};
  color: ${(props) => props.theme.components.button.textColor.primary};
  display: flex;
  justify-content: space-between;
  padding: 18px 20px;

  h3,
  p {
    margin: 0;
  }

  h3 {
    font-size: 22px;
    text-transform: capitalize;
  }

  p {
    font-size: 13px;
    margin-top: 2px;
  }
`

const CardBody = styled.div`
  padding: 20px;
`

const ThemeKey = styled.code`
  background: ${tokens.background_subtle};
  border-radius: 4px;
  color: ${tokens.color_text_primary};
  font-size: 13px;
  padding: 5px 8px;
`

const ThemePreview = styled.div`
  background: ${tokens.background_subtle};
  border: 1px solid ${tokens.color_border_primary};
  border-radius: 6px;
  display: grid;
  gap: 18px;
  margin-top: 20px;
  padding: 18px;
`

const PreviewRow = styled.div`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  justify-content: center;
`

const PreviewLabel = styled.div`
  color: ${tokens.color_text_subtle};
  font-size: 12px;
  font-weight: 700;
  text-transform: uppercase;
`

const TimerPreview = styled.div`
  align-items: center;
  display: flex;
  height: 42px;
  justify-content: center;
  width: 42px;
`

const ThermometerPreview = styled.div`
  max-width: 230px;
  width: 100%;
`

const ThemeDetails = styled.details`
  border-top: 1px solid ${tokens.color_border_primary};
  margin-top: 20px;
  padding-top: 16px;

  summary {
    color: ${tokens.color_text_primary};
    cursor: pointer;
    font-size: 14px;
    font-weight: 700;
  }
`

const ValueGroupGrid = styled.div`
  display: grid;
  gap: 16px;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  margin-top: 16px;
`

const ValueGroup = styled.section`
  h4 {
    font-size: 14px;
    margin: 0 0 8px;
  }
`

const ValueList = styled.div`
  display: grid;
  gap: 8px;
  margin: 0;
`

const ValueRow = styled.div`
  align-items: center;
  display: grid;
  gap: 6px;
  grid-template-columns: auto minmax(0, 1fr);
`

const ValueName = styled.span`
  color: ${tokens.color_text_subtle};
  font-size: 12px;
`

const Value = styled.span`
  margin: 0;
  min-width: 0;

  code {
    display: block;
    font-size: 11px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
`

const Swatch = styled.span`
  background: ${(props) => props.color};
  border: 1px solid ${tokens.color_border_primary};
  border-radius: 4px;
  display: inline-block;
  height: 24px;
  width: 24px;
`

const ColorValue = ({ label, value }) => {
  const color = resolveColor(value)
  const isColor = typeof color === 'string' && (color.startsWith('#') || color.startsWith('rgb'))

  return (
    <ValueRow>
      {isColor ? (
        <Swatch
          aria-label={`${label}: ${color}`}
          color={color}
        />
      ) : (
        <span />
      )}
      <Value>
        <ValueName>
          {label}
        </ValueName>
        <code>
          {value === color ? color : `${value} → ${color}`}
        </code>
      </Value>
    </ValueRow>
  )
}

ColorValue.propTypes = {
  label: PropTypes.string.isRequired,
  value: PropTypes.string.isRequired,
}

const ThemeCardContent = ({ themeKey, theme }) => (
  <ThemeProvider
    theme={theme}
  >
    <ThemeCard>
      <ThemeHeader>
        <div>
          <h3>
            {theme.name}
          </h3>
          <p>
            Supported brand theme
          </p>
        </div>
        <ThemeKey>
          themes.
          {themeKey}
        </ThemeKey>
      </ThemeHeader>
      <CardBody>
        <ThemePreview>
          <PreviewLabel>
            Component preview
          </PreviewLabel>
          <PreviewRow>
            <Button
              variant="primary"
            >
              Primary
            </Button>
            <Button
              variant="secondary"
            >
              Secondary
            </Button>
            <Icon
              name="thumbs-up"
              color="color_icon_brand"
              size={24}
              title={`${theme.name} brand icon`}
            />
            <Spinner
              size="lg"
              altText={`${theme.name} loading spinner`}
            />
            <TimerPreview
              role="img"
              aria-label={`${theme.name} timer`}
            >
              <Timer
                duration={120000}
                start
                size={42}
                stroke={4}
              />
            </TimerPreview>
          </PreviewRow>
          <PreviewRow>
            <RadialThermometer
              amount={24}
              ariaLabel={`${theme.name} radial thermometer`}
              color="brand_primary"
              customCSS={`path { stroke: ${theme.components.color} !important; }`}
              size="sm"
            />
            <ThermometerPreview>
              <LinearThermometer
                amount={24}
                ariaLabel={`${theme.name} linear thermometer`}
                backgroundColor="color_gray_300"
                color={theme.components.colorName}
                size="lg"
              >
                <LinearThermometer.StartLabel>
                  Progress
                </LinearThermometer.StartLabel>
                <LinearThermometer.MainLabel />
                <LinearThermometer.EndLabel>
                  24%
                </LinearThermometer.EndLabel>
              </LinearThermometer>
            </ThermometerPreview>
          </PreviewRow>
        </ThemePreview>
        <ThemeDetails>
          <summary>
            View active theme values
          </summary>
          <ValueGroupGrid>
            {activeValueGroups.map(({ label, paths }) => (
              <ValueGroup
                key={label}
              >
                <h4>
                  {label}
                </h4>
                <ValueList>
                  {paths
                    .flatMap((path) => flattenValues(theme, path))
                    .map(({ label: valueLabel, value }) => (
                      <ColorValue
                        key={`${label}-${valueLabel}`}
                        label={valueLabel}
                        value={value}
                      />
                    ))}
                </ValueList>
              </ValueGroup>
            ))}
          </ValueGroupGrid>
        </ThemeDetails>
        <ThemeDetails>
          <summary>
            View consumer compatibility values
          </summary>
          <SectionIntro>
            These values remain in the exported object for consuming applications. Staples UI does not currently read them.
          </SectionIntro>
          <ValueGroupGrid>
            {compatibilityValueGroups.map(({ label, path }) => (
              <ValueGroup
                key={path}
              >
                <h4>
                  {label}
                </h4>
                <ValueList>
                  {flattenValues(theme, path).map(({ label: valueLabel, value }) => (
                    <ColorValue
                      key={`${label}-${valueLabel}`}
                      label={valueLabel}
                      value={value}
                    />
                  ))}
                </ValueList>
              </ValueGroup>
            ))}
          </ValueGroupGrid>
        </ThemeDetails>
      </CardBody>
    </ThemeCard>
  </ThemeProvider>
)

ThemeCardContent.propTypes = {
  theme: PropTypes.shape({
    name: PropTypes.string.isRequired,
    components: PropTypes.shape({
      color: PropTypes.string.isRequired,
      colorName: PropTypes.string.isRequired,
    }).isRequired,
  }).isRequired,
  themeKey: PropTypes.string.isRequired,
}

const CodeBlock = styled.pre`
  background: ${tokens.color_gray_100};
  border: 1px solid ${tokens.color_border_primary};
  border-radius: 6px;
  font-family: Consolas, Monaco, 'Courier New', monospace;
  font-size: 13px;
  line-height: 1.5;
  margin: 16px 0 0;
  overflow-x: auto;
  padding: 16px;
`

const StorybookSteps = styled.ol`
  line-height: 1.55;
  margin: 16px 0 0;
  padding-left: 22px;
`

const ThemesPage = () => (
  <Page>
    <Intro>
      <h1>
        Themes
      </h1>
      <p>
        Staples UI supports the default Staples theme and the Southwest theme. Choose a theme at the application root to apply its brand colors to supported components.
      </p>
      <p>
        Themes change brand color values. Shared spacing, typography, and neutral tokens stay the same.
      </p>
    </Intro>

    <Section>
      <h2>
        Compare key values
      </h2>
      <SectionIntro>
        Use this view to confirm the brand treatment before implementation. Open a theme card for the complete exported values.
      </SectionIntro>
      <ComparisonTableWrap>
        <ComparisonTable>
          <thead>
            <tr>
              <th
                scope="col"
              >
                Used by
              </th>
              {themeEntries.map(([themeKey, theme]) => (
                <th
                  key={themeKey}
                  scope="col"
                >
                  {theme.name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {keyValues.map(({ label, path }) => (
              <tr
                key={path}
              >
                <th
                  scope="row"
                >
                  {label}
                  <br />
                  <code>
                    {path}
                  </code>
                </th>
                {themeEntries.map(([themeKey, theme]) => {
                  const value = getThemeValue(theme, path)

                  return (
                    <td
                      key={themeKey}
                    >
                      <ColorValue
                        label={`${theme.name} ${label}`}
                        value={value}
                      />
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </ComparisonTable>
      </ComparisonTableWrap>
    </Section>

    <Section>
      <h2>
        Supported themes
      </h2>
      <ThemeGrid>
        {themeEntries.map(([themeKey, theme]) => (
          <ThemeCardContent
            key={themeKey}
            themeKey={themeKey}
            theme={theme}
          />
        ))}
      </ThemeGrid>
    </Section>

    <Section
      id="theme-integration"
    >
      <h2>
        Use a theme in a Next.js app
      </h2>
      <SectionIntro>
        Add one ThemeProvider at the application root. Replace the selected key when your application needs to switch brands at runtime.
      </SectionIntro>
      <CodeBlock>
        {`// pages/_app.js
import { ThemeProvider } from 'styled-components'
import ResetCSS from 'staples-ui/dist/styles/ele-ui/components/ResetCSS'
import { GlobalStyle } from 'staples-ui/dist/styles/global'
import { themes } from 'staples-ui/dist/styles/theme'

export default function App({ Component, pageProps }) {
  return (
    <ThemeProvider theme={themes.SWS}>
      <ResetCSS />
      <GlobalStyle />
      <Component {...pageProps} />
    </ThemeProvider>
  )
}`}
      </CodeBlock>
    </Section>

    <Section>
      <h2>
        Preview a theme in Storybook
      </h2>
      <StorybookSteps>
        <li>
          Open the component story you want to review.
        </li>
        <li>
          Choose default or SWS from the Theme control in the toolbar.
        </li>
        <li>
          Custom stories receive the selected theme automatically; do not add another provider.
        </li>
      </StorybookSteps>
    </Section>
  </Page>
)

export default {
  title: 'Utilities',
  component: ThemesPage,
  tags: ['!autodocs', 'stable'],
}

export const Themes = () => <ThemesPage />
