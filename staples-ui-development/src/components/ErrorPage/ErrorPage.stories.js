import React from 'react'
import { ComponentChangeNotes } from '../../doc-components/ComponentChangeNotes'
import { components } from '../../release-notes/versions'
import { adaComplianceAxeCoreStatus } from '../../stories/adaComplianceStatusConfig'
import { ErrorPage } from './ErrorPage'
import { ErrorPageCode, ErrorPageDocs } from './Errorpage.docs'

const legacyMessages = {
  mainText: 'Whoops!',
  subMainText: 'Something is broken.',
  errorMessage: 'We&apos;re unable to display the page you&apos;re looking for. Try',
  buttonAndLinkText: 'refreshing the page',
  continueText: ' or continue',
  exploringText: 'exploring the site',
}

export default {
  title: 'Components/Feedback/ErrorPage',
  component: ErrorPage,
  tags: ['autodocs', 'stable', 'a11y-reviewed'],
  args: {
    statusCode: 404,
  },
  argTypes: {
    statusCode: {
      table: { category: 'Appearance' },
      description: 'Defines the type of error code. One of 404, 500, or none.',
    },
    children: {
      table: { category: 'Markup' },
      description: 'Allows consumers to replace the default error content.',
    },
    id: {
      table: {
        category: 'Markup',
      },
      description: 'Custom id applied to the root container.',
    },
    errorMessages: {
      table: { category: 'Behaviour' },
      description: 'Allows consumers to customize the main and sub error text.',
    },
    links: {
      table: {
        category: 'Behaviour',
        type: {
          summary: '[{ text: string; action: "navigate" | "reload"; href?: string; target?: string }]',
        },
      },
      description: 'Allows consumers to customize the displayed action links.',
    },
    redirectionUrl: {
      table: { category: 'DEPRECATED' },
      description: 'Deprecated. Use links instead.',
    },
    exploringUrl: {
      table: { category: 'DEPRECATED' },
      description: 'Deprecated. Use links instead.',
    },
    refreshingPage: {
      table: { category: 'DEPRECATED' },
      description: 'Deprecated. Use links instead.',
    },
    errorPageMessages: {
      table: {
        category: 'DEPRECATED',
      },
      description: 'Deprecated. Use errorMessages and links instead. mainText, subMainText, errorMessage, buttonAndLinkText, exploringText, and continueText are grouped together in this prop object.',
    },
  },
  parameters: {
    viewMode: 'canvas',
    staplesCustom: {
      axeCore: adaComplianceAxeCoreStatus.errorPage,
    },
    docs: {
      description: {
        component: ErrorPageDocs,
      },
      source: {
        code: ErrorPageCode,
      },
    },
  },
}

const ErrorPageExample = (args) => {
  const { children, ...rest } = args

  return <ErrorPage
    {...rest}
  >
    {children}
  </ErrorPage>
}

export const Default404 = ErrorPageExample.bind({})
Default404.args = {
  statusCode: 404,
}

export const Default500 = ErrorPageExample.bind({})
Default500.args = {
  statusCode: 500,
}

export const DefaultWithoutStatusCode = ErrorPageExample.bind({})
DefaultWithoutStatusCode.args = {
  statusCode: 'none',
}

export const CustomErrorMessages = ErrorPageExample.bind({})
CustomErrorMessages.args = {
  statusCode: 500,
  errorMessages: {
    mainText: 'Something went wrong',
    subMainText: 'We could not complete your request, but you can reload the page or visit the help center.',
  },
}

export const CustomLinks = ErrorPageExample.bind({})
CustomLinks.args = {
  statusCode: 404,
  links: [
    { text: 'Go home', action: 'navigate', href: '/' },
    { text: 'Visit help center', action: 'navigate', href: '/hc' },
  ],
}

export const CustomChildrenMarkup = ErrorPageExample.bind({})
CustomChildrenMarkup.args = {
  statusCode: 500,
  children: (
    <>
      <h3>
        Something went wrong
      </h3>
      <p>
        This page could not load. Please try again later or contact support.
      </p>
    </>
  ),
}

export const WithCustomId = ErrorPageExample.bind({})
WithCustomId.args = {
  id: 'checkout-error-page',
  statusCode: 404,
}

export const DeprecatedLegacyRefresh = ErrorPageExample.bind({})
DeprecatedLegacyRefresh.args = {
  statusCode: 500,
  refreshingPage: true,
  errorPageMessages: legacyMessages,
}

export const DeprecatedLegacyRedirectLink = ErrorPageExample.bind({})
DeprecatedLegacyRedirectLink.args = {
  statusCode: 404,
  redirectionUrl: '/',
  exploringUrl: '/deals',
  errorPageMessages: {
    ...legacyMessages,
    buttonAndLinkText: 'going back home',
    continueText: ' or continue',
    exploringText: 'shopping deals',
  },
}

export const DeprecatedLegacyWithoutStatusCode = ErrorPageExample.bind({})
DeprecatedLegacyWithoutStatusCode.args = {
  statusCode: 'none',
  refreshingPage: true,
  errorPageMessages: legacyMessages,
}

export const DeprecatedConsumerCurrentUsage = ErrorPageExample.bind({})
DeprecatedConsumerCurrentUsage.args = {
  statusCode: 404,
  errorPageMessages: {
    mainText: 'Whoops!',
    subMainText: 'Something is broken.',
    errorMessage: "We're unable to display the page you're looking for. Try ",
    buttonAndLinkText: 'refreshing the page',
    continueText: ' or continue ',
    exploringText: 'exploring the site.',
  },
  exploringUrl: '/',
  redirectionUrl: '/',
}

export const ChangeNotes = () => <ComponentChangeNotes
  id={components.errorpage.id}
/>
