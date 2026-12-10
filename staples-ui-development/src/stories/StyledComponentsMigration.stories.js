import React from 'react'
import styled from 'styled-components'
import { tokens } from '../styles/tokens'

const migrationSteps = ['Keep the existing styled-components path available while the component is under rollout.', 'Move stable component styles into SCSS or CSS Modules.', 'Represent finite variants and states with class names, semantic attributes, or data attributes.', 'Pass truly dynamic values through CSS variables instead of broad inline style objects.', 'Preserve customCSS through the scoped custom CSS utility when the public API still supports it.', 'Add focused tests for the migrated path, fallback path, and customCSS behavior before flipping defaults.']

const blockers = ['Many components expose customCSS as a public escape hatch, including nested selectors and media query patterns that inline styles cannot preserve.', 'Edge IE mode support means CSS custom properties cannot be the only runtime token or theming path yet.', 'Some consumers still depend on styled-components behavior for theme access, selector scoping, and raw custom CSS strings.', 'The migration has to preserve DOM structure, refs, accessibility behavior, and className passthrough while changing the styling engine.']

const signOffItems = ['The migrated path visually matches the styled-components fallback.', 'customCSS is scoped, cleaned up on unmount, and never passed through as a DOM attribute.', 'Finite style props are represented with stable classes or data attributes.', 'Dynamic values preserve existing units and valid CSS strings.', 'Storybook examples and focused tests cover both rollout states.', 'The fallback can be removed without losing IE mode or customCSS compatibility.']

const Page = styled.div`
  color: ${tokens.color_text_primary};
  line-height: 1.5;
  max-width: 1100px;
  padding: 24px;
`

const Intro = styled.div`
  margin-bottom: 24px;
  max-width: 860px;

  p {
    margin: 0 0 12px;
  }
`

const Section = styled.section`
  margin-top: 24px;
`

const Grid = styled.div`
  display: grid;
  gap: 16px;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
`

const Panel = styled.div`
  background: ${tokens.background_primary};
  border: 1px solid ${tokens.color_border_primary};
  border-radius: 4px;
  padding: 16px;

  h3 {
    margin: 0 0 8px;
  }

  p {
    margin: 0;
  }
`

const Callout = styled.div`
  background: ${tokens.background_subtle};
  border-left: 4px solid ${tokens.color_border_focus};
  max-width: 860px;
  padding: 12px 16px;
`

const Code = styled.code`
  background: ${tokens.color_gray_100};
  border: 1px solid ${tokens.color_border_primary};
  border-radius: 4px;
  font-family: Consolas, Monaco, monospace;
  font-size: 0.95em;
  padding: 1px 4px;
`

const CodeBlock = styled.pre`
  background: ${tokens.color_gray_100};
  border: 1px solid ${tokens.color_border_primary};
  border-radius: 4px;
  font-family: Consolas, Monaco, monospace;
  font-size: 13px;
  margin: 8px 0 0;
  overflow-x: auto;
  padding: 12px;
  white-space: pre-wrap;
`

export const StyledComponentsMigration = () => (
  <Page>
    <h1>
      Styled-Components Migration
    </h1>
    <Intro>
      <p>
        The styled-components migration is postponed. Staples UI continues to use the existing component styling, and consuming teams should not enable or test a migration rollout.
      </p>
      <p>
        This page records the planned technical direction for when the work resumes. It is not an active migration guide or a current testing plan.
      </p>
      <p>
        When work resumes, the migration will need to preserve the public styling API, especially
        {' '}
        <Code>
          customCSS
        </Code>
        , while the library still supports Edge IE mode and consumers that rely on the old behavior.
      </p>
    </Intro>

    <Section>
      <h2>
        Planned direction
      </h2>
      <Grid>
        <Panel>
          <h3>
            Old model
          </h3>
          <p>
            React props flow into styled-components, which generate runtime CSS and can interpolate raw
            <Code>
              {' '}
              customCSS
            </Code>
            {' '}
            strings.
          </p>
        </Panel>
        <Panel>
          <h3>
            New model
          </h3>
          <p>
            React selects state and variants. CSS owns visual rules. Tokens provide values. Dynamic values use CSS variables where supported, with raw token values still available for IE mode.
          </p>
        </Panel>
        <Panel>
          <h3>
            Rollout model
          </h3>
          <p>
            Higher-risk components can keep a styled-components fallback behind
            {' '}
            <Code>
              sui-scm
            </Code>
            {' '}
            until the migrated path is validated.
          </p>
        </Panel>
      </Grid>
    </Section>

    <Section>
      <h2>
        Why the work is postponed
      </h2>
      <Callout>
        No consumer testing is needed while this work is postponed. The compatibility constraints below need a tested path before a future rollout can begin. Components with
        {' '}
        <Code>
          customCSS
        </Code>
        , theme-object reads, or IE mode constraints need a tested compatibility path before the fallback can be removed.
      </Callout>
      <ul>
        {blockers.map((item) => (
          <li
            key={item}
          >
            {item}
          </li>
        ))}
      </ul>
    </Section>

    <Section>
      <h2>
        Reference architecture for a future migration
      </h2>
      <Grid>
        <Panel>
          <h3>
            Component output
          </h3>
          <CodeBlock>
            {`if (useMigratedStyles) {
  return (
    <div
      className={styles.component}
      data-state={isOpen ? 'open' : 'closed'}
      data-sui
    />
  )
}

return (
  <StyledComponent
    customCSS={customCSS}
    data-sui
  />
)`}
          </CodeBlock>
        </Panel>
        <Panel>
          <h3>
            CSS ownership
          </h3>
          <CodeBlock>
            {`.component {
  color: var(--sui-color-text-primary);
}

.component[data-state='open'] {
  display: block;
}`}
          </CodeBlock>
        </Panel>
        <Panel>
          <h3>
            customCSS bridge
          </h3>
          <CodeBlock>
            {`const customClassName = useScopedCustomCSS(
  styles.component,
  customCSS
)`}
          </CodeBlock>
        </Panel>
      </Grid>
    </Section>

    <Section>
      <h2>
        Future migration workflow
      </h2>
      <ol>
        {migrationSteps.map((step) => (
          <li
            key={step}
          >
            {step}
          </li>
        ))}
      </ol>
    </Section>

    <Section>
      <h2>
        Testing status
      </h2>
      <Grid>
        <Panel>
          <h3>
            Do not test this rollout
          </h3>
          <p>
            Keep the existing styled-components behavior in place. The SUIAPI component-styling controls are not part of the current consumer test plan.
          </p>
        </Panel>
      </Grid>
    </Section>

    <Section>
      <h2>
        Future completion criteria
      </h2>
      <ul>
        {signOffItems.map((item) => (
          <li
            key={item}
          >
            {item}
          </li>
        ))}
      </ul>
    </Section>
  </Page>
)

export default {
  component: StyledComponentsMigration,
  title: 'Documentation/Migrations/Styled Components',
  tags: ['!autodocs', 'internal'],
}
