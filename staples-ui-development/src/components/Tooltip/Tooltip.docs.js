/* eslint-disable react/jsx-first-prop-new-line, react/jsx-max-props-per-line, react/jsx-one-expression-per-line */
import React, { useMemo, useState } from 'react'
import styled from 'styled-components'
import { tokens } from '../../styles/tokens'

const AccessibilityDoc = styled.div`
  color: ${tokens.color_text_primary};
  line-height: 1.55;
  max-width: 960px;

  h2,
  h3,
  h4,
  p {
    margin-top: 0;
  }

  h2 {
    font-size: 30px;
    line-height: 1.2;
    margin-bottom: 12px;
  }

  h3 {
    font-size: 20px;
    line-height: 1.3;
    margin-bottom: 12px;
  }

  h4 {
    font-size: 17px;
    line-height: 1.35;
    margin-bottom: 8px;
  }

  a {
    color: ${tokens.color_text_link};
  }

  a:focus-visible,
  select:focus-visible,
  summary:focus-visible {
    outline: 3px solid ${tokens.color_blue_600};
    outline-offset: 2px;
  }

  code {
    background: ${tokens.color_gray_100};
    border-radius: 3px;
    padding: 1px 4px;
  }
`

const PageHeader = styled.header`
  border-bottom: 1px solid ${tokens.color_border_primary};
  margin-bottom: 24px;
  padding-bottom: 20px;
`

const Eyebrow = styled.p`
  color: ${tokens.color_blue_800};
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.08em;
  margin-bottom: 8px;
  text-transform: uppercase;
`

const Lead = styled.p`
  color: ${tokens.color_gray_600};
  font-size: 16px;
  margin-bottom: 0;
  max-width: 760px;
`

const TargetPanel = styled.fieldset`
  background: ${tokens.color_gray_100};
  border: 1px solid ${tokens.color_border_primary};
  border-radius: 8px;
  margin: 0;
  padding: 18px;

  > p {
    color: ${tokens.color_gray_600};
    font-size: 13px;
    margin: 12px 0 0;
  }
`

const TargetLegend = styled.legend`
  font-size: 16px;
  font-weight: 700;
  padding: 0 6px;
`

const TargetControls = styled.div`
  align-items: end;
  display: grid;
  gap: 14px;
  grid-template-columns: minmax(150px, 190px) minmax(150px, 190px) minmax(260px, 1fr);

  @media (max-width: 760px) {
    grid-template-columns: 1fr;
  }
`

const ControlField = styled.label`
  display: grid;
  font-size: 13px;
  font-weight: 700;
  gap: 5px;

  select {
    background: ${tokens.background_primary};
    border: 1px solid ${tokens.color_gray_500};
    border-radius: 4px;
    color: ${tokens.color_text_primary};
    font: inherit;
    min-height: 40px;
    padding: 7px 32px 7px 10px;
  }
`

const TargetSummary = styled.output`
  background: ${tokens.background_primary};
  border-left: 4px solid ${tokens.color_blue_600};
  min-height: 40px;
  padding: 9px 12px;

  strong,
  span {
    display: block;
  }

  span {
    color: ${tokens.color_gray_600};
    font-size: 13px;
  }
`

const ScopeNote = styled.aside`
  border-left: 3px solid ${tokens.color_gray_500};
  color: ${tokens.color_gray_600};
  font-size: 13px;
  margin-top: 12px;
  padding: 4px 12px;

  p {
    margin-bottom: 0;
  }
`

const Section = styled.section`
  margin-top: 32px;
`

const SectionIntro = styled.p`
  color: ${tokens.color_gray_600};
  margin-bottom: 16px;
  max-width: 820px;
`

const RequiredList = styled.ul`
  display: grid;
  gap: 8px 28px;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  margin: 0;
  padding-left: 22px;

  @media (max-width: 680px) {
    grid-template-columns: 1fr;
  }
`

const InlineNote = styled.p`
  background: ${tokens.color_gray_100};
  border-left: 3px solid ${tokens.color_blue_600};
  margin: 18px 0 0;
  padding: 10px 12px;
`

const CriteriaHeader = styled.div`
  align-items: baseline;
  display: flex;
  flex-wrap: wrap;
  gap: 8px 12px;

  h3 {
    margin-bottom: 0;
  }
`

const CriteriaCount = styled.span`
  color: ${tokens.color_gray_600};
  font-size: 13px;
`

