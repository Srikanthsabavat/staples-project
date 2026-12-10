import React from 'react'
import styled from 'styled-components'
import StaplesLogo from '../../icons/logos/staples-logo'
import migrationMap from '../../icons/migration-map.json'
import { adaComplianceAxeCoreStatus } from '../../stories/adaComplianceStatusConfig'
import { storybookRoutePaths } from '../../stories/storybookRoutes'
import { colorNames } from '../../styles/tokens'
import { tokens } from '../../styles/tokens'
import { Logo } from './Logo'

const logoModules = import.meta.glob('../../icons/logos/*.js', { eager: true })
const logoEntries = migrationMap.filter((entry) => entry.kind === 'logo')

const DirectLogo = ({ name, ...props }) => {
  const entry = logoEntries.find((logo) => logo.name === name)
  if (!entry) return null
  const modulePath = `./${entry.importPath.replace('staples-ui/dist/icons/logos/', '')}.js`
  const normalizedPath = `../../icons/logos/${modulePath.replace(/^\.?\//, '')}`
  const LogoComponent = logoModules[normalizedPath]?.default
  if (!LogoComponent) return null
  return <LogoComponent
    {...props}
  />
}

export default {
  title: 'Components/Icons/Logo',
  component: Logo,
  tags: ['autodocs', 'deprecated', 'a11y-reviewed'],
  argTypes: {
    width: {
      table: { category: 'Appearance' },
      description: 'The width in pixels (do not include units). If width is specified, the logo will determine its own height based on its natural aspect ratio, please include width OR height, not both.',
    },
    height: {
      table: { category: 'Appearance' },
      description: 'The height in pixels (do not include units). If height is specified, the logo will determine its own width based on its natural aspect ratio, please include width OR height, not both.',
    },
    name: {
      table: { category: 'Deprecated' },
      description: 'Deprecated legacy logo name. Import the corresponding direct logo module instead.',
    },
    color: {
      control: {
        type: 'select',
        options: [...colorNames],
      },
      table: { category: 'Appearance' },
      description: 'Sets the color of the component.',
    },
    disabled: {
      table: { category: 'Appearance' },
      description: 'Shows a grayed-out version of the icon.',
    },
    id: {
      table: { category: 'Markup' },
      description: 'The unique id for the component.',
    },
    customCSS: {
      table: { category: 'Markup' },
      description: 'To customize the css properties',
    },
  },
  parameters: {
    viewMode: 'docs',
    staplesCustom: {
      axeCore: adaComplianceAxeCoreStatus.logo,
    },
    docs: {
      description: {
        component: `> **Deprecated:** This registry-backed component loads every logo. Import the individual logo module instead, such as \`import ApplePayLogo from 'staples-ui/dist/icons/logos/apple-pay'\`.\n\nThe examples below use direct logo modules. Configure height, width, color, disabled state, and accessible labels on the imported component. Keep the legacy \`Logo\` export and its \`name\` prop only while migrating an existing application; they remain available until a separately planned breaking release.\n\nLogos are SVG-based icons that are not square, also known as Oversize Icons. Use the [Individual Icon Import Migration guide](${storybookRoutePaths.iconImportsMigration}) to find a direct logo import and migration steps.`,
      },
    },
  },
}

const Container = styled.div`
  display: flex;
  flex-direction: row;
  flex-flow: wrap;
`

const LogoExample = styled.div`
  display: flex;
  flex-direction: column;
  margin: 0 12px;
  justify-content: center;
  align-items: center;
  padding: 20px;
  background-color: ${(props) => tokens[props.background] || 'white'};
`

const Label = styled.div`
  text-align: center;
  color: ${(props) => tokens[props.color] || 'black'};
`

const LogoStory = (args) => <StaplesLogo
  {...args}
/>

export const Base = LogoStory.bind({})
Base.storyName = 'Direct logo (recommended)'

Base.args = {
  id: 'LogoStory',
  color: 'color_navy_600',
  height: 50,
}

const ThemedLogosDemo = () => {
  const themedLogos = ['illustrated-truck', 'illustrated-store']
  return (
    <Container>
      <p>
        Themed logos have specific colors embedded and will change based on the global white label theme. No extra prop is needed, as long as the global theme is available. Toggle the theme button above to see the different versions. Themed logos do not use the color prop.
      </p>

      {themedLogos.map((logo) => (
        <LogoExample
          key={logo}
        >
          <DirectLogo
            name={logo}
            height={100}
          />
          <Label>
            {logo}
          </Label>
        </LogoExample>
      ))}
    </Container>
  )
}

export const ThemedLogos = () => <ThemedLogosDemo />

const AllLogosDemo = () => {
  const allOversize = logoEntries.map((entry) => entry.name)
  return (
    <Container>
      {allOversize.map((logo) => (
        <LogoExample
          key={logo}
        >
          <DirectLogo
            name={logo}
            color="color_black"
            height={50}
          />
          <Label>
            {logo}
          </Label>
        </LogoExample>
      ))}
    </Container>
  )
}

export const AllLogos = () => <AllLogosDemo />

const DisabledLogosDemo = () => {
  const allOversize = logoEntries.map((entry) => entry.name)
  return (
    <Container>
      {allOversize.map((logo) => (
        <LogoExample
          key={logo}
        >
          <DirectLogo
            name={logo}
            color="color_black"
            height={50}
            disabled
          />
          <Label>
            {logo}
          </Label>
        </LogoExample>
      ))}
    </Container>
  )
}

export const DisabledLogos = () => <DisabledLogosDemo />
