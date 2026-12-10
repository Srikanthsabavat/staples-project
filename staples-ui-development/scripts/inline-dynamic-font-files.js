const fs = require('fs')
const path = require('path')

const projectRoot = path.resolve(__dirname, '..')
const assetDirectory = path.join(projectRoot, 'src', 'assets')
const outputFile = path.join(projectRoot, 'dist', 'styles', 'dynamicFontFileUrls.js')

const fontFiles = {
  MotivaBlackWoff: 'motivasans-black-webfont.woff',
  MotivaBlackItalicWoff: 'motivasans-blackitalic-webfont.woff',
  MotivaBoldWoff: 'motivasans-bold-webfont.woff',
  MotivaBoldWoff2: 'motivasans-bold-webfont.woff2',
  MotivaBoldItalicWoff: 'motivasans-bolditalic-webfont.woff',
  MotivaBoldItalicWoff2: 'motivasans-bolditalic-webfont.woff2',
  MotivaExtraBoldWoff: 'motivasans-extrabold-webfont.woff',
  MotivaExtraBoldWoff2: 'motivasans-extrabold-webfont.woff2',
  MotivaExtraBoldItalicWoff: 'motivasans-extrabolditalic-webfont.woff',
  MotivaExtraBoldItalicWoff2: 'motivasans-extrabolditalic-webfont.woff2',
  MotivaLightWoff: 'motivasans-light-webfont.woff',
  MotivaLightWoff2: 'motivasans-light-webfont.woff2',
  MotivaLightItalicWoff: 'motivasans-lightitalic-webfont.woff',
  MotivaLightItalicWoff2: 'motivasans-lightitalic-webfont.woff2',
  MotivaMediumWoff: 'motivasans-medium-webfont.woff',
  MotivaMediumWoff2: 'motivasans-medium-webfont.woff2',
  MotivaMediumItalicWoff: 'motivasans-mediumitalic-webfont.woff',
  MotivaMediumItalicWoff2: 'motivasans-mediumitalic-webfont.woff2',
  MotivaWoff: 'motivasans-regular-webfont.woff',
  MotivaWoff2: 'motivasans-regular-webfont.woff2',
  MotivaItalicWoff: 'motivasans-regularitalic-webfont.woff',
  MotivaItalicWoff2: 'motivasans-regularitalic-webfont.woff2',
}

const output = [
  "'use strict'",
  '',
  '// Generated during package build so consumers do not need Webpack font loaders.',
]

Object.entries(fontFiles).forEach(([exportName, fileName]) => {
  const extension = path.extname(fileName).slice(1)
  const contents = fs.readFileSync(path.join(assetDirectory, fileName)).toString('base64')

  output.push(`exports.${exportName} = 'data:font/${extension};base64,${contents}'`)
})

output.push('')
fs.writeFileSync(outputFile, output.join('\n'))
