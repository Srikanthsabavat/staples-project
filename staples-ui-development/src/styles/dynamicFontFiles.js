import { createGlobalStyle } from 'styled-components'
import {
  MotivaBlackWoff,
  MotivaBlackItalicWoff,
  MotivaBoldWoff,
  MotivaBoldWoff2,
  MotivaBoldItalicWoff,
  MotivaBoldItalicWoff2,
  MotivaExtraBoldWoff,
  MotivaExtraBoldWoff2,
  MotivaExtraBoldItalicWoff,
  MotivaExtraBoldItalicWoff2,
  MotivaLightWoff,
  MotivaLightWoff2,
  MotivaLightItalicWoff,
  MotivaLightItalicWoff2,
  MotivaMediumWoff,
  MotivaMediumWoff2,
  MotivaMediumItalicWoff,
  MotivaMediumItalicWoff2,
  MotivaWoff,
  MotivaWoff2,
  MotivaItalicWoff,
  MotivaItalicWoff2,
} from './dynamicFontFileUrls'

const dynamicFontFilesStyleId = 'sui-dff-style'

export const dynamicFontFilesCss = `
@font-face {
  font-family: 'Motiva';
  font-display: swap;
  font-weight: 300;
  font-style: normal;
  src:
    url(${MotivaLightWoff2}) format('woff2'),
    url(${MotivaLightWoff}) format('woff');
}
@font-face {
  font-family: 'Motiva';
  font-display: swap;
  font-weight: 300;
  font-style: italic;
  src:
    url(${MotivaLightItalicWoff2}) format('woff2'),
    url(${MotivaLightItalicWoff}) format('woff');
}
@font-face {
  font-family: 'Motiva';
  font-display: swap;
  font-weight: 400;
  font-style: normal;
  src:
    url(${MotivaWoff2}) format('woff2'),
    url(${MotivaWoff}) format('woff');
}
@font-face {
  font-family: 'Motiva';
  font-display: swap;
  font-weight: 400;
  font-style: italic;
  src:
    url(${MotivaItalicWoff2}) format('woff2'),
    url(${MotivaItalicWoff}) format('woff');
}
@font-face {
  font-family: 'Motiva';
  font-display: swap;
  font-weight: 500;
  font-style: normal;
  src:
    url(${MotivaMediumWoff2}) format('woff2'),
    url(${MotivaMediumWoff}) format('woff');
}
@font-face {
  font-family: 'Motiva';
  font-display: swap;
  font-weight: 500;
  font-style: italic;
  src:
    url(${MotivaMediumItalicWoff2}) format('woff2'),
    url(${MotivaMediumItalicWoff}) format('woff');
}
@font-face {
  font-family: 'Motiva';
  font-display: swap;
  font-weight: 700;
  font-style: normal;
  src:
    url(${MotivaBoldWoff2}) format('woff2'),
    url(${MotivaBoldWoff}) format('woff');
}
@font-face {
  font-family: 'Motiva';
  font-display: swap;
  font-weight: 700;
  font-style: italic;
  src:
    url(${MotivaBoldItalicWoff2}) format('woff2'),
    url(${MotivaBoldItalicWoff}) format('woff');
}
@font-face {
  font-family: 'Motiva';
  font-display: swap;
  font-weight: 800;
  font-style: normal;
  src:
    url(${MotivaExtraBoldWoff2}) format('woff2'),
    url(${MotivaExtraBoldWoff}) format('woff');
}
@font-face {
  font-family: 'Motiva';
  font-display: swap;
  font-weight: 800;
  font-style: italic;
  src:
    url(${MotivaExtraBoldItalicWoff2}) format('woff2'),
    url(${MotivaExtraBoldItalicWoff}) format('woff');
}
@font-face {
  font-family: 'Motiva';
  font-display: swap;
  font-weight: 900;
  font-style: normal;
  src: url(${MotivaBlackWoff}) format('woff');
}
@font-face {
  font-family: 'Motiva';
  font-display: swap;
  font-weight: 900;
  font-style: italic;
  src: url(${MotivaBlackItalicWoff}) format('woff');
}`

export const DynamicFontFiles = createGlobalStyle`
  ${dynamicFontFilesCss}
`

export const installDynamicFontFiles = () => {
  if (typeof document === 'undefined' || document.getElementById(dynamicFontFilesStyleId)) {
    return
  }

  const target = document.head || document.getElementsByTagName('head')[0]

  if (!target) {
    return
  }

  const style = document.createElement('style')

  style.id = dynamicFontFilesStyleId
  style.appendChild(document.createTextNode(dynamicFontFilesCss))
  target.appendChild(style)
}
