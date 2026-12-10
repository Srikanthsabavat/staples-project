import React from 'react'
import styled from 'styled-components'
import { MigrationCards } from '../doc-components/MigrationGuide'
import { typography } from '../styles/fonts'
import { tokens } from '../styles/tokens'
import { storybookRoutePaths } from './storybookRoutes'
import { storybookTeamContacts } from './storybookTeamData'

const quickLinks = [
  {
    title: 'Release Notes',
    href: storybookRoutePaths.overviewReleases,
    description: 'Review current and upcoming Staples-UI changes.',
    tone: 'neutral',
  },
  {
    title: 'Release Schedule',
    href: storybookRoutePaths.overviewSchedule,
    description: 'Check beta, final publish, bug cutoff, and domain code-cut dates.',
    tone: 'neutral',
  },
  {
    title: 'ADA Compliance Status',
    href: storybookRoutePaths.adaComplianceStatus,
    description: 'Check accessibility coverage before adoption or regression planning.',
    tone: 'success',
  },
  {
    title: 'Library Initiatives',
    href: storybookRoutePaths.libraryInitiatives,
    description: 'Explore strategic initiatives, practical improvements, small follow-ups, and delivered work.',
    tone: 'primary',
  },
]

const supportLinks = [
  {
    label: 'Team Lead',
    value: storybookTeamContacts.teamLead,
  },
  {
    label: 'Offshore Contact',
    value: storybookTeamContacts.offshoreContact,
  },
  {
    label: 'Team',
    value: storybookTeamContacts.team,
  },
  {
    label: 'Email',
    value: storybookTeamContacts.email,
    href: `mailto:${storybookTeamContacts.email}`,
  },
  {
    label: 'Jira Board',
    value: storybookTeamContacts.jiraBoard.label,
    href: storybookTeamContacts.jiraBoard.href,
  },
]

const Page = styled.div`
  color: #1f2933;
  font-family: ${typography.type.motiva};
  max-width: 1180px;
  padding: 8px 0 32px;
`

const Hero = styled.section`
  border-bottom: 1px solid #d8dadd;
  margin-bottom: 24px;
  padding: 10px 0 24px;
`

const Eyebrow = styled.div`
  color: ${tokens.brand_primary};
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0;
  margin-bottom: 8px;
  text-transform: uppercase;
`

const Title = styled.h1`
  color: ${tokens.brand_primary};
  font-family: ${typography.type.motiva_medium};
  font-size: 40px;
  line-height: 1.15;
  margin: 0 0 12px;
`

const Intro = styled.p`
  font-size: 16px;
  line-height: 1.55;
  margin: 0 0 20px;
  max-width: 760px;
`

const SectionHeading = styled.h2`
  font-family: ${typography.type.motiva_medium};
  font-size: 22px;
  margin: 0 0 14px;
`

const LinkGrid = styled.div`
  display: grid;
  gap: 14px;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  margin-bottom: 28px;
  @media (max-width: 900px) { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  @media (max-width: 550px) { grid-template-columns: 1fr; }
`

const QuickLink = styled.a`
  background: #fff;
  border: 1px solid #c7c9cc;
  border-left: 5px solid ${({ $tone }) => ($tone === 'success' ? '#15803d' : $tone === 'primary' ? '#cc0000' : '#005ea8')};
  border-radius: 6px;
  color: #1f2933;
  display: block;
  min-height: 116px;
  padding: 16px;
  position: relative;
  text-align: left;
  text-decoration: none;

  &::after {
    color: #cc0000;
    content: 'Open';
    font-size: 12px;
    font-weight: 700;
    position: absolute;
    right: 16px;
    top: 16px;
  }

  &:hover,
  &:focus {
    border-color: #cc0000;
    box-shadow: 0 3px 12px rgba(31, 41, 51, 0.12);
    outline: none;
  }
`

const LinkTitle = styled.div`
  color: #005ea8;
  font-family: ${typography.type.motiva_medium};
  font-size: 17px;
  font-weight: 700;
  margin-bottom: 8px;
  padding-right: 48px;
`

