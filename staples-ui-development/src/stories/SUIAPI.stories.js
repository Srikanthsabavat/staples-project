import React, { useState } from 'react'
import styled from 'styled-components'
import { tokens } from '../styles/tokens'

const statusCommandRows = [
  {
    command: 'SUIAPI.status()',
    arguments: 'none',
    purpose: 'Shows every available SUIAPI feature, its cookie name, and its current browser rollout state.',
  },
]

const dynamicFontCommandRows = [
  {
    command: 'SUIAPI.enableDynamicFontFiles()',
    arguments: 'none',
    purpose: 'Temporarily enables Motiva font loading by weight and style for client-side comparison testing.',
  },
  {
    command: 'SUIAPI.disableDynamicFontFiles()',
    arguments: 'none',
    purpose: 'Returns Motiva font loading behavior to the library default.',
  },
]

const componentStylingReferenceCommandRows = [
  {
    command: 'SUIAPI.enableStyledComponentMigration()',
    arguments: 'none',
    purpose: 'Turns on the component-styling migration test path. Do not use it while this migration work is paused.',
  },
  {
    command: 'SUIAPI.disableStyledComponentMigration()',
    arguments: 'none',
    purpose: 'Turns off a component-styling migration test path that was enabled previously and returns to the standard library behavior.',
  },
]

const Page = styled.div`
  max-width: 1080px;
  padding: 24px;
  color: ${tokens.color_black};
`

const Intro = styled.div`
  max-width: 760px;
  margin: 0 0 24px;
  line-height: 1.5;

  p {
    margin: 0 0 12px;
  }
`

const Section = styled.section`
  margin-top: 32px;
`

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
`

const Cell = styled.td`
  padding: 12px;
  border: 1px solid ${tokens.color_gray_300};
  vertical-align: top;
  line-height: 1.45;
`

const HeaderCell = styled.th`
  padding: 12px;
  border: 1px solid ${tokens.color_gray_300};
  background: ${tokens.color_gray_100};
  text-align: left;
`

const Code = styled.code`
  font-family: Consolas, Monaco, monospace;
  font-size: 0.95em;
`

const CommandButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 8px;
  border: 1px solid ${tokens.color_gray_300};
  border-radius: 4px;
  background: ${tokens.color_white};
  color: ${tokens.color_black};
  cursor: pointer;

  &:hover {
    background: ${tokens.color_gray_100};
  }

  &:focus {
    outline: 1px dashed ${tokens.color_black};
    outline-offset: 3px;
  }
`

const CopyState = styled.span`
  color: ${tokens.color_green_700};
  font-size: 12px;
`

const copyText = (text) => {
  if (navigator?.clipboard?.writeText) {
    return navigator.clipboard.writeText(text)
  }

  const input = document.createElement('textarea')

  input.value = text
  input.setAttribute('readonly', '')
  input.style.position = 'absolute'
  input.style.left = '-9999px'
  document.body.appendChild(input)
  input.select()
  document.execCommand('copy')
  document.body.removeChild(input)

  return Promise.resolve()
}

const CopyCommand = ({ command }) => {
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    copyText(command).then(() => {
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1500)
    })
  }

  return (
    <CommandButton
      type="button"
      onClick={handleCopy}
      title={`Copy ${command}`}
    >
      <Code>
        {command}
      </Code>
      {copied && <CopyState>
        Copied
      </CopyState>}
    </CommandButton>
  )
}

