import React, { useEffect } from 'react'
import { Table } from '../components/Table/Table'
import { tokens } from '../styles/tokens'
import { TokenBadge, Text, Heading, ColorBox } from '../styles/tokens.styles.js'

export const TokenPalette = ( { paletteName, colors, code } ) => {

  const getComputedValue = (cssVar) => {
    const rootStyles = getComputedStyle(document.documentElement)
    const match = cssVar.match(/var\((--[^)]+)\)/)

    if (!match) return cssVar

    const varName = match[1]
    return rootStyles.getPropertyValue(varName).trim()
  }

  useEffect(() => {
    let table = document.getElementById(Object.keys(colors)[0]).closest('table')
    table.querySelectorAll('td').forEach(cell => {
      cell.style.padding = '3px'
      if(cell.querySelector('.colorBox')) cell.style.backgroundColor = cell.querySelector('.colorBox').getAttribute('color')
      if( Object.keys(colors)[0] == 'color_t_white_100') {
        table.style.backgroundColor = tokens.color_black
        cell.style.color = tokens.color_white
      }
    })

    table.querySelectorAll('th').forEach(cell => {
      cell.style.backgroundColor = tokens.color_gray_100
    })
  }, [colors])

  const rowsData = (colors) => {
    const data = []
    Object.keys(colors).forEach(key => {
      data.push([
        <TokenBadge
          id={ key }
          transparentWhite = {(paletteName == 'Transparent White Palette') ? true : false}
        >{ key }</TokenBadge>,
        <Text>{ getComputedValue(colors[key]) }</Text> ,
        <ColorBox
          className='colorBox'
          color={ colors[key] }
        />,
      ])
    })
    return data
  }

  return (
    <>
      <Heading>{ paletteName }</Heading>
      <Table
        data={{
          headings: [
            {
              title: <Text>Global Token</Text>,
            },
            {
              title: <Text>{code}</Text>,
            },
            {
              title: <Text>Example</Text>,
            },
          ],
          rows: rowsData(colors),
        }}
        height=''
      />
    </>
  )
}
