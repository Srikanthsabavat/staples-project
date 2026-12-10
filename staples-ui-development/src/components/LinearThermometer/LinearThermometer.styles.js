import styled from 'styled-components'

export const LinearText = styled.div`
  width: 100%;
  display: flex;
  flex-direction: row;
  line-height: 16px;
  font-size: 12px;
  letter-spacing: 0.02em;
  justify-content: space-between;
  margin: 8px 0 0 0;
`
export const Label = styled.div`
  display: flex;
  padding-bottom: 5px;
`

export const LinearWrapper = styled.div`
  margin: 12px 0;
  padding: 0;
  width: 100%;
  ${(props) => (props.customCSS ? props.customCSS : '')};
`
export const LinearContainer = styled.div`
  width: 100%;
  display: flex;
  flex-direction: row;
  align-items: center;
`
export const LinearLine = styled.div`
  height: ${(props) => (props.size === 'lg' ? '16px' : '8px')};
  width: 100%;
  display: flex;
  flex-direction: row;
  align-items: flex-start;
`

export const LinearCenter = styled.div`
  position: relative;
  width: 100%;
  min-height: ${(props) => (props.size === 'lg' ? '16px' : '8px')};
`
export const LinearBar = styled.div`
  width: 100%;
  position: absolute;
  background: ${(props) => props.backgroundColor};
  height: ${(props) => (props.size === 'lg' ? '16px' : '8px')};
  border-radius: ${(props) => (props.size === 'lg' ? '8px' : '4px')};
`
export const LinearProgressBar = styled.div`
  background: ${(props) => props.color};
  position: absolute;
  height: ${(props) => (props.size === 'lg' ? '16px' : '8px')};
  border-radius: ${(props) => (props.size === 'lg' ? '8px' : '4px')};
`
export const LinearCompleted = styled.div`
  background: ${(props) => props.color};
`
export const LinearCapText = styled.div`
  font-size: ${(props) => (props.size === 'lg' ? '16px' : '14px')};
  ${(props) => (props.startCapLabel ? 'margin-right: 8px' : 'margin-left: 8px')};
`