export const StaplesUIAPI = () => {
  return (
    <Page>
      <h1>
        Staples UI API
      </h1>
      <Intro>
        <p>
          SUIAPI is a browser-console helper for engineers and QA validating guarded Staples UI rollout behavior inside consuming applications.
        </p>
        <p>
          Dynamic Font Files is the only active test path. Component styling migration work is paused, so leave the component-styling controls alone until that work resumes.
        </p>
        <p>
          Rollout features are off by default. The status result includes each cookie name for troubleshooting; use the SUIAPI commands instead of setting cookies directly.
        </p>
        <p>
          These commands are browser-only. They are useful for client-side integration testing, but they do not change server-rendered output during SSR unless a consuming application separately wires server-side cookie handling into its render path.
        </p>
      </Intro>

      <Section>
        <h2>
          Check rollout status
        </h2>
        <p>
          Use this command to see every feature&apos;s cookie name and enabled state in your browser before or after a test.
        </p>
        <Table>
          <thead>
            <tr>
              <HeaderCell>
                Command
              </HeaderCell>
              <HeaderCell>
                Arguments
              </HeaderCell>
              <HeaderCell>
                Purpose
              </HeaderCell>
            </tr>
          </thead>
          <tbody>
            {statusCommandRows.map((row) => (
              <tr
                key={row.command}
              >
                <Cell>
                  <CopyCommand
                    command={row.command}
                  />
                </Cell>
                <Cell>
                  <Code>
                    {row.arguments}
                  </Code>
                </Cell>
                <Cell>
                  {row.purpose}
                </Cell>
              </tr>
            ))}
          </tbody>
        </Table>
      </Section>

      <Section>
        <h2>
          Dynamic Font Files: active test API
        </h2>
        <p>
          <Code>
            SUIAPI.enableDynamicFontFiles()
          </Code>
          {' '}
          is a browser test mechanism. It sets an internal cookie and reloads the page; on that client-side reload, Staples UI detects the cookie and temporarily injects weighted and italic
          {' '}
          <Code>
            @font-face
          </Code>
          {' '}
          rules into the document head. Those rules register individual Motiva files under the base
          {' '}
          <Code>
            Motiva
          </Code>
          {' '}
          family so CSS weight and style can select the intended file.
        </p>
        <p>
          The production rollout will not depend on this cookie or inject font-face rules at runtime. Its weighted and italic
          {' '}
          <Code>
            @font-face
          </Code>
          {' '}
          definitions will be included in the library&apos;s normal font-face registry with the existing font definitions. The browser helper is therefore useful for a client-side comparison, not as a production API or an SSR simulation.
        </p>
      </Section>

      <Section>
        <h2>
          Dynamic Font Files command reference
        </h2>
        <Table>
          <thead>
            <tr>
              <HeaderCell>
                Command
              </HeaderCell>
              <HeaderCell>
                Arguments
              </HeaderCell>
              <HeaderCell>
                Purpose
              </HeaderCell>
            </tr>
          </thead>
          <tbody>
            {dynamicFontCommandRows.map((row) => (
              <tr
                key={row.command}
              >
                <Cell>
                  <CopyCommand
                    command={row.command}
                  />
                </Cell>
                <Cell>
                  <Code>
                    {row.arguments}
                  </Code>
                </Cell>
                <Cell>
                  {row.purpose}
                </Cell>
              </tr>
            ))}
          </tbody>
        </Table>
      </Section>

      <Section>
        <h2>
          Component styling commands (not currently in use)
        </h2>
        <p>
          These controls are kept here for future reference. The styled-components migration is not being worked on right now, so the existing component styling remains the supported path and there is nothing for consuming teams to test.
        </p>
        <Table>
          <thead>
            <tr>
              <HeaderCell>
                Command
              </HeaderCell>
              <HeaderCell>
                Arguments
              </HeaderCell>
              <HeaderCell>
                Purpose
              </HeaderCell>
            </tr>
          </thead>
          <tbody>
            {componentStylingReferenceCommandRows.map((row) => (
              <tr
                key={row.command}
              >
                <Cell>
                  <CopyCommand
                    command={row.command}
                  />
                </Cell>
                <Cell>
                  <Code>
                    {row.arguments}
                  </Code>
                </Cell>
                <Cell>
                  {row.purpose}
                </Cell>
              </tr>
            ))}
          </tbody>
        </Table>
      </Section>
    </Page>
  )
}

StaplesUIAPI.storyName = 'Staples UI API'

export default {
  component: StaplesUIAPI,
  title: 'Misc',
  tags: ['!autodocs', 'internal'],
}