const CriteriaToolbar = styled.div`
  align-items: end;
  background: ${tokens.color_gray_100};
  border: 1px solid ${tokens.color_border_primary};
  border-radius: 6px;
  display: grid;
  gap: 12px;
  grid-template-columns: minmax(260px, 320px) max-content;
  justify-content: start;
  margin-top: 16px;
  padding: 16px;

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
  }
`

const ReviewFilter = styled.label`
  display: grid;
  font-size: 13px;
  font-weight: 700;
  gap: 5px;

  select {
    background: ${tokens.background_primary};
    border: 1px solid ${tokens.color_gray_500};
    border-radius: 4px;
    color: ${tokens.color_text_primary};
    font: inherit;
    min-height: 40px;
    padding: 7px 32px 7px 10px;
  }
`

const ResultsSummary = styled.output`
  align-items: center;
  color: ${tokens.color_gray_600};
  display: flex;
  font-size: 13px;
  min-height: 40px;
`

const PrincipleSection = styled.section`
  margin-top: 32px;
`

const PrincipleHeading = styled.div`
  align-items: baseline;
  display: flex;
  gap: 10px;
  margin-bottom: 12px;

  h4 {
    font-size: 17px;
    margin-bottom: 0;
  }

  span {
    color: ${tokens.color_gray_600};
    font-size: 12px;
  }
`

const CriterionColumns = styled.div`
  background: ${tokens.color_gray_100};
  border-radius: 6px;
  color: ${tokens.color_gray_600};
  display: grid;
  font-size: 11px;
  font-weight: 700;
  gap: 16px;
  grid-template-columns: 12px minmax(260px, 1fr) 132px 220px;
  letter-spacing: 0.03em;
  margin-bottom: 8px;
  padding: 8px 16px;
  text-transform: uppercase;

  span:last-child {
    padding-left: 12px;
  }

  @media (max-width: 700px) {
    display: none;
  }
`

const CriterionDetails = styled.details`
  background: ${tokens.background_primary};
  border: 1px solid ${tokens.color_border_primary};
  border-radius: 6px;
  overflow: hidden;

  & + & {
    margin-top: 8px;
  }

  &[open] {
    border-color: ${tokens.color_gray_500};
  }

  summary {
    align-items: center;
    cursor: pointer;
    display: grid;
    gap: 8px 16px;
    grid-template-columns: 12px minmax(260px, 1fr) 132px 220px;
    list-style: none;
    padding: 16px;
  }

  summary::-webkit-details-marker {
    display: none;
  }

  summary::before {
    color: ${tokens.color_gray_600};
    content: '›';
    font-size: 20px;
    line-height: 1;
    transform: rotate(0deg);
  }

  &[open] summary::before {
    transform: rotate(90deg);
  }

  summary:hover {
    background: ${tokens.color_gray_100};
  }

  &[open] summary {
    background: ${tokens.color_gray_100};
    border-bottom: 1px solid ${tokens.color_border_primary};
  }

  @media (max-width: 700px) {
    summary {
      align-items: start;
      gap: 8px 16px;
      grid-template-columns: 12px minmax(100px, 1fr) minmax(145px, 1fr);
    }
  }
`

const CriterionTitle = styled.span`
  font-weight: 700;

  @media (max-width: 700px) {
    grid-column: 2 / -1;
  }
`

const CriterionMetadata = styled.span`
  color: ${tokens.color_gray_600};
  display: grid;
  font-size: 12px;
  line-height: 1.35;

  strong {
    color: ${tokens.color_text_primary};
    font-size: 13px;
  }

  @media (max-width: 700px) {
    grid-column: 2;
  }
`

const Responsibility = styled.span`
  border-left: 3px solid
    ${({ $status }) =>
      ({
        supported: tokens.color_green_800,
        integration: tokens.color_blue_600,
        manual: tokens.color_yellow_800,
        notApplicable: tokens.color_gray_500,
      })[$status]};
  color: ${tokens.color_text_primary};
  font-size: 12px;
  font-weight: 700;
  line-height: 1.35;
  padding-left: 9px;
  white-space: nowrap;

  @media (max-width: 700px) {
    grid-column: 3;
    white-space: normal;
  }
`

const EmptyCriteria = styled.p`
  background: ${tokens.color_gray_100};
  border: 1px solid ${tokens.color_border_primary};
  border-radius: 6px;
  margin-top: 20px;
  padding: 16px;
`

