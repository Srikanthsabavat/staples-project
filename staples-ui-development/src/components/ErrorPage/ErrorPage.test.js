import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import React from 'react'
import { ErrorPage } from './ErrorPage'

const legacyMessages = {
  mainText: 'Whoops!',
  subMainText: 'Something is broken.',
  errorMessage: 'show error message. Try',
  buttonAndLinkText: 'refreshing the page',
  continueText: 'or continue',
  exploringText: 'exploring the site',
}

describe('ErrorPage', () => {
  afterEach(() => {
    jest.restoreAllMocks()
  })

  it('axe-core: ErrorPage', async () => {
    const { container } = render(
      <ErrorPage
        statusCode={404}
        errorPageMessages={legacyMessages}
      />
    )

    const results = await axeCore(container)
    expect(results.violations).toHaveLength(0)
  })

  it('matches snapshot for default render post lazyload', async () => {
    const { container } = render(<ErrorPage statusCode={404} />)

    await waitFor(() => {
      expect(container.querySelector('svg')).toBeInTheDocument()
    })

    expect(container.firstChild).toMatchSnapshot()
  })

  it('renders children instead of default error layout when provided', () => {
    render(
      <ErrorPage statusCode={404}>
        <div>Custom Error Content</div>
      </ErrorPage>
    )

    expect(screen.getByText('Custom Error Content')).toBeInTheDocument()
    expect(screen.queryByText('Whoops!')).not.toBeInTheDocument()
  })

  it('applies custom id to the ErrorPage container', () => {
    render(<ErrorPage
      id='checkout-error-page'
      statusCode={404}
    />)

    expect(document.getElementById('checkout-error-page')).toBeInTheDocument()
  })

  it('renders deprecated legacy errorPageMessages content', () => {
    render(<ErrorPage
      statusCode={404}
      errorPageMessages={legacyMessages}
    />)

    expect(screen.getByText('404')).toBeInTheDocument()
    expect(screen.getByText('Whoops!')).toBeInTheDocument()
    expect(screen.getByText('Something is broken.')).toBeInTheDocument()
    expect(
      screen.getByText((content) => content.includes('show error message. Try'))
    ).toBeInTheDocument()
    expect(screen.getByText('exploring the site')).toBeInTheDocument()
  })

  it('supports deprecated refreshingPage behavior', () => {
    delete window.location
    window.location = { reload: jest.fn() }

    render(
      <ErrorPage
        statusCode={404}
        refreshingPage
        errorPageMessages={legacyMessages}
      />
    )

    fireEvent.click(screen.getByTestId('button-id'))

    expect(window.location.reload).toHaveBeenCalled()
  })

  it('ada-functional: supports keyboard activation for deprecated refreshingPage behavior', () => {
    delete window.location
    window.location = { reload: jest.fn() }

    render(
      <ErrorPage
        statusCode={404}
        refreshingPage
        errorPageMessages={legacyMessages}
      />
    )

    fireEvent.keyDown(screen.getByTestId('button-id'), {
      key: 'Enter',
    })

    expect(window.location.reload).toHaveBeenCalled()
  })

  it('supports deprecated redirectionUrl behavior', () => {
    render(
      <ErrorPage
        statusCode={404}
        redirectionUrl='https://www.google.com/'
        errorPageMessages={legacyMessages}
      />
    )

    expect(screen.getByTestId('link-id')).toHaveAttribute(
      'href',
      'https://www.google.com/'
    )
  })

  it('supports deprecated exploringUrl behavior', () => {
    render(
      <ErrorPage
        statusCode={404}
        exploringUrl='https://www.google.com/'
        errorPageMessages={legacyMessages}
      />
    )

    expect(screen.getByText('exploring the site')).toHaveAttribute(
      'href',
      'https://www.google.com/'
    )
  })

  it('does not render deprecated refresh button when refreshingPage is false', () => {
    render(
      <ErrorPage
        statusCode={404}
        refreshingPage={false}
        errorPageMessages={legacyMessages}
      />
    )

    expect(screen.queryByTestId('button-id')).not.toBeInTheDocument()
  })

  it('does not render deprecated redirect link when redirectionUrl is not provided', () => {
    render(<ErrorPage
      statusCode={404}
      errorPageMessages={legacyMessages}
    />)

    expect(screen.queryByTestId('link-id')).not.toBeInTheDocument()
  })

  it('does not render legacy status code when statusCode is none', () => {
    render(<ErrorPage
      statusCode='none'
      errorPageMessages={legacyMessages}
    />)

    expect(screen.queryByText('none')).not.toBeInTheDocument()
    expect(screen.queryByText('404')).not.toBeInTheDocument()
    expect(screen.getByText('Whoops!')).toBeInTheDocument()
    expect(screen.getByText('Something is broken.')).toBeInTheDocument()
  })
})
