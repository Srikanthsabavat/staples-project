import React, { useEffect } from 'react'
import { Table } from '../components/Table/Table'
import { Page } from '../doc-components'
import { tokens } from '../styles/tokens'
import { TokenBadge, Swatch, Text, Bold, ColorSwatchBadge } from '../styles/tokens.styles'
import { elevationTokenDescription } from './elevation.docs'

const elevationTokenData = [
  {
    token: 'elevation_00',
    role: 'Resting state for elements with no elevation such as product tiles',
    offset: '0px 0px 0px 0px',
    colorToken: 'none',
    boxShadow: 'none',
  },
  {
    token: 'elevation_01',
    role: 'Resting state for components that need elevation from the page.',
    offset: '0px 1px 0px 0px',
    colorToken: 'color_t_black_300',
    boxShadow: '0px 1px 0px 0px color_t_black_300',
  },
  {
    token: 'elevation_02',
    role: 'Resting state for components that need elevation from the page.',
    offset: '0px 3px 1px -1px',
    colorToken: 'color_t_black_300',
    boxShadow: '0px 3px 1px -1px color_t_black_300',
  },
  {
    token: 'elevation_03',
    role: 'Resting state for components that need elevation from the page.',
    offset: '0px 4px 6px -2px',
    colorToken: 'color_t_black_400',
    boxShadow: '0px 4px 6px -2px color_t_black_400',
  },
  {
    token: 'elevation_04',
    role: (
      <>
        Hover state for all components. Pairs with
        {' '}
        <Bold>
          elevation_00, elevation_01, elevation_02
        </Bold>
        .
      </>
    ),
    offset: '0px 8px 16px -4px',
    colorToken: 'color_t_black_400',
    boxShadow: '0px 8px 16px -4px color_t_black_400',
  },
  {
    token: 'elevation_05',
    role: (
      <>
        Hover state for all components. Pairs with
        {' '}
        <Bold>
          elevation_03
        </Bold>
        .
      </>
    ),
    offset: '0px 12px 20px -8px',
    colorToken: 'color_t_black_600',
    boxShadow: '0px 12px 20px -8px color_t_black_600',
  },
  {
    token: 'elevation_06',
    role: 'Ideal for components such as modals that need users action.',
    offset: '0px 20px 20px -8px',
    colorToken: 'color_t_black_600',
    boxShadow: '0px 20px 20px -8px color_t_black_600',
  },
  {
    token: 'elevation_bottom_sheet',
    role: 'Use this only for bottom sheets',
    offset: '0px -8px 20px -8px',
    colorToken: 'color_t_black_600',
    boxShadow: '0px -8px 20px -8px color_t_black_600',
  },
  {
    token: 'elevation_footer',
    role: 'Use only for sticky bottom footers',
    offset: '0px -4px 8px -4px',
    colorToken: 'color_t_black_500',
    boxShadow: '0px -4px 8px -4px color_t_black_500',
  },
]

const ElevationPreview = ({ boxShadow }) => (
  <div
    style={{
      width: '80px',
      height: '48px',
      backgroundColor: `${tokens.color_white}`,
      border: '1px solid #e0e0e0',
      borderRadius: '8px',
      boxShadow: boxShadow,
      margin: '8px auto',
    }}
  />
)

const SpecsCell = ({ offset, colorToken }) => {
  if (colorToken === 'none') {
    return <Text>
      None
    </Text>
  }
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        flexWrap: 'nowrap',
      }}
    >
      <span
        style={{
          whiteSpace: 'nowrap',
          fontFamily: 'Motiva, Helvetica, Arial, sans-serif',
          fontSize: '14px',
        }}
      >
        {offset}
      </span>

      <ColorSwatchBadge
        style={{ flexShrink: 0 }}
      >
        <Swatch
          color={tokens[colorToken]}
        />
        {colorToken}
      </ColorSwatchBadge>
    </div>
  )
}

const ElevationTable = () => {
  useEffect(() => {
    let table = document.getElementById(elevationTokenData[0].token).closest('table')
    table.querySelectorAll('th').forEach((cell) => {
      cell.style.backgroundColor = tokens.color_gray_100
    })
  }, [])

  const rowsData = elevationTokenData.map(({ token, role, offset, colorToken }) => [
    <TokenBadge
      id={token}
      key={`token-${token}`}
    >
      {token}
    </TokenBadge>,
    <Text
      key={`role-${token}`}
    >
      {role}
    </Text>,
    <SpecsCell
      key={`specs-${token}`}
      offset={offset}
      colorToken={colorToken}
    />,
    <ElevationPreview
      key={`preview-${token}`}
      boxShadow={tokens[token]}
    />,
  ])

  return (
    <Table
      data={{
        headings: [{ title: <Text>
          Token
        </Text> }, { title: <Text>
          Role
        </Text> }, { title: <Text>
          Specs
        </Text> }, { title: <Text>
          Example
        </Text> }],
        rows: rowsData,
      }}
      height=""
    />
  )
}

