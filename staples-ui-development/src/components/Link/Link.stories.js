import React, { useRef } from 'react'
import { ComponentChangeNotes } from '../../doc-components/ComponentChangeNotes'
import AccountIcon from '../../icons/account'
import { components } from '../../release-notes/versions'
import { adaComplianceAxeCoreStatus } from '../../stories/adaComplianceStatusConfig'
import { tokens } from '../../styles/tokens'
import { Button } from '../Button/Button'
import { Link } from './Link'
import { LinkDocs, LinkCode, LinkFocusCode } from './Link.docs'

export default {
  title: 'Components/Navigation/Link',
  component: Link,
  tags: ['autodocs', 'stable', 'a11y-reviewed'],
  argTypes: {
    // describing of each control field
    href: {
      table: { category: 'Markup' },
      description: 'URL for the link',
    },
    id: {
      table: { category: 'Markup' },
      description: 'The unique id for the component.',
    },
    color: {
      table: { category: 'Appearance' },
      description: 'Color of the active link.',
    },
    underline: {
      table: { category: 'Appearance' },
      description: 'Whether the link should have an underline (true) or only underline on hover (false). Default will show underline on hover.',
    },
    role: {
      table: { category: 'ADA' },
      description: 'Aria role for the link.',
    },
    focusable: {
      table: { category: 'ADA' },
      description: 'Link is focusable or not',
    },
    ariaLabel: {
      table: { category: 'ADA' },
      description: 'Aria label for the link.',
    },
    target: {
      table: { category: 'Markup' },
      description: 'Target type for opening the link.',
    },
    onClick: {
      action: 'link clicked',
      table: { category: 'Callbacks' },
      description: 'Fires when link is clicked.',
    },
    size: {
      table: { category: 'Appearance' },
      description: 'The font size of the link',
    },
    rel: {
      table: { category: 'Markup' },
      description: 'The rel attribute for the link, has no default.',
    },
    children: {
      table: { category: 'Markup' },
      description: 'The text of the link.',
    },
    disabled: {
      table: { category: 'Functionality' },
      description: 'Send disabled to get gray text with no anchor, routing or clickability.',
    },
    customCSS: {
      table: { category: 'Markup' },
      description: 'To customize the css properties.',
    },
  },
  parameters: {
    viewMode: 'docs',
    staplesCustom: {
      axeCore: adaComplianceAxeCoreStatus.link,
    },
    docs: {
      description: {
        component: LinkDocs,
      },
      source: {
        code: LinkCode,
      },
    },
  },
  args: {
    rel: 'noopener noreferrer',
  },
}

const LinkExample = (args) => {
  const { children, ...rest } = args
  return (
    <>
      <Link
        {...rest}
      >
        {children}
      </Link>
    </>
  )
}

export const Base = LinkExample.bind({})

Base.args = {
  href: 'https://www.staples.com/',
  children: 'This is a link',
}

const LinkInlineStory = () => (
  <div>
    <AccountIcon
      color={tokens.color_green_600}
      size={24}
    />
    <Link
      underline
      href="/"
    >
      Example Link
    </Link>
    <span>
      Text example
    </span>
  </div>
)

export const Inline = LinkInlineStory.bind({})

const LinkFocusDemo = () => {
  const storyRef = useRef()
  return (
    <>
      <Link
        href="https://www.staples.com/"
        ref={storyRef}
      >
        This is a link
      </Link>
      <Button
        onClickHandler={() => storyRef.current.focus()}
      >
        Focus on link
      </Button>
    </>
  )
}

export const LinkFocus = (args) => (
  <LinkFocusDemo
    {...args}
  />
)

LinkFocus.parameters = {
  docs: {
    source: {
      code: LinkFocusCode,
    },
  },
}

export const ChangeNotes = () => <ComponentChangeNotes
  id={components.link.id}
/>
