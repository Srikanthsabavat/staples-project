import React from 'react'
import styled, { createGlobalStyle } from 'styled-components'

const statusTypes = {
  complete: {
    text: 'Ready', // QA and UAT done
    color: '#478140', // Green
  },
  quality: {
    text: 'Needs QA', // Done except quality control
    color: '#F09E00', // Yellow
  },
  dev: {
    text: 'In progress', // May not have req features & needs quality
    color: '#a30000', // Red
  },
}

const StatusPill = createGlobalStyle`
.sbdocs-title:after {
  content: '${props => statusTypes[props.type].text}';
  font-size: 14px;
  padding: 6px 15px;
  font-weight: 700;
  margin: 0 20px;
  border: 2px solid black;
  display: inline-flex;
  border-radius: 25px;
  line-height: 100%;
  vertical-align: top;
  color: ${props => statusTypes[props.type].color};
  border-color: ${props => statusTypes[props.type].color};
`

const ExamplePill = styled.div`
  font-size: 14px;
  padding: 6px 15px;
  font-weight: 700;
  margin: 0 20px;
  border: 2px solid black;
  display: inline-flex;
  border-radius: 25px;
  line-height: 100%;
  vertical-align: top;
  color: ${props => statusTypes[props.type].color};
  border-color: ${props => statusTypes[props.type].color};
`

export const Status = (props) => {
  return (props.info ? <ExamplePill type={props.type}>{statusTypes[props.type].text}</ExamplePill> : <StatusPill type={props.type} />)
}

export const UnitTest = styled.div`
color: ${props => props.type === 'incomplete' ? '#a30000' : props.type === 'failing' ? '#F09E00' : '#478140'}
`