export const ElevationTokens = () => (
  <Page>
    <ElevationTable />
  </Page>
)

ElevationTokens.storyName = 'Elevation(Shadows)'

export default {
  title: 'Utilities/Tokens/Elevation',
  tags: ['autodocs', 'stable'],
  parameters: {
    viewmode: 'docs',
    docs: {
      description: {
        component: elevationTokenDescription,
      },
    },
  },
}

export const Elevation00 = () => (
  <div
    style={{ padding: '32px', backgroundColor: `${tokens.color_gray_100}` }}
  >
    <div
      style={{ width: '160px', height: '80px', backgroundColor: `${tokens.color_white}`, borderRadius: '8px', boxShadow: tokens.elevation_00, border: '1px solid #e0e0e0' }}
    />
  </div>
)
Elevation00.storyName = 'elevation_00'

export const Elevation01 = () => (
  <div
    style={{ padding: '32px', backgroundColor: `${tokens.color_gray_100}` }}
  >
    <div
      style={{ width: '160px', height: '80px', backgroundColor: `${tokens.color_white}`, borderRadius: '8px', boxShadow: tokens.elevation_01 }}
    />
  </div>
)
Elevation01.storyName = 'elevation_01'

export const Elevation02 = () => (
  <div
    style={{ padding: '32px', backgroundColor: `${tokens.color_gray_100}` }}
  >
    <div
      style={{ width: '160px', height: '80px', backgroundColor: `${tokens.color_white}`, borderRadius: '8px', boxShadow: tokens.elevation_02 }}
    />
  </div>
)
Elevation02.storyName = 'elevation_02'

export const Elevation03 = () => (
  <div
    style={{ padding: '32px', backgroundColor: `${tokens.color_gray_100}` }}
  >
    <div
      style={{ width: '160px', height: '80px', backgroundColor: `${tokens.color_white}`, borderRadius: '8px', boxShadow: tokens.elevation_03 }}
    />
  </div>
)
Elevation03.storyName = 'elevation_03'

export const Elevation04 = () => (
  <div
    style={{ padding: '32px', backgroundColor: `${tokens.color_gray_100}` }}
  >
    <div
      style={{ width: '160px', height: '80px', backgroundColor: `${tokens.color_white}`, borderRadius: '8px', boxShadow: tokens.elevation_04 }}
    />
  </div>
)
Elevation04.storyName = 'elevation_04'

export const Elevation05 = () => (
  <div
    style={{ padding: '32px', backgroundColor: `${tokens.color_gray_100}` }}
  >
    <div
      style={{ width: '160px', height: '80px', backgroundColor: `${tokens.color_white}`, borderRadius: '8px', boxShadow: tokens.elevation_05 }}
    />
  </div>
)
Elevation05.storyName = 'elevation_05'

export const Elevation06 = () => (
  <div
    style={{ padding: '32px', backgroundColor: `${tokens.color_gray_100}` }}
  >
    <div
      style={{ width: '160px', height: '80px', backgroundColor: `${tokens.color_white}`, borderRadius: '8px', boxShadow: tokens.elevation_06 }}
    />
  </div>
)
Elevation06.storyName = 'elevation_06'

export const ElevationBottomSheet = () => (
  <div
    style={{ padding: '32px', backgroundColor: `${tokens.color_gray_100}` }}
  >
    <div
      style={{ width: '160px', height: '80px', backgroundColor: `${tokens.color_white}`, borderRadius: '8px', boxShadow: tokens.elevation_bottom_sheet }}
    />
  </div>
)
ElevationBottomSheet.storyName = 'elevation_bottom_sheet'

export const ElevationFooter = () => (
  <div
    style={{ padding: '32px', backgroundColor: `${tokens.color_gray_100}` }}
  >
    <div
      style={{ width: '160px', height: '80px', backgroundColor: `${tokens.color_white}`, borderRadius: '8px', boxShadow: tokens.elevation_footer }}
    />
  </div>
)
ElevationFooter.storyName = 'elevation_footer'