const CriterionBody = styled.div`
  background: ${tokens.background_primary};
  display: grid;
  gap: 20px 28px;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  padding: 20px 20px 20px 44px;

  p {
    margin-bottom: 0;
  }

  strong {
    display: block;
    font-size: 12px;
    margin-bottom: 4px;
    text-transform: uppercase;
  }

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
    padding-left: 16px;
  }
`

const Assessment = styled.div`
  padding-left: 0;
`

const SourceLink = styled.a`
  font-size: 13px;
  font-weight: 700;
  grid-column: 1 / -1;
  margin-top: 2px;
`

const Disclosure = styled.details`
  border: 1px solid ${tokens.color_border_primary};
  border-radius: 8px;
  margin-top: 16px;

  > summary {
    cursor: pointer;
    font-size: 16px;
    font-weight: 700;
    padding: 14px 16px;
  }

  > div {
    border-top: 1px solid ${tokens.color_border_primary};
    padding: 16px;
  }

  ul,
  ol {
    margin: 8px 0 0;
    padding-left: 20px;
  }

  li + li {
    margin-top: 6px;
  }
`

const VerificationGroups = styled.div`
  display: grid;
  gap: 20px 28px;
  grid-template-columns: repeat(2, minmax(0, 1fr));

  h4 {
    font-size: 15px;
  }

  @media (max-width: 680px) {
    grid-template-columns: 1fr;
  }
`

const ReferenceList = styled.ul`
  margin: 0;
  padding-left: 20px;

  li {
    break-inside: avoid;
    margin-bottom: 8px;
  }
`

const statusMeta = {
  supported: {
    label: 'Component support',
    description: 'The default component pattern provides direct support.',
  },
  integration: {
    label: 'Consumer responsibility',
    description: 'The consuming page, trigger, content, or theme determines the result.',
  },
  manual: {
    label: 'Manual verification',
    description: 'Behavior must be verified with assistive technology or layout conditions.',
  },
  notApplicable: {
    label: 'Not applicable',
    description: 'The criterion does not apply to the supported Tooltip interaction.',
  },
}

const reviewStatuses = ['integration', 'manual', 'supported', 'notApplicable']

