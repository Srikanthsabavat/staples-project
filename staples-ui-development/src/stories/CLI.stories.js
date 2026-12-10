import React from 'react'
import styled from 'styled-components'
import { Page } from '../doc-components'
import { tokens } from '../styles/tokens'
import { Heading, SubHeading, Text } from '../styles/tokens.styles'

const Section = styled.section`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 24px;
  max-width: 920px;
`

const CodeBlock = styled.pre`
  background: ${tokens.color_gray_100};
  border: 1px solid ${tokens.color_border_primary};
  border-radius: 4px;
  color: ${tokens.color_text_primary};
  font-family: Consolas, Monaco, 'Courier New', monospace;
  font-size: 13px;
  line-height: 1.5;
  margin: 8px 0 0;
  overflow-x: auto;
  padding: 12px;
  white-space: pre-wrap;
`

const InlineCode = styled.kbd`
  background: ${tokens.color_gray_100};
  border: 1px solid ${tokens.color_border_primary};
  border-radius: 4px;
  color: ${tokens.color_text_primary};
  font-family: Consolas, Monaco, 'Courier New', monospace;
  font-size: 13px;
  padding: 1px 4px;
`

const WarningBox = styled.aside`
  background: ${tokens.background_danger};
  border: 2px solid ${tokens.color_border_danger};
  border-radius: 4px;
  color: ${tokens.color_text_primary};
  margin: 8px 0 16px;
  padding: 16px;

  strong {
    color: ${tokens.color_text_danger};
    display: block;
    font-size: 16px;
    margin-bottom: 8px;
    text-transform: uppercase;
  }
`

const List = styled.ul`
  margin: 4px 0 0;
  padding-left: 20px;

  li {
    font-size: 14px;
    line-height: 1.5;
    margin-bottom: 6px;
  }
`

const CommandTable = styled.table`
  border-collapse: collapse;
  margin-top: 8px;
  width: 100%;

  th,
  td {
    border: 1px solid ${tokens.color_border_primary};
    font-size: 14px;
    line-height: 1.5;
    padding: 10px;
    text-align: left;
    vertical-align: top;
  }

  th {
    background: ${tokens.color_gray_100};
    font-weight: 700;
  }
`

