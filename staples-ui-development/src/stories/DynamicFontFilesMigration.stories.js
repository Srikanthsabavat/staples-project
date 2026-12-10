import React, { useState } from 'react'
import styled from 'styled-components'
import { tokens } from '../styles/tokens'
import { storybookRoutePaths } from './storybookRoutes'

const testSteps = ['A team may begin by selecting a high-priority page and representative viewport, state, and typography.', 'One browser test path begins with the approved Figma comp, then runs SUIAPI.disableDynamicFontFiles(). After the page reloads, SUIAPI.status() can confirm dynamicFontFiles.enabled is false. The current view can be captured as diagnostic context.', 'The same path can then run SUIAPI.enableDynamicFontFiles(). After the page reloads, SUIAPI.status() can confirm dynamicFontFiles.enabled is true and capture the same view.', 'QA, design, or product reviewers can compare the enabled view to the Figma comp. The before-and-after views can help identify what the rollout changed; they do not replace the comp as the approval reference. Useful checks include weight, italics, wrapping, truncation, spacing, and alignment. Browser DevTools can confirm the computed font family, weight, style, and rendered font file.', 'If a difference is found, developers can review the affected code for one-off font-family, weight, style, and Figma-derived typography values. An existing typography or font mixin may express the intended style; custom Sass can retain @include font_base rather than copying a Motiva font stack. Both rollout states can then be retested.', 'When the comparison is finished, SUIAPI.disableDynamicFontFiles() can return the browser to the library default.']

const checklistItems = ['Whether the enabled view aligns with the approved Figma comp; the previous production rendering is useful context rather than an approval baseline.', 'Whether Motiva renders as the intended font.', 'Whether weights and italic styles align with the comp.', 'Whether text wraps, overlaps, clips, or shifts unexpectedly.', 'Whether font loading causes unexpected cumulative layout shift (CLS) as fallback text is replaced.', 'Whether browser-synthesized or interpolated weights look consistent in the representative supported browsers and devices selected by the team.', 'Whether the before-and-after comparison explains a rollout effect while Figma remains the regression reference.', 'Whether the console reports missing fonts, blocked data URLs, CSP issues, or style injection errors.']

const Page = styled.div`
  max-width: 1100px;
  padding: 24px;
  color: ${tokens.color_black};
  line-height: 1.5;
`

const Intro = styled.div`
  max-width: 820px;
  margin-bottom: 24px;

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
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
`

const Panel = styled.div`
  border: 1px solid ${tokens.color_gray_300};
  border-radius: 4px;
  padding: 16px;
  background: ${tokens.color_white};

  h3 {
    margin: 0 0 8px;
  }

  p {
    margin: 0;
  }
`

const Callout = styled.aside`
  border-left: 4px solid ${tokens.color_blue_500};
  background: ${tokens.color_blue_100};
  padding: 12px 16px;
  max-width: 820px;

  h3 {
    margin: 0 0 4px;
  }

  p {
    margin: 4px 0;
  }
`

const Code = styled.code`
  font-family: Consolas, Monaco, monospace;
  font-size: 0.95em;
`

const InlineLink = styled.a`
  color: ${tokens.color_blue_500};
`

const useDragSafeLinkHandlers = () => {
  const [pointerStart, setPointerStart] = useState(null)
  const [isDragging, setIsDragging] = useState(false)

  const handlePointerDown = (event) => {
    setPointerStart({ x: event.clientX, y: event.clientY })
    setIsDragging(false)
  }

  const handlePointerMove = (event) => {
    if (!pointerStart) {
      return
    }

    const movedX = Math.abs(event.clientX - pointerStart.x)
    const movedY = Math.abs(event.clientY - pointerStart.y)

    if (movedX > 6 || movedY > 6) {
      setIsDragging(true)
    }
  }

  const handlePointerUp = () => {
    window.setTimeout(() => {
      setPointerStart(null)
      setIsDragging(false)
    }, 0)
  }

  const handleClick = (event) => {
    if (isDragging) {
      event.preventDefault()
      event.stopPropagation()
    }
  }

  return {
    onClick: handleClick,
    onPointerDown: handlePointerDown,
    onPointerMove: handlePointerMove,
    onPointerUp: handlePointerUp,
  }
}

