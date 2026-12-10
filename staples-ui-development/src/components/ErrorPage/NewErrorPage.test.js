import { fireEvent, render, screen } from '@testing-library/react'
import React, { act } from 'react'
import { ErrorPage } from './NewErrorPage'

const legacyMessages = {
  mainText: 'Whoops!',
  subMainText: 'Something is broken.',
  errorMessage: 'show error message. Try',
  buttonAndLinkText: 'refreshing the page',
  continueText: 'or continue',
  exploringText: 'exploring the site',
}

const mockReload = () => {
  const reload = jest.fn()

  delete window.location
  window.location = { reload }

  return reload
}

// Flush lazy illustration imports and Suspense updates before asserting the DOM.
const renderWithIllustration = async (element) => {
  let result
  await act(async () => {
    result = render(element)
  })
  return result
}

describe('NewErrorPage', () => {
  afterEach(() => {
    jest.restoreAllMocks()
  })

  it('functional: renders the default 404 message and navigation actions', async () => {
    const { container } = await renderWithIllustration(
      <ErrorPage statusCode={404} />
    )

    expect(
      screen.getByRole('region', { name: 'Error page' })
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: 'Oops, something slipped' })
    ).toBeInTheDocument()
    expect(
      screen.getByText(
        "We can't show you this page right now, but the rest of the site is fine."
      )
    ).toBeInTheDocument()
    expect(screen.queryByText('Reload Page')).not.toBeInTheDocument()
    expect(
      screen.getByRole('link', { name: 'Return to Home page' })
    ).toHaveAttribute('href', '/')
    expect(screen.getByRole('link', { name: 'Help center' })).toHaveAttribute(
      'href',
      '/hc'
    )

    expect(container.querySelector('svg')).toBeInTheDocument()
  })

  it('functional: renders 500 defaults and reloads from the updated actions', async () => {
    const reload = mockReload()
    const { container } = await renderWithIllustration(
      <ErrorPage statusCode={500} />
    )

    expect(screen.getByText(/Oops, that.s our bad/)).toBeInTheDocument()
    expect(
      screen.getByText(
        /Everything on our end just took an unscheduled coffee break/i
      )
    ).toBeInTheDocument()

    fireEvent.click(screen.getByText('Reload Page'))

    expect(reload).toHaveBeenCalledTimes(1)
    expect(container.querySelector('svg')).toHaveAttribute('width', '200')
  })

  it('functional: renders none status without a visible status code', async () => {
    const { container } = await renderWithIllustration(
      <ErrorPage statusCode='none' />
    )

    expect(screen.getByText('Oops, something slipped')).toBeInTheDocument()
    expect(screen.queryByText('none')).not.toBeInTheDocument()
    expect(screen.queryByLabelText('Error none')).not.toBeInTheDocument()

    expect(container.querySelector('svg')).toBeInTheDocument()
  })

  it('functional: uses custom messages and custom links', () => {
    render(
      <ErrorPage
        statusCode={404}
        errorMessages={{
          mainText: 'Custom main error',
          subMainText: 'Custom sub error',
        }}
        links={[
          {
            id: 'home-link',
            text: 'Home',
            action: 'navigate',
            href: '/home',
            target: '_blank',
            rel: 'noreferrer',
          },
          { text: 'Try again', action: 'reload' },
        ]}
      />
    )

    expect(screen.getByText('Custom main error')).toBeInTheDocument()
    expect(screen.getByText('Custom sub error')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Home' })).toHaveAttribute(
      'href',
      '/home'
    )
    expect(screen.getByText('Try again')).toBeInTheDocument()
  })

  it('functional: falls back to default text for partially provided custom messages', () => {
    render(
      <ErrorPage
        statusCode={500}
        errorMessages={{
          subMainText: 'Custom sub error',
        }}
      />
    )

    expect(screen.getByText(/Oops, that.s our bad/)).toBeInTheDocument()
    expect(screen.getByText('Custom sub error')).toBeInTheDocument()
  })

  it('functional: renders children instead of default error content', () => {
    render(
      <ErrorPage
        id='checkout-error-page'
        statusCode={404}
      >
        <div>Custom Error Content</div>
      </ErrorPage>
    )

    expect(document.getElementById('checkout-error-page')).toBeInTheDocument()
    expect(screen.getByText('404')).toBeInTheDocument()
    expect(screen.getByText('Custom Error Content')).toBeInTheDocument()
    expect(screen.queryByText('Oops, something slipped')).not.toBeInTheDocument()
  })

  it('functional: renders deprecated legacy content and links', () => {
    render(
      <ErrorPage
        statusCode={404}
        redirectionUrl='https://www.staples.com/'
        exploringUrl='https://www.staples.com/help'
        errorPageMessages={legacyMessages}
      />
    )

    expect(screen.getByText('404')).toBeInTheDocument()
    expect(screen.getByText('Whoops! Something is broken.')).toBeInTheDocument()
    expect(
      screen.getByText((content) => content.includes('show error message. Try'))
    ).toBeInTheDocument()
    expect(screen.getByTestId('error-page-redirect-link')).toHaveAttribute(
      'href',
      'https://www.staples.com/'
    )
    expect(screen.getByText('exploring the site')).toHaveAttribute(
      'href',
      'https://www.staples.com/help'
    )
  })

  it('ada-functional: supports keyboard refresh for deprecated legacy content', () => {
    const reload = mockReload()

    render(
      <ErrorPage
        statusCode={404}
        refreshingPage
        errorPageMessages={legacyMessages}
      />
    )

    fireEvent.keyDown(screen.getByTestId('error-page-refresh-action'), {
      key: ' ',
    })

    expect(reload).toHaveBeenCalledTimes(1)
  })
})