const criteria = [
  { version: '2.0', level: 'A', criterion: '1.3.1 Info and Relationships', slug: 'info-and-relationships', requirement: 'Relationships and meaning conveyed visually must also be available programmatically.', status: 'supported', assessment: 'Plain content uses the tooltip role and describes its trigger. Interactive content uses a named non-modal dialog connected through aria-controls and aria-haspopup.' },
  { version: '2.0', level: 'A', criterion: '1.4.1 Use of Color', slug: 'use-of-color', requirement: 'Color must not be the only visual means of conveying information or identifying an action.', status: 'integration', assessment: 'Consumers must ensure links and other meaning are identifiable without relying only on tooltip colors.' },
  { version: '2.0', level: 'A', criterion: '2.1.1 Keyboard', slug: 'keyboard', requirement: 'All functionality must be operable through a keyboard interface.', status: 'supported', assessment: 'Keyboard focus opens the tooltip. Standard keyboard interaction and exit behavior are supported.' },
  { version: '2.0', level: 'A', criterion: '2.1.2 No Keyboard Trap', slug: 'no-keyboard-trap', requirement: 'Keyboard focus must be able to leave a component.', status: 'supported', assessment: 'Focus can move away from the trigger and through linked content when legacy interactive content is supplied.' },
  { version: '2.0', level: 'A', criterion: '2.4.3 Focus Order', slug: 'focus-order', requirement: 'Sequential focus must preserve meaning and operability.', status: 'supported', assessment: 'The supported order is trigger, any legacy interactive content, then the next page control.' },
  { version: '2.0', level: 'A', criterion: '2.4.4 Link Purpose (In Context)', slug: 'link-purpose-in-context', requirement: 'The purpose of each link must be determinable from its text and context.', status: 'integration', assessment: 'Consumers remain responsible for descriptive link text. Prefer Popover when links are required.' },
  { version: '2.0', level: 'A', criterion: '3.2.1 On Focus', slug: 'on-focus', requirement: 'Receiving focus must not unexpectedly change context.', status: 'supported', assessment: 'Focus reveals supplementary content without submitting, navigating, or moving focus.' },
  { version: '2.0', level: 'A', criterion: '4.1.2 Name, Role, Value', slug: 'name-role-value', requirement: 'Controls must expose programmatically determinable names, roles, states, and values.', status: 'supported', assessment: 'Visible trigger text is preserved as the name; icon-only triggers need a meaningful ariaLabel. Plain help uses the tooltip role and aria-describedby; interactive content uses a named non-modal dialog and trigger popup relationships.' },
  { version: '2.0', level: 'AA', criterion: '1.4.3 Contrast (Minimum)', slug: 'contrast-minimum', requirement: 'Text must meet the applicable minimum contrast ratio.', status: 'integration', assessment: 'Verify every background, text, link, and customCSS combination used by the consuming application.' },
  { version: '2.0', level: 'AA', criterion: '1.4.4 Resize Text', slug: 'resize-text', requirement: 'Text must remain readable and usable when resized up to 200 percent.', status: 'manual', assessment: 'Verify wrapping, placement, clipping, and access to the full tooltip at increased text size.' },
  { version: '2.0', level: 'AA', criterion: '2.4.7 Focus Visible', slug: 'focus-visible', requirement: 'Keyboard focus must have a visible indicator.', status: 'integration', assessment: 'Consumers must preserve a visible focus indicator on custom triggers and any focusable popup content.' },
  { version: '2.0', level: 'AAA', criterion: '1.4.6 Contrast (Enhanced)', slug: 'contrast-enhanced', requirement: 'Text must meet the stricter enhanced contrast ratio.', status: 'integration', assessment: 'Enhanced contrast depends on the selected theme, custom colors, and content styling.' },
  { version: '2.0', level: 'AAA', criterion: '2.1.3 Keyboard (No Exception)', slug: 'keyboard-no-exception', requirement: 'All functionality must be operable through a keyboard with no exception.', status: 'supported', assessment: 'The supported Tooltip interaction does not require pointer-only input.' },
  { version: '2.0', level: 'AAA', criterion: '2.2.3 No Timing', slug: 'no-timing', requirement: 'The interaction must not require a time limit for completion.', status: 'supported', assessment: 'Focus-opened content remains available while focus is within the trigger or popup; animation does not impose a reading deadline.' },
  { version: '2.0', level: 'AAA', criterion: '2.4.9 Link Purpose (Link Only)', slug: 'link-purpose-link-only', requirement: 'A mechanism must identify each link purpose from link text alone.', status: 'integration', assessment: 'Consumers must supply descriptive link text when maintaining legacy interactive tooltip content.' },
  { version: '2.1', level: 'A', criterion: '2.1.4 Character Key Shortcuts', slug: 'character-key-shortcuts', requirement: 'Single-character shortcuts must be avoidable or remappable.', status: 'notApplicable', assessment: 'Tooltip uses standard focus, Enter, Space, Tab, and Escape behavior rather than character-key shortcuts.' },
  { version: '2.1', level: 'A', criterion: '2.5.3 Label in Name', slug: 'label-in-name', requirement: 'The accessible name must contain the visible label for voice input compatibility.', status: 'supported', assessment: 'Visible trigger text remains the accessible name; ariaLabel supplies a name only for icon-only triggers.' },
  { version: '2.1', level: 'AA', criterion: '1.3.5 Identify Input Purpose', slug: 'identify-input-purpose', requirement: 'Input purpose must be programmatically identifiable where the criterion applies.', status: 'integration', assessment: 'When an input is the trigger, the input itself must expose its purpose; the tooltip does not replace that requirement.' },
  { version: '2.1', level: 'AA', criterion: '1.4.10 Reflow', slug: 'reflow', requirement: 'Content must remain usable without two-dimensional scrolling at the required viewport sizes.', status: 'manual', assessment: 'Verify floating placement and full content access at 400 percent zoom and narrow viewport widths.' },
  { version: '2.1', level: 'AA', criterion: '1.4.11 Non-text Contrast', slug: 'non-text-contrast', requirement: 'Required component boundaries and focus indicators must have sufficient contrast.', status: 'integration', assessment: 'Review the trigger, caret, boundary, and focus indicator in every supported theme.' },
  { version: '2.1', level: 'AA', criterion: '1.4.12 Text Spacing', slug: 'text-spacing', requirement: 'Content must remain usable when specified text-spacing overrides are applied.', status: 'manual', assessment: 'Verify the full tooltip with increased line, paragraph, letter, and word spacing.' },
  { version: '2.1', level: 'AA', criterion: '1.4.13 Content on Hover or Focus', slug: 'content-on-hover-or-focus', requirement: 'Additional hover/focus content must be dismissible, hoverable, and persistent.', status: 'manual', assessment: 'The implementation supports focus, pointer entry, persistence, and Escape dismissal. Verify placement and overlap in the consuming layout.' },
  { version: '2.1', level: 'AAA', criterion: '2.5.5 Target Size (Enhanced)', slug: 'target-size-enhanced', requirement: 'Pointer targets must meet the enhanced target-size requirement or an exception.', status: 'integration', assessment: 'The consumer controls the size of the supplied trigger and any legacy interactive content.' },
  { version: '2.1', level: 'AAA', criterion: '2.5.6 Concurrent Input Mechanisms', slug: 'concurrent-input-mechanisms', requirement: 'Content must not restrict the input methods users can switch between.', status: 'supported', assessment: 'The default interaction supports pointer hover and keyboard focus without locking users to one input method.' },
  { version: '2.2', level: 'A', criterion: '3.2.6 Consistent Help', slug: 'consistent-help', requirement: 'Repeated help mechanisms must appear in a consistent relative order.', status: 'integration', assessment: 'The consuming product determines placement and ordering of repeated help triggers across pages.' },
  { version: '2.2', level: 'AA', criterion: '2.4.11 Focus Not Obscured (Minimum)', slug: 'focus-not-obscured-minimum', requirement: 'A focused component must not be entirely hidden by author-created content.', status: 'manual', assessment: 'Test tooltip placement with viewport edges, sticky regions, and other overlays in the consuming layout.' },
  { version: '2.2', level: 'AA', criterion: '2.5.8 Target Size (Minimum)', slug: 'target-size-minimum', requirement: 'Pointer targets must meet the minimum target-size requirement or an exception.', status: 'integration', assessment: 'The consumer controls the size and spacing of the supplied trigger and any legacy interactive content.' },
  { version: '2.2', level: 'AAA', criterion: '2.4.12 Focus Not Obscured (Enhanced)', slug: 'focus-not-obscured-enhanced', requirement: 'No part of a focused component may be hidden by author-created content.', status: 'manual', assessment: 'Verify the trigger and any focused popup content remain fully visible in the complete page layout.' },
  { version: '2.2', level: 'AAA', criterion: '2.4.13 Focus Appearance', slug: 'focus-appearance', requirement: 'Focus indicators must meet the enhanced size and contrast requirements.', status: 'integration', assessment: 'The component preserves focus behavior, while the consuming trigger and content determine focus styling.' },
]

