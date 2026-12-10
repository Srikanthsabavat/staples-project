import React from 'react'
import styled from 'styled-components'
import { migrationGuides } from '../stories/migrationGuides'
import { tokens } from '../styles/tokens'

export const GuidePage = styled.main`
  color: ${tokens.color_text_primary};
  margin: 0 auto;
  max-width: 1240px;
  padding: clamp(16px, 3vw, 32px);
  line-height: 1.6;
  min-width: 0;
  h1 { font-size: clamp(28px, 4vw, 40px); line-height: 1.2; margin: 8px 0 16px; }
  h2 { font-size: 24px; line-height: 1.3; margin: 0 0 12px; }
  h3 { font-size: 18px; margin: 0 0 8px; }
  a { color: ${tokens.color_blue_700}; }
  a:focus-visible, button:focus-visible, summary:focus-visible {
    outline: 2px solid ${tokens.color_border_focus};
    outline-offset: 4px;
  }
`

export const GuideHero = styled.header`
  border-bottom: 1px solid ${tokens.color_border_primary};
  padding-bottom: 24px;
  margin-bottom: 24px;
  > p { max-width: 820px; }
`

export const GuideNavigation = styled.nav`
  display: flex;
  flex-wrap: wrap;
  gap: 12px 24px;
  margin: 20px 0;
  a { font-weight: 700; text-underline-offset: 4px; }
`

export const GuideSection = styled.section`
  margin: 36px 0;
  scroll-margin-top: 24px;
  min-width: 0;
`

const Cards = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr));
  gap: 16px;
  margin: 20px 0 28px;
`

const Card = styled.a`
  background: ${tokens.background_primary};
  border: 1px solid ${tokens.color_border_primary};
  border-radius: 12px;
  display: flex;
  flex-direction: column;
  padding: 22px;
  text-decoration: none;
  transition: border-color 120ms ease;
  &:hover { border-color: ${tokens.color_border_focus}; }
  &:focus-visible { outline: 2px solid ${tokens.color_border_focus}; outline-offset: 4px; }
  strong { color: ${tokens.color_text_primary}; font-size: 20px; margin: 8px 0; }
  p { color: ${tokens.color_text_primary}; font-size: 14px; margin: 0 0 20px; }
  small { color: ${tokens.color_text_primary}; font-size: 12px; }
  span { margin-top: auto; font-weight: 700; color: ${tokens.color_blue_700}; }
`

export const MigrationCards = () => (
  <Cards>
    {migrationGuides.map((guide) => (
      <Card
        key={guide.id}
        href={guide.href}
        target="_top"
      >
        <small>{guide.label}</small>
        <strong>{guide.title}</strong>
        <p>{guide.description}</p>
        <span>Open guide →</span>
      </Card>
    ))}
  </Cards>
)
