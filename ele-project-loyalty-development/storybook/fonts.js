import { createGlobalStyle } from 'styled-components'
import MotivaWoff from './assets/fonts/motivasans-regular-webfont.woff'
import MotivaWoff2 from './assets/fonts/motivasans-regular-webfont.woff2'
import MotivaItalicWoff from './assets/fonts/motivasans-regularitalic-webfont.woff'
import MotivaItalicWoff2 from './assets/fonts/motivasans-regularitalic-webfont.woff2'
import MotivaBoldWoff from './assets/fonts/motivasans-bold-webfont.woff'
import MotivaBoldWoff2 from './assets/fonts/motivasans-bold-webfont.woff2'
import MotivaBoldItalicWoff from './assets/fonts/motivasans-bolditalic-webfont.woff'
import MotivaBoldItalicWoff2 from './assets/fonts/motivasans-bolditalic-webfont.woff2'
import MotivaExtraBoldWoff from './assets/fonts/motivasans-extrabold-webfont.woff'
import MotivaExtraBoldWoff2 from './assets/fonts/motivasans-extrabold-webfont.woff2'
import MotivaExtraBoldItalicWoff from './assets/fonts/motivasans-extrabolditalic-webfont.woff'
import MotivaExtraBoldItalicWoff2 from './assets/fonts/motivasans-extrabolditalic-webfont.woff2'
import MotivaMediumWoff from './assets/fonts/motivasans-medium-webfont.woff'
import MotivaMediumWoff2 from './assets/fonts/motivasans-medium-webfont.woff2'
import MotivaMediumItalicWoff from './assets/fonts/motivasans-mediumitalic-webfont.woff'
import MotivaMediumItalicWoff2 from './assets/fonts/motivasans-mediumitalic-webfont.woff2'
import MotivaLightWoff from './assets/fonts/motivasans-light-webfont.woff'
import MotivaLightWoff2 from './assets/fonts/motivasans-light-webfont.woff2'
import MotivaLightItalicWoff from './assets/fonts/motivasans-lightitalic-webfont.woff'
import MotivaLightItalicWoff2 from './assets/fonts/motivasans-lightitalic-webfont.woff2'
import RocketCloudsWoff from './assets/fonts/rocket-clouds.woff'
import RocketCloudsWoff2 from './assets/fonts/rocket-clouds.woff2'
import RocketCloudsItalicWoff from './assets/fonts/rocket-clouds-italic.woff'
import RocketCloudsItalicWoff2 from './assets/fonts/rocket-clouds-italic.woff2'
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
  font-family: 'Motiva-Italic';
  font-display: swap;
  src:
    url(${MotivaItalicWoff2}) format('woff2'),
    url(${MotivaItalicWoff}) format('woff');
}
@font-face {
  font-family: 'Motiva-Light';
  font-display: swap;
  src:
    url(${MotivaLightWoff2}) format('woff2'),
    url(${MotivaLightWoff}) format('woff');
}
@font-face {
  font-family: 'Motiva-Light-Italic';
  font-display: swap;
  src:
    url(${MotivaLightItalicWoff2}) format('woff2'),
    url(${MotivaLightItalicWoff}) format('woff');
}
@font-face {
  font-family: 'Motiva-Medium';
  font-display: swap;
  src:
    url(${MotivaMediumWoff2}) format('woff2'),
    url(${MotivaMediumWoff}) format('woff');
}
@font-face {
  font-family: 'Motiva-Medium-Italic';
  font-display: swap;
  src:
    url(${MotivaMediumItalicWoff2}) format('woff2'),
    url(${MotivaMediumItalicWoff}) format('woff');
}
@font-face {
  font-family: 'Motiva-Bold';
  font-display: swap;
  src:
    url(${MotivaBoldWoff2}) format('woff2'),
    url(${MotivaBoldWoff}) format('woff');
}
@font-face {
  font-family: 'Motiva-Bold-Italic';
  font-display: swap;
  src:
    url(${MotivaBoldItalicWoff2}) format('woff2'),
    url(${MotivaBoldItalicWoff}) format('woff');
}
@font-face {
  font-family: 'Motiva-Extra-Bold';
  font-display: swap;
  src:
    url(${MotivaExtraBoldWoff2}) format('woff2'),
    url(${MotivaExtraBoldWoff}) format('woff');
}
@font-face {
  font-family: 'Motiva-Extra-Bold-Italic';
  font-display: swap;
  src:
    url(${MotivaExtraBoldItalicWoff2}) format('woff2'),
    url(${MotivaExtraBoldItalicWoff}) format('woff');
}
@font-face {
  font-family: 'Rocket-Clouds';
  font-display: swap;
  src:
    url(${RocketCloudsWoff2}) format('woff2'),
    url(${RocketCloudsWoff}) format('woff');
}
@font-face {
  font-family: 'Rocket-Clouds-Italic';
  font-display: swap;
  src:
    url(${RocketCloudsItalicWoff2}) format('woff2'),
    url(${RocketCloudsItalicWoff}) format('woff');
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