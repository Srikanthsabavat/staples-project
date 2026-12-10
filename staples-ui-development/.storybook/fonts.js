import { createGlobalStyle } from 'styled-components'
import MotivaBlackWoff from './assets/fonts/motivasans-black-webfont.woff'
import MotivaBoldWoff from './assets/fonts/motivasans-bold-webfont.woff'
import MotivaBoldWoff2 from './assets/fonts/motivasans-bold-webfont.woff2'
import MotivaExtraBoldWoff from './assets/fonts/motivasans-extrabold-webfont.woff'
import MotivaExtraBoldWoff2 from './assets/fonts/motivasans-extrabold-webfont.woff2'
import MotivaLightWoff from './assets/fonts/motivasans-light-webfont.woff'
import MotivaLightWoff2 from './assets/fonts/motivasans-light-webfont.woff2'
import MotivaMediumWoff from './assets/fonts/motivasans-medium-webfont.woff'
import MotivaMediumWoff2 from './assets/fonts/motivasans-medium-webfont.woff2'
import MotivaWoff from './assets/fonts/motivasans-regular-webfont.woff'
import MotivaWoff2 from './assets/fonts/motivasans-regular-webfont.woff2'
import TextSecurityDiscEot from './assets/fonts/text-security-disc.eot'
import TextSecurityDiscSvg from './assets/fonts/text-security-disc.svg'
import TextSecurityDiscTtf from './assets/fonts/text-security-disc.ttf'
import TextSecurityDiscWoff from './assets/fonts/text-security-disc.woff'

export const FontStyles = createGlobalStyle`
@font-face {
  font-family: 'Motiva';
  font-display: swap;
  src:
    url(${MotivaWoff2}) format('woff2'),
    url(${MotivaWoff}) format('woff');
}
@font-face {
  font-family: 'Motiva-Black';
  font-display: swap;
  src:
    url(${MotivaBlackWoff}) format('woff');
}
@font-face {
  font-family: 'Motiva-Light';
  font-display: swap;
  src:
    url(${MotivaLightWoff2}) format('woff2'),
    url(${MotivaLightWoff}) format('woff');
}
@font-face {
  font-family: 'Motiva-Medium';
  font-display: swap;
  src:
    url(${MotivaMediumWoff2}) format('woff2'),
    url(${MotivaMediumWoff}) format('woff');
}
@font-face {
  font-family: 'Motiva-Bold';
  font-display: swap;
  src:
    url(${MotivaBoldWoff2}) format('woff2'),
    url(${MotivaBoldWoff}) format('woff');
}
@font-face {
  font-family: 'Motiva-Extra-Bold';
  font-display: swap;
  src:
    url(${MotivaExtraBoldWoff2}) format('woff2'),
    url(${MotivaExtraBoldWoff}) format('woff');
}
@font-face {
  font-family: "text-security-disc";
  src:
    url(${TextSecurityDiscEot}),
    url("${TextSecurityDiscEot}?#iefix") format("embedded-opentype"),
    url(${TextSecurityDiscWoff}) format("woff"),
    url(${TextSecurityDiscTtf}) format("truetype"),
    url("${TextSecurityDiscSvg}#text-security") format("svg");
}`