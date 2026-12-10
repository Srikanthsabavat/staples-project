import React from 'react'
import styled from 'styled-components'
import { Palette, Heading, Page } from '../doc-components'
import { colorNames, textColorByBackground } from '../styles/colors'

const Container = styled.div`
  display: flex;
  flex-direction: row;
`

export const LegacyColors = () => {
  for (let i = 0; i < colorNames.length; i++) {
    if (textColorByBackground[colorNames[i]] === undefined)
      // eslint-disable-next-line no-console
      console.log(`not found ${colorNames[i]}`)
  }

  return (
    <Page>
      <Heading>Colors(Deprecated)</Heading>
      <Palette
        paletteName={'Primary UI Colors'}
        dir="horizontal"
        colorArr={primary}
      />
      <Palette
        paletteName={'Dynamic Theme colors'}
        dir="horizontal"
        colorArr={theme}
      />
      <Palette
        paletteName={'Monochrome'}
        dir="horizontal"
        colorArr={mono}
      />
      <Palette
        paletteName={'Red'}
        dir="horizontal"
        colorArr={red}
      />
      <Container>
        <Palette
          paletteName={'Pink'}
          dir="vertical"
          colorArr={pink}
        />
        <Palette
          paletteName={'Magenta'}
          dir="vertical"
          colorArr={magenta}
        />
        <Palette
          paletteName={'Orange'}
          dir="vertical"
          colorArr={orange}
        />
        <Palette
          paletteName={'Yellow'}
          dir="vertical"
          colorArr={yellow}
        />
        <Palette
          paletteName={'Green'}
          dir="vertical"
          colorArr={green}
        />
      </Container>
      <Container>
        <Palette
          paletteName={'Teal'}
          dir="vertical"
          colorArr={teal}
        />
        <Palette
          paletteName={'Forest'}
          dir="vertical"
          colorArr={forest}
        />
        <Palette
          paletteName={'Navy'}
          dir="vertical"
          colorArr={navy}
        />
        <Palette
          paletteName={'Purple'}
          dir="vertical"
          colorArr={purple}
        />
        <Palette
          paletteName={'Earth'}
          dir="vertical"
          colorArr={earth}
        />
      </Container>
      <Container>
        <Palette
          paletteName={'Blue'}
          dir="vertical"
          colorArr={blue}
        />
        <Palette
          paletteName={'Negative'}
          dir="vertical"
          colorArr={negative}
        />
        <Palette
          paletteName={'Warning'}
          dir="vertical"
          colorArr={warning}
        />
        <Palette
          paletteName={'Info'}
          dir="vertical"
          colorArr={info}
        />
        <Palette
          paletteName={'Positive'}
          dir="vertical"
          colorArr={positive}
        />
      </Container>
      <Palette
        paletteName={'Brand'}
        dir="horizontal"
        colorArr={brand}
      />
      <Palette
        paletteName={'Ink'}
        dir="horizontal"
        colorArr={ink}
      />
      <Palette
        paletteName={'All Colors'}
        dir="horizontal"
        colorArr={colorNames}
      />
    </Page>
  )
}

const primary = ['staples_red', 'white', 'light_gray_2', 'link_blue', 'light_navy_2', 'staples_blue']
const mono = ['black', 'dark_gray_1', 'dark_gray_2', 'medium_gray_1', 'medium_gray_2', 'light_gray_1', 'light_gray_2', 'white']
const theme = ['brand', 'brand_text']
const red = ['light_red_2', 'light_red_1', 'medium_red_2', 'medium_red_1', 'staples_red', 'dark_red', 'color_red_800']
const magenta = ['light_magenta_2', 'light_magenta_1', 'medium_magenta_2', 'medium_magenta_1', 'magenta']
const yellow = ['light_yellow_2', 'light_yellow_1', 'medium_yellow_2', 'medium_yellow_1', 'yellow']
const blue = ['alice_blue', 'light_blue', 'staples_blue', 'link_blue']
const navy = ['light_navy_2', 'light_navy_1', 'medium_navy_2', 'medium_navy_1', 'navy']
const green = ['light_green_2', 'light_green_1', 'medium_green_2', 'medium_green_1', 'green']
const teal = ['light_teal_2', 'light_teal_1', 'medium_teal_2', 'medium_teal_1', 'teal']
const earth = ['light_earth_2', 'light_earth_1', 'medium_earth_2', 'medium_earth_1', 'earth']
const forest = ['light_forest_2', 'light_forest_1', 'medium_forest_2', 'medium_forest_1', 'forest']
const orange = ['light_orange_2', 'light_orange_1', 'medium_orange_2', 'medium_orange_1', 'orange']
const purple = ['light_purple_2', 'light_purple_1', 'medium_purple_2', 'medium_purple_1', 'purple']
const pink = ['light_pink_2', 'light_pink_1', 'medium_pink_2', 'medium_pink_1', 'pink']
const negative = ['light_negative', 'medium_negative', 'negative']
const warning = ['light_warning', 'medium_warning', 'warning']
const info = ['light_info', 'medium_info', 'info']
const positive = ['light_positive', 'medium_positive', 'positive']
const brand = ['hitouch_orange', 'dark_rewards', 'rewards', 'light_rewards', 'easy_rewards', 'premium', 'select']
const ink = ['ink_gray', 'ink_light_black', 'ink_light_gray', 'ink_violet', 'ink_cyan', 'ink_light_cyan', 'ink_magenta', 'ink_light_magenta', 'ink_yellow', 'ink_light_yellow', 'ink_red', 'ink_blue', 'ink_green', 'ink_orange', 'ink_black']