export const StaplesUICLI = () => (
  <Page>
    <Section>
      <Heading>
        Staples UI CLI
      </Heading>
      <Text>
        Use the Staples UI CLI from a consuming application's package scripts to run supported Staples UI maintenance and migration workflows.
      </Text>
      <WarningBox
        role="alert"
      >
        <strong>
          Experimental migration warning
        </strong>
        Token migration commands are active development tools. Do not add them to consumer package scripts, automate them, or accept their output without manual review. Their behavior and output may change.
      </WarningBox>
    </Section>

    <Section>
      <SubHeading>
        Before you start
      </SubHeading>
      <Text>
        The CLI is available after the application installs a Staples UI version that includes the command. Run commands from the application root so file paths resolve against the consuming project.
      </Text>
    </Section>

    <Section>
      <SubHeading>
        Package script setup
      </SubHeading>
      <Text>
        There are no token migration commands currently approved for consuming application
        {' '}
        <InlineCode>
          package.json
        </InlineCode>
        scripts.
      </Text>
      <CodeBlock>
        {`{
  "scripts": {}
}`}
      </CodeBlock>
    </Section>

    <Section>
      <SubHeading>
        Experimental commands (work in progress)
      </SubHeading>
      <WarningBox
        role="alert"
      >
        <strong>
          Internal testing only
        </strong>
        The commands below are documented so development can continue, but they are not supported consumer workflows.
      </WarningBox>
      <CodeBlock>
        {`sui-cli-tokens-migrate --legacy-variables src
sui-cli-tokens-migrate --fix --legacy-variables src
sui-cli-tokens-migrate --approximate-legacy-variables src
sui-cli-tokens-migrate --fix --approximate-legacy-variables src
sui-cli-tokens-migrate --hard-coded-colors --no-choice src
sui-cli-tokens-migrate --hard-coded-colors --choice src
sui-cli-tokens-migrate --hard-coded-typography --no-choice src
sui-cli-tokens-migrate --hard-coded-typography --choice src
sui-cli-tokens-migrate --hard-coded-elevation --no-choice src
sui-cli-tokens-migrate --hard-coded-elevation --choice src`}
      </CodeBlock>
    </Section>

    <Section>
      <SubHeading>
        Repository migration scripts
      </SubHeading>
      <Text>
        These scripts run the local CLI implementation. They are experimental development tools and are not supported consumer workflows.
      </Text>
      <CodeBlock>
        {`npm run tokens:migrations:legacy-variables
npm run tokens:migrations:legacy-variables:fix
npm run tokens:migrations:approximate-legacy-variables
npm run tokens:migrations:approximate-legacy-variables:fix
npm run tokens:migrations:hard-coded-colors:no-choice
npm run tokens:migrations:hard-coded-colors:choice
npm run tokens:migrations:hard-coded-typography:no-choice
npm run tokens:migrations:hard-coded-typography:choice
npm run tokens:migrations:hard-coded-elevation:no-choice
npm run tokens:migrations:hard-coded-elevation:choice`}
      </CodeBlock>
    </Section>

    <Section>
      <SubHeading>
        Repository fixture scripts (internal only)
      </SubHeading>
      <Text>
        Restore
        {' '}
        <InlineCode>
          scripts/tokens/fixtures/token-migration-test-fixture.js
        </InlineCode>
        ,
        {' '}
        <InlineCode>
          scripts/tokens/fixtures/token-migration-test-fixture.jsx
        </InlineCode>
        , and
        {' '}
        <InlineCode>
          scripts/tokens/fixtures/token-migration-test-fixture.scss
        </InlineCode>
        {' '}
        between fix runs. The legacy fixtures distinguish exact, approximate, same-name, and dynamic mappings. The standard command only applies value-preserving replacements. Approximate replacements use a separate command and require visual review; dynamic lookups retain the legacy fallback because their runtime key cannot be renamed safely.
      </Text>
      <CodeBlock>
        {`npm run tokens:test-fixture:legacy-variables:check
npm run tokens:test-fixture:legacy-variables:migrate
npm run tokens:test-fixture:approximate-legacy-variables:check
npm run tokens:test-fixture:approximate-legacy-variables:migrate
npm run tokens:test-fixture:hard-coded-colors:no-choice
npm run tokens:test-fixture:hard-coded-colors:choice
npm run tokens:test-fixture:hard-coded-typography:no-choice
npm run tokens:test-fixture:hard-coded-typography:choice
npm run tokens:test-fixture:hard-coded-elevation:no-choice
npm run tokens:test-fixture:hard-coded-elevation:choice`}
      </CodeBlock>
    </Section>

    <Section>
      <SubHeading>
        Command reference
      </SubHeading>
      <CommandTable>
        <thead>
          <tr>
            <th>
              Command
            </th>
            <th>
              Purpose
            </th>
            <th>
              When to use
            </th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <InlineCode>
                sui-cli-tokens-migrate --legacy-variables src
              </InlineCode>
            </td>
            <td>
              Reports old color variables with value-preserving token replacements.
            </td>
            <td>
              Work in progress; retain for review and testing only.
            </td>
          </tr>
          <tr>
            <td>
              <InlineCode>
                sui-cli-tokens-migrate --fix --legacy-variables src
              </InlineCode>
            </td>
            <td>
              Rewrites old color variables only when the mapped token preserves the underlying color.
            </td>
            <td>
              Work in progress; do not use for consumer migrations yet.
            </td>
          </tr>
          <tr>
            <td>
              <InlineCode>
                sui-cli-tokens-migrate --approximate-legacy-variables src
              </InlineCode>
            </td>
            <td>
              Reports mapped token replacements that change the underlying legacy color.
            </td>
            <td>
              Work in progress; review each result visually before applying it.
            </td>
          </tr>
          <tr>
            <td>
              <InlineCode>
                sui-cli-tokens-migrate --fix --approximate-legacy-variables src
              </InlineCode>
            </td>
            <td>
              Applies only value-changing legacy color replacements.
            </td>
            <td>
              Work in progress; validate every affected surface visually.
            </td>
          </tr>
          <tr>
            <td>
              <InlineCode>
                sui-cli-tokens-migrate --hard-coded-colors --no-choice src
              </InlineCode>
            </td>
            <td>
              Reports hard-coded color values that match one token.
            </td>
            <td>
              Work in progress; retain for review and testing only.
            </td>
          </tr>
          <tr>
            <td>
              <InlineCode>
                sui-cli-tokens-migrate --hard-coded-colors --choice src
              </InlineCode>
            </td>
            <td>
              Reports hard-coded color values that match multiple tokens.
            </td>
            <td>
              Work in progress; retain for review and testing only.
            </td>
          </tr>
          <tr>
            <td>
              <InlineCode>
                sui-cli-tokens-migrate --hard-coded-typography --no-choice src
              </InlineCode>
            </td>
            <td>
              Reports property-scoped typography values that match one token.
            </td>
            <td>
              Work in progress; internal review only.
            </td>
          </tr>
          <tr>
            <td>
              <InlineCode>
                sui-cli-tokens-migrate --hard-coded-typography --choice src
              </InlineCode>
            </td>
            <td>
              Reports property-scoped typography values that match multiple tokens.
            </td>
            <td>
              Work in progress; internal review only.
            </td>
          </tr>
          <tr>
            <td>
              <InlineCode>
                sui-cli-tokens-migrate --hard-coded-elevation --no-choice src
              </InlineCode>
            </td>
            <td>
              Reports complete box-shadow values that match one elevation token.
            </td>
            <td>
              Work in progress; internal review only.
            </td>
          </tr>
          <tr>
            <td>
              <InlineCode>
                sui-cli-tokens-migrate --hard-coded-elevation --choice src
              </InlineCode>
            </td>
            <td>
              Reports complete box-shadow values that match multiple elevation tokens.
            </td>
            <td>
              Work in progress; internal review only.
            </td>
          </tr>
        </tbody>
      </CommandTable>
    </Section>

    <Section>
      <SubHeading>
        Recommended command workflow
      </SubHeading>
      <List>
        <li>
          Run migration commands only in a local branch with a clean working tree.
        </li>
        <li>
          Run the consuming app's normal lint, test, and visual checks before merging.
        </li>
      </List>
    </Section>

    <Section>
      <SubHeading>
        sui-cli-tokens-migrate details
      </SubHeading>
      <Text>
        Legacy-variable and category-specific raw-value workflows remain documented for development visibility, but they are works in progress and are not ready for consumer use.
      </Text>
      <CommandTable>
        <thead>
          <tr>
            <th>
              Mode
            </th>
            <th>
              From
            </th>
            <th>
              To
            </th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              Hard-coded color no-choice
            </td>
            <td>
              <InlineCode>
                #F47F20
              </InlineCode>
            </td>
            <td>
              <InlineCode>
                ink_orange
              </InlineCode>
            </td>
          </tr>
          <tr>
            <td>
              Hard-coded color choice
            </td>
            <td>
              <InlineCode>
                #C00
              </InlineCode>
            </td>
            <td>
              <InlineCode>
                brand_primary
              </InlineCode>
              ,
              <InlineCode>
                color_red_600
              </InlineCode>
              , or another matching token
            </td>
          </tr>
          <tr>
            <td>
              Legacy color
            </td>
            <td>
              <InlineCode>
                colors.premium_1
              </InlineCode>
            </td>
            <td>
              <InlineCode>
                tokens.brand_dark_premium
              </InlineCode>
            </td>
          </tr>
          <tr>
            <td>
              Legacy color
            </td>
            <td>
              <InlineCode>
                $transparent
              </InlineCode>
            </td>
            <td>
              <InlineCode>
                $color_transparent
              </InlineCode>
            </td>
          </tr>
          <tr>
            <td>
              Legacy color
            </td>
            <td>
              <InlineCode>
                $staples_red
              </InlineCode>
            </td>
            <td>
              <InlineCode>
                $brand_primary
              </InlineCode>
            </td>
          </tr>
          <tr>
            <td>
              Legacy color
            </td>
            <td>
              <InlineCode>
                --sui-link-blue
              </InlineCode>
            </td>
            <td>
              <InlineCode>
                --sui-color-text-link
              </InlineCode>
            </td>
          </tr>
        </tbody>
      </CommandTable>
    </Section>

    <Section>
      <SubHeading>
        Work in progress: hard-coded values
      </SubHeading>
      <Text>
        Raw-value reporting is being separated into color, typography, and elevation categories. These modes are suggestion-only, remain under development, and should not be added to consumer package scripts yet. The output below is illustrative.
      </Text>
      <CodeBlock>
        {`# Example work-in-progress output
src/components/Example/Example.styles.js
  - line 12: hard-coded value #F47F20 matches token ink_orange
  - line 18: hard-coded value #C00 matches multiple tokens: color_red_600, color_text_brand, brand_primary`}
      </CodeBlock>
    </Section>
  </Page>
)

StaplesUICLI.storyName = 'Staples UI CLI'

export default {
  component: StaplesUICLI,
  title: 'Misc',
  tags: ['!autodocs', 'internal'],
}
