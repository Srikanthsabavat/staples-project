import styled from 'styled-components'
import { typography } from '../../styles/fonts'
import { tokens } from '../../styles/tokens'

export const Container = styled.div`
width: 100%;
display: flex;
flex-direction: column;
${props => props.customCSS ? props.customCSS : ''}`

export const Title = styled.div`
color: ${tokens.color_black};
font-family: ${typography.type.motiva};
font-size: 32px;
line-height: 48px;
text-align: center;
margin-bottom: 40px;
${({ breakpoint }) => (['sm', 'xs', 'md'].includes(breakpoint)) && `
font-size:${typography.size.lg};
line-height: 36px;
`}`

export const Wrapper = styled.div`
display: flex;
width: 100%;
flex-wrap: wrap;
max-width: 960px;
margin: 0 auto;
justify-content: center;
padding-bottom: 10px;
${({ breakpoint }) => breakpoint === 'md' && `
max-width: 760px;
flex-direction: column;
align-items: center;
padding: 15px 0px;
`}

${({ breakpoint }) => breakpoint === 'sm' || breakpoint === 'xs' && `
max-width: 100%;
flex-direction: column;
align-items: center;
padding: 10px 0px;
`}`

export const ImageCarouselWrapper = styled.div`
display: flex;
justify-content: center;
margin-right: 30px;
position: relative;
overflow: hidden; 
width:400px;
height: 400px;
${({ breakpoint }) => breakpoint === 'lg' && `
width:320px;
height: 320px;
`}

${({ breakpoint }) => breakpoint === 'md' && `
order: 1;
margin: 0;
width:410px;
height: 410px;
`}

${({ breakpoint }) => (breakpoint === 'xs' || breakpoint === 'sm') && `
max-width: 471px;
margin: 0 auto;
width: 100%;
order: 1;
margin: 0;
height:auto;
`}

img {
max-width: 100%;
}`

export const ContentWrapper = styled.div`
margin-left: 30px;
width: 400px;
height: 400px;
padding :5px;

${({ breakpoint }) => breakpoint === 'lg' || breakpoint === 'xl' && `
overflow-x: hidden;
overflow-y: auto;
padding :5px;
`}

${({ breakpoint }) => breakpoint === 'lg' && `
width:320px;
height: 320px;
`}
${({ breakpoint }) => breakpoint === 'md' && `
order: 3;
height: auto;
margin: 0;
width:523px;
`}

${({ breakpoint }) => (breakpoint === 'sm' || breakpoint === 'xs') && `
order: 3;
height: auto;
width: auto;
margin: 0;
`}
`
export const HorizontalWrapper = styled.div`
max-width: 936px;
margin: 40px auto;

${({ breakpoint }) => breakpoint === 'lg' && `
max-width: 700px;
`}

${({ breakpoint }) => breakpoint === 'md' && `
order: 2;
max-width: 624px;
margin-bottom: 30px;
height: auto;
`}

${({ breakpoint }) => breakpoint === 'sm' && `
margin-bottom: 30px;
order: 2;
`}

${({ breakpoint }) => breakpoint === 'xs' && `
max-width: 100%;
order: 2;
height: auto;
margin: 35px 0;
`}`

export const Pages = styled.div`
font-size: 12px;
font-weight: 300;
text-align: center;
margin-bottom: 5px;
`