const DragSafeInlineLink = ({ href, children }) => (
  <InlineLink
    href={href}
    {...useDragSafeLinkHandlers()}
  >
    {children}
  </InlineLink>
)

const CodeBlock = styled.pre`
  margin: 8px 0 0;
  padding: 10px;
  overflow-x: auto;
  border: 1px solid ${tokens.color_gray_300};
  border-radius: 4px;
  background: ${tokens.color_gray_100};
  font-family: Consolas, Monaco, monospace;
  font-size: 13px;
`

const SampleCard = styled.div`
  display: grid;
  gap: 8px;
  padding: 12px;
  border: 1px solid ${tokens.color_gray_300};
  border-radius: 4px;
  background: ${tokens.color_white};
`

const SampleFrame = styled.div`
  width: 180px;
  min-height: 88px;
  padding: 12px;
  border: 1px solid ${tokens.color_gray_300};
  border-radius: 4px;
  background: ${tokens.color_gray_100};
`

const SampleText = styled.div`
  font-family: ${(props) => props.fontFamily || 'Motiva, Helvetica, Arial, sans-serif'};
  font-size: 22px;
  font-weight: ${(props) => props.weight};
  line-height: 26px;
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

export const DynamicFontFilesMigration = () => (
  <Page>
    <h1>
      Dynamic Font Files Migration
    </h1>
    <Intro>
      <p>
        Staples UI is updating how its brand font is delivered. Most pages will look unchanged, but a small number may show differences in text weight, wrapping, alignment, or spacing. This guide helps teams find and resolve those differences before customers see them.
      </p>
      <p>
        Technical background for developers: previously, the supported path was to choose the right Staples UI mixin or typography style. Those APIs set a specific Motiva family, such as
        {' '}
        <Code>
          Motiva-Bold
        </Code>
        {' '}
        or
        {' '}
        <Code>
          Motiva-Medium
        </Code>
        , and each family had its own font file. When apps skipped that path and used plain CSS weights, browsers could synthesize or interpolate the weight instead. With this rollout, base
        {' '}
        <Code>
          Motiva
        </Code>
        {' '}
        can load the intended file from
        <Code>
          font-weight
        </Code>
        {' '}
        and
        <Code>
          font-style
        </Code>
        .
      </p>
      <p>
        Use the
        {' '}
        <DragSafeInlineLink
          href={storybookRoutePaths.staplesUiApi}
        >
          SUIAPI browser helper
        </DragSafeInlineLink>
        {' '}
        to enable or disable the rollout while testing.
      </p>
    </Intro>

    <Callout>
      <h3>
        Why this migration matters
      </h3>
      <p>
        Typography helps people read, scan, and understand a page. This update uses the designed font treatment rather than leaving the browser to approximate it, which makes the experience more consistent with approved designs.
      </p>
      <p>
        Testing during this controlled rollout gives product, QA, and development teams time to catch unusual line breaks or layout changes before release. It also keeps future brand-font changes in the shared design system instead of creating a separate update for every application.
      </p>
    </Callout>

    <Section>
      <h2>
        Example cross-functional review path
      </h2>
      <Grid>
        <Panel>
          <h3>
            Product owners
          </h3>
          <p>
            A product owner might identify the customer flows and screens that matter most, then review the enabled view against the approved Figma comp. Before-and-after views can help explain a change, but do not need to be the approval baseline.
          </p>
        </Panel>
        <Panel>
          <h3>
            QA
          </h3>
          <p>
            A QA path might compare the enabled screen, state, and viewport to the approved Figma comp. Before-and-after views can help investigate a difference such as text that wraps, clips, overlaps, shifts, or no longer aligns with the design. A useful caveat is that browser-synthesized or interpolated font weights can render differently across supported browsers and devices, so teams may choose representative environments when that risk matters.
          </p>
        </Panel>
        <Panel>
          <h3>
            Developers
          </h3>
          <p>
            A development review might enable the rollout for testing, investigate reported differences, and look for one-off font or typography values copied from Figma. Existing typography and font mixins can be used when they express the intended style; custom styling can be updated when a real issue is found. The technical details and code examples are below.
          </p>
        </Panel>
      </Grid>
    </Section>

    <Section>
      <h2>
        Technical background for developers
      </h2>
      <Grid>
        <Panel>
          <h3>
            Old model
          </h3>
          <p>
            Named mixins and typography styles selected families like
            {' '}
            <Code>
              Motiva-Bold
            </Code>
            .
          </p>
        </Panel>
        <Panel>
          <h3>
            New model
          </h3>
          <p>
            Base
            {' '}
            <Code>
              Motiva
            </Code>
            {' '}
            — applied through
            {' '}
            <Code>
              @include font_base
            </Code>
            {' '}
            — can select the file from CSS weight and style.
          </p>
        </Panel>
        <Panel>
          <h3>
            Risk
          </h3>
          <p>
            Real font files can expose text wrapping, spacing, or weight differences. Font loading can also cause a brief cumulative layout shift (CLS) when fallback text is replaced. Existing font-loading performance work should already mitigate that risk, so this is a verification point rather than an expected regression.
          </p>
        </Panel>
      </Grid>
    </Section>

    <Section>
      <h2>
        Technical note: browser test versus production rollout
      </h2>
      <Callout>
        <h3>
          What the SUIAPI test helper does
        </h3>
        <p>
          <Code>
            SUIAPI.enableDynamicFontFiles()
          </Code>
          {' '}
          sets an internal browser cookie and reloads the page. On that client-side reload, Staples UI detects the cookie and temporarily injects weighted and italic
          {' '}
          <Code>
            @font-face
          </Code>
          {' '}
          rules into the document head. Those rules register the individual Motiva files under the base
          {' '}
          <Code>
            Motiva
          </Code>
          {' '}
          family so CSS
          {' '}
          <Code>
            font-weight
          </Code>
          {' '}
          and
          {' '}
          <Code>
            font-style
          </Code>
          {' '}
          can select the intended file for testing.
        </p>
        <h3>
          What the production rollout will do
        </h3>
        <p>
          Production will not depend on a cookie and will not inject font-face rules at runtime. The weighted and italic
          {' '}
          <Code>
            @font-face
          </Code>
          {' '}
          rules will be included in the library&apos;s normal font-face registry, alongside the existing font definitions. Consumers will receive the behavior as part of the regular library styles.
        </p>
        <h3>
          Testing implication
        </h3>
        <p>
          The helper is a client-side comparison tool, not a production API or an SSR simulation. Applications do not need logic that reads this cookie; its purpose is to compare the test path with the approved Figma comp.
        </p>
      </Callout>
    </Section>

    <Section>
      <h2>
        What may need fixing
      </h2>
      <Callout>
        <h3>
          Start with the customer experience
        </h3>
        <p>
          A useful first comparison is the enabled page against the approved Figma comp. A before-and-after view can explain a rollout effect, but it does not decide whether the result is correct. Teams may choose to address differences that create a design mismatch or layout problem. For developers, existing named font mixins should look the same; reviewing the affected code for hard-coded font stacks and one-off Figma-derived typography values can reveal where a shared mixin is a better fit than another raw value.
        </p>
      </Callout>
    </Section>

    <Section>
      <h2>
        Developer implementation examples
      </h2>
      <Grid>
        <Panel>
          <h3>
            Option 1
          </h3>
          <p>
            Existing weighted mixins continue to work. They already selected the intended named Motiva file, so the expected visual result is unchanged before and after this release.
          </p>
          <CodeBlock>
            {`.promoTitle {
  @include font_bold;
}`}
          </CodeBlock>
          <Grid
            style={{ marginTop: 12 }}
          >
            <SampleCard>
              <h3>
                Before release
              </h3>
              <SampleFrame>
                <SampleText
                  fontFamily="Motiva-Bold, Motiva, Helvetica, Arial, sans-serif"
                  weight={700}
                >
                  Save big on office essentials
                </SampleText>
              </SampleFrame>
              <p>
                The named mixin selects Motiva-Bold.
              </p>
            </SampleCard>
            <SampleCard>
              <h3>
                After rollout
              </h3>
              <SampleFrame>
                <SampleText
                  fontFamily="Motiva-Bold, Motiva, Helvetica, Arial, sans-serif"
                  weight={700}
                >
                  Save big on office essentials
                </SampleText>
              </SampleFrame>
              <p>
                The same named file is selected; no visual change is expected.
              </p>
            </SampleCard>
          </Grid>
        </Panel>
        <Panel>
          <h3>
            Option 2
          </h3>
          <p>
            For custom Sass, always start with the base font mixin, then set the intended CSS weight and style. Do not hard-code a Motiva stack: the base mixin keeps your app ready for a future brand-font change. This is the path where rendering may change.
          </p>
          <CodeBlock>
            {`.promoTitle {
  @include font_base;
  font-weight: 700;
}`}
          </CodeBlock>
          <Grid
            style={{ marginTop: 12 }}
          >
            <SampleCard>
              <h3>
                Before release
              </h3>
              <SampleFrame>
                <SampleText
                  fontFamily="Motiva, Helvetica, Arial, sans-serif"
                  weight={700}
                >
                  Save big on office essentials
                </SampleText>
              </SampleFrame>
              <p>
                Illustrative legacy result: the browser uses the base Motiva face at the intended 700 weight instead of the intended 700 file.
              </p>
            </SampleCard>
            <SampleCard>
              <h3>
                After rollout
              </h3>
              <SampleFrame>
                <SampleText
                  fontFamily="Motiva-Bold, Motiva, Helvetica, Arial, sans-serif"
                  weight={700}
                >
                  Save big on office essentials
                </SampleText>
              </SampleFrame>
              <p>
                The intended Motiva 700 file is used, which can change visual weight, wrapping, or spacing.
              </p>
            </SampleCard>
          </Grid>
          <p>
            This is an intentional visual contrast, not a pixel-perfect simulation of every browser. Validate the actual page in both rollout states.
          </p>
        </Panel>
      </Grid>
    </Section>

    <Section>
      <h2>
        Example development and QA review path
      </h2>
      <p>
        One team workflow can have a developer use the browser helper to switch the rollout on and off, while QA compares the enabled view to the approved Figma comp. Before-and-after views can help investigate a rollout effect, and product owners may review that evidence when a difference affects an important customer flow.
      </p>
      <ol>
        {testSteps.map((step) => (
          <li
            key={step}
          >
            {step}
          </li>
        ))}
      </ol>
      <p>
        Console commands:
      </p>
      <p>
        <CopyCommand
          command="SUIAPI.status()"
        />
        {' '}
        <CopyCommand
          command="SUIAPI.enableDynamicFontFiles()"
        />
        {' '}
        <CopyCommand
          command="SUIAPI.disableDynamicFontFiles()"
        />
      </p>
      <p>
        See the
        {' '}
        <DragSafeInlineLink
          href={storybookRoutePaths.staplesUiApi}
        >
          SUIAPI command reference
        </DragSafeInlineLink>
        {' '}
        for the complete helper list.
      </p>
    </Section>

    <Section>
      <h2>
        Possible validation evidence
      </h2>
      <ul>
        {checklistItems.map((item) => (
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
        Possible completion evidence
      </h2>
      <p>
        A team may consider high-priority flows, expected designs with the rollout enabled, and any needed application cleanup as completion evidence.
      </p>
      <p>
        A no-difference before-and-after result can be recorded as useful validation, not a missed migration. Developers working on custom Sass can leave or add
        {' '}
        <Code>
          @include font_base
        </Code>
        {' '}
        so future font changes remain automatic.
      </p>
    </Section>
  </Page>
)

export default {
  component: DynamicFontFilesMigration,
  title: 'Documentation/Migrations/Dynamic Font Files',
  tags: ['!autodocs', 'internal'],
}