const LinkDescription = styled.div`
  color: #3f4650;
  font-size: 14px;
  line-height: 1.45;
`

const InfoGrid = styled.div`
  display: grid;
  gap: 16px;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
`

const InfoSection = styled.section`
  background: #fff;
  border: 1px solid #d8dadd;
  border-radius: 6px;
  padding: 16px;
`

const List = styled.ul`
  line-height: 1.55;
  margin: 0;
  padding-left: 18px;
`

const SupportList = styled.dl`
  display: grid;
  gap: 8px;
  margin: 0;
`

const SupportRow = styled.div`
  display: grid;
  gap: 4px;
`

const SupportLabel = styled.dt`
  color: #5f6670;
  font-size: 12px;
  font-weight: 700;
  text-transform: uppercase;
`

const SupportValue = styled.dd`
  margin: 0;
`

const InlineLink = styled.a`
  color: #005ea8;
  font-weight: 700;
`

const SectionIntro = styled.p`
  color: #3f4650;
  font-size: 14px;
  line-height: 1.45;
  margin: -6px 0 14px;
  max-width: 720px;
`

export const Home = () => (
  <Page>
    <Hero>
      <Eyebrow>
        Staples Digital Experience
      </Eyebrow>
      <Title>
        Staples-UI
      </Title>
      <Intro>
        Build consistent Staples digital experiences with shared React components, implementation guidance, migration resources, and release information.
      </Intro>
    </Hero>

    <section>
      <SectionHeading>
        Start Here
      </SectionHeading>
      <SectionIntro>
        Find the component guidance, release information, and support resources you need to build and maintain your Staples digital experience.
      </SectionIntro>
      <LinkGrid>
        {quickLinks.map((link) => (
          <QuickLink
            href={link.href}
            key={link.title}
            $tone={link.tone}
            target="_top"
          >
            <LinkTitle>
              {link.title}
            </LinkTitle>
            <LinkDescription>
              {link.description}
            </LinkDescription>
          </QuickLink>
        ))}
      </LinkGrid>
    </section>

    <section
      aria-labelledby="home-migrations"
    >
      <SectionHeading
        id="home-migrations"
      >
        Plan your migrations
      </SectionHeading>
      <SectionIntro>
        Start with the guide for your change. Each area includes the alternatives to deprecated APIs and the checks to complete before rollout.
      </SectionIntro>
      <MigrationCards />
      <SectionIntro>
        <InlineLink
          href={storybookRoutePaths.overviewStatusTracker}
          target="_top"
        >
          Track progress by application
        </InlineLink>
        {' · '}
        <InlineLink
          href={storybookRoutePaths.migrationOverview}
          target="_top"
        >
          View the migration overview
        </InlineLink>
        {' · '}
        <InlineLink
          href={storybookRoutePaths.staplesUiCliOverview}
          target="_top"
        >
          Migration CLI
        </InlineLink>
      </SectionIntro>
    </section>

    <InfoGrid>
      <InfoSection>
        <SectionHeading>
          What This Library Covers
        </SectionHeading>
        <List>
          <li>
            Shared components and patterns for consistent Staples customer and associate experiences.
          </li>
          <li>
            Theme-aware styling for brand, private brand, and application-level design needs.
          </li>
          <li>
            Release notes and publish schedule details for consumer planning and QA timing.
          </li>
        </List>
      </InfoSection>

      <InfoSection>
        <SectionHeading>
          Support
        </SectionHeading>
        <SupportList>
          {supportLinks.map((item) => (
            <SupportRow
              key={item.label}
            >
              <SupportLabel>
                {item.label}
              </SupportLabel>
              <SupportValue>
                {item.href ? (
                  <InlineLink
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {item.value}
                  </InlineLink>
                ) : (
                  item.value
                )}
              </SupportValue>
            </SupportRow>
          ))}
        </SupportList>
      </InfoSection>
    </InfoGrid>
  </Page>
)

export default {
  component: Home,
  parameters: {
    previewTabs: {
      'storybook/docs/panel': { hidden: true },
    },
  },
  title: 'Overview',
  tags: ['!autodocs', 'stable'],
}