const levels = ['A', 'AA', 'AAA']
const targetVersions = ['2.1', '2.2']
const criterionVersions = ['2.0', '2.1', '2.2']
const levelRank = { A: 0, AA: 1, AAA: 2 }
const versionRank = { '2.0': 0, 2.1: 1, 2.2: 2 }
const principles = [
  { id: '1', name: 'Perceivable' },
  { id: '2', name: 'Operable' },
  { id: '3', name: 'Understandable' },
  { id: '4', name: 'Robust' },
]
const getCriterionUrl = ({ slug }) => `https://www.w3.org/WAI/WCAG22/Understanding/${slug}.html`

export const TooltipAccessibility = () => {
  const [selectedVersion, setSelectedVersion] = useState('2.2')
  const [selectedLevel, setSelectedLevel] = useState('AA')
  const [statusFilter, setStatusFilter] = useState('all')
  const selectedCriteria = useMemo(() => criteria.filter((item) => versionRank[item.version] <= versionRank[selectedVersion] && levelRank[item.level] <= levelRank[selectedLevel]), [selectedLevel, selectedVersion])
  const visibleCriteria = useMemo(() => selectedCriteria.filter((item) => statusFilter === 'all' || item.status === statusFilter), [selectedCriteria, statusFilter])
  const statusCounts = useMemo(() => reviewStatuses.reduce((counts, status) => ({ ...counts, [status]: selectedCriteria.filter((item) => item.status === status).length }), {}), [selectedCriteria])
  const includedVersions = criterionVersions.filter((version) => versionRank[version] <= versionRank[selectedVersion])
  const includedLevels = levels.filter((level) => levelRank[level] <= levelRank[selectedLevel])

  return (
    <AccessibilityDoc>
      <PageHeader>
        <Eyebrow>Accessibility</Eyebrow>
        <h2>Tooltip WCAG assessment</h2>
        <Lead>Select a WCAG target to review the criteria, component behavior, and integration responsibilities relevant to Tooltip.</Lead>
      </PageHeader>

      <TargetPanel>
        <TargetLegend>Conformance target</TargetLegend>
        <TargetControls>
          <ControlField>
            WCAG version
            <select
              value={selectedVersion}
              onChange={(event) => setSelectedVersion(event.target.value)}
            >
              {targetVersions.map((version) => (
                <option
                  key={version}
                  value={version}
                >{`WCAG ${version}`}</option>
              ))}
            </select>
          </ControlField>
          <ControlField>
            Conformance level
            <select
              value={selectedLevel}
              onChange={(event) => setSelectedLevel(event.target.value)}
            >
              {levels.map((level) => (
                <option
                  key={level}
                  value={level}
                >{`Level ${level}`}</option>
              ))}
            </select>
          </ControlField>
          <TargetSummary aria-live="polite">
            <strong>{`WCAG ${selectedVersion} Level ${selectedLevel}`}</strong>
            <span>{`${selectedCriteria.length} Tooltip-related ${selectedCriteria.length === 1 ? 'criterion' : 'criteria'} in scope`}</span>
          </TargetSummary>
        </TargetControls>
        <p>{`Targets are cumulative. This view includes applicable Levels ${includedLevels.join(', ')} criteria introduced in WCAG ${includedVersions.join(', ')}.`}</p>
      </TargetPanel>

      <ScopeNote>
        <p>
          <strong>Scope:</strong> This is a component-level assessment, not a legal or page-level conformance claim. The consuming application must evaluate the complete page, content, theme, and user flow.
        </p>
      </ScopeNote>

      <Section aria-labelledby="required-behavior-heading">
        <h3 id="required-behavior-heading">Required Tooltip behavior</h3>
        <SectionIntro>A Tooltip provides brief, non-interactive supplemental text. Focus stays on its trigger; users do not need to move focus into the tooltip to read it.</SectionIntro>
        <RequiredList>
          <li>Pointer hover and keyboard focus reveal the same content.</li>
          <li>
            The trigger retains its accessible name and references the tooltip with <code>aria-describedby</code>.
          </li>
          <li>The tooltip exposes its content with the tooltip role.</li>
          <li>Escape dismisses the tooltip without moving focus.</li>
          <li>The content remains available while the trigger or tooltip is hovered.</li>
          <li>The content remains visible while keyboard focus stays relevant.</li>
        </RequiredList>
        <InlineNote>
          Use Popover for new links and controls. Existing interactive Tooltip content automatically uses the dialog role.
        </InlineNote>
      </Section>

      <Section aria-labelledby="popup-role-heading">
        <h3 id="popup-role-heading">Popup roles and ariaRole</h3>
        <p>
          Plain help uses <code>tooltip</code>; enabled links or controls use a non-modal <code>dialog</code>.
          The role updates with the content. No new props are required.
        </p>
        <p>
          <code>ariaRole</code> affects the trigger wrapper, not the popup. Usually leave it unset.
          Tests should query the role that matches the content.
        </p>
      </Section>

      <Section aria-labelledby="criteria-heading">
        <CriteriaHeader>
          <h3 id="criteria-heading">Criteria in this target</h3>
          <CriteriaCount>{`${selectedCriteria.length} documented for Tooltip`}</CriteriaCount>
        </CriteriaHeader>
        <SectionIntro>Filter by responsibility to focus on what consumers must address, what requires manual verification, and what the component supports. Component support does not by itself establish WCAG conformance.</SectionIntro>
        <CriteriaToolbar>
          <ReviewFilter>
            Review focus
            <select
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
            >
              <option value="all">{`All criteria (${selectedCriteria.length})`}</option>
              {reviewStatuses.map((status) => (
                <option
                  key={status}
                  value={status}
                >{`${statusMeta[status].label} (${statusCounts[status]})`}</option>
              ))}
            </select>
          </ReviewFilter>
          <ResultsSummary aria-live="polite">{`${visibleCriteria.length} of ${selectedCriteria.length} ${selectedCriteria.length === 1 ? 'criterion' : 'criteria'} shown`}</ResultsSummary>
        </CriteriaToolbar>

        {visibleCriteria.length === 0 && <EmptyCriteria>No criteria match this review focus for the selected conformance target.</EmptyCriteria>}

        {principles.map((principle) => {
          const principleCriteria = visibleCriteria.filter((item) => item.criterion.startsWith(principle.id))
          if (principleCriteria.length === 0) return null

          return (
            <PrincipleSection
              key={principle.id}
              aria-labelledby={`principle-${principle.id}`}
            >
              <PrincipleHeading>
                <h4 id={`principle-${principle.id}`}>{`${principle.id}. ${principle.name}`}</h4>
                <span>{`${principleCriteria.length} ${principleCriteria.length === 1 ? 'criterion' : 'criteria'}`}</span>
              </PrincipleHeading>
              <CriterionColumns aria-hidden="true">
                <span />
                <span>Success criterion</span>
                <span>Applies at</span>
                <span>Responsibility</span>
              </CriterionColumns>
              {principleCriteria.map((item) => (
                <CriterionDetails key={`${item.version}-${item.criterion}`}>
                  <summary>
                    <CriterionTitle>{item.criterion}</CriterionTitle>
                    <CriterionMetadata>
                      <strong>{`Level ${item.level}`}</strong>
                      <span>{`Since WCAG ${item.version}`}</span>
                    </CriterionMetadata>
                    <Responsibility $status={item.status}>{statusMeta[item.status].label}</Responsibility>
                  </summary>
                  <CriterionBody>
                    <div>
                      <strong>Requirement</strong>
                      <p>{item.requirement}</p>
                    </div>
                    <Assessment>
                      <strong>Tooltip assessment</strong>
                      <p>{item.assessment}</p>
                    </Assessment>
                    <SourceLink
                      href={getCriterionUrl(item)}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Read the W3C explanation
                    </SourceLink>
                  </CriterionBody>
                </CriterionDetails>
              ))}
            </PrincipleSection>
          )
        })}
      </Section>

      <Disclosure>
        <summary>Manual verification checklist</summary>
        <VerificationGroups>
          <div>
            <h4>Keyboard and screen reader</h4>
            <ol>
              <li>Tab to the trigger and confirm the tooltip appears.</li>
              <li>With NVDA running, confirm the trigger name and complete tooltip description are announced.</li>
              <li>Press Escape and confirm the tooltip closes while focus remains on the trigger.</li>
              <li>Tab away and confirm there is no keyboard trap or unexpected focus movement.</li>
            </ol>
          </div>
          <div>
            <h4>Pointer and presentation</h4>
            <ol>
              <li>Move the pointer from the trigger into the tooltip and confirm the content remains visible.</li>
              <li>Test at 200 percent text size and 400 percent browser zoom.</li>
              <li>Apply WCAG text-spacing overrides and confirm no content is lost.</li>
              <li>Verify text, boundaries, and focus indicators in every supported theme.</li>
            </ol>
          </div>
        </VerificationGroups>
      </Disclosure>

      <Disclosure>
        <summary>Standards and methodology</summary>
        <div>
          <p>WCAG Recommendations define conformance requirements. The WAI-ARIA Tooltip Pattern is informative interaction guidance and is currently marked as work in progress; it is not a separate WCAG success criterion.</p>
          <ReferenceList>
            <li>
              <a
                href="https://www.w3.org/TR/WCAG21/"
                target="_blank"
                rel="noreferrer"
              >
                WCAG 2.1 Recommendation
              </a>
            </li>
            <li>
              <a
                href="https://www.w3.org/TR/WCAG22/"
                target="_blank"
                rel="noreferrer"
              >
                WCAG 2.2 Recommendation
              </a>
            </li>
            <li>
              <a
                href="https://www.w3.org/WAI/ARIA/apg/patterns/tooltip/"
                target="_blank"
                rel="noreferrer"
              >
                WAI-ARIA Tooltip Pattern
              </a>
            </li>
            <li>
              <a
                href="https://www.w3.org/WAI/WCAG22/Understanding/content-on-hover-or-focus.html"
                target="_blank"
                rel="noreferrer"
              >
                Understanding 1.4.13 Content on Hover or Focus
              </a>
            </li>
            <li>
              <a
                href="https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/"
                target="_blank"
                rel="noreferrer"
              >
                What is new in WCAG 2.2
              </a>
            </li>
          </ReferenceList>
        </div>
      </Disclosure>
    </AccessibilityDoc>
  )
}
