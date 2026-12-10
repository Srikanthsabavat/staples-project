import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import React from 'react'
import { ErrorPage } from './NewErrorPage'

const waitForLazyImage = async (container) => {
  await waitFor(() => {
    expect(container.querySelector('svg')).toBeInTheDocument()
  })
}

describe('NewErrorPage updated behavior', () => {
  afterEach(() => {
    jest.restoreAllMocks()
  })

  it('ada-functional: renders the error page as a labelled region', async () => {
    const { container } = render(<ErrorPage statusCode={404} />)

    expect(
      screen.getByRole('region', { name: 'Error page' })
    ).toBeInTheDocument()

    await waitForLazyImage(container)
  })

  it('ada-functional: renders main error text as a heading', async () => {
    const { container } = render(<ErrorPage statusCode={404} />)

    expect(
      screen.getByRole('heading', { name: 'Oops, something slipped' })
    ).toBeInTheDocument()

    await waitForLazyImage(container)
  })

  it('functional: renders default errorMessages for statusCode 404', async () => {
    const { container } = render(<ErrorPage statusCode={404} />)

    expect(screen.getByText('Oops, something slipped')).toBeInTheDocument()
    expect(
      screen.getByText(
        "We can't show you this page right now, but the rest of the site is fine."
      )
    ).toBeInTheDocument()

    await waitForLazyImage(container)
  })

  it('functional: renders default errorMessages for statusCode 500', async () => {
    const { container } = render(<ErrorPage statusCode={500} />)

    expect(screen.getByText(/Oops, that.s our bad/)).toBeInTheDocument()
    expect(
      screen.getByText(
        /Everything on our end just took an unscheduled coffee break/i
      )
    ).toBeInTheDocument()

    await waitForLazyImage(container)
  })

  it('functional: renders default errorMessages for statusCode none', async () => {
    const { container } = render(<ErrorPage statusCode='none' />)

    expect(screen.getByText('Oops, something slipped')).toBeInTheDocument()
    expect(screen.queryByText('none')).not.toBeInTheDocument()

    await waitForLazyImage(container)
  })

  it('functional: renders default links for 404', async () => {
    const { container } = render(<ErrorPage statusCode={404} />)

    expect(screen.queryByText('Reload Page')).not.toBeInTheDocument()
    expect(
      screen.getByRole('link', { name: 'Return to Home page' })
    ).toHaveAttribute('href', '/')
    expect(screen.getByRole('link', { name: 'Help center' })).toHaveAttribute(
      'href',
      '/hc'
    )

    await waitForLazyImage(container)
  })

  it('functional: renders default links for 500', async () => {
    const { container } = render(<ErrorPage statusCode={500} />)

    expect(screen.getByText('Reload Page')).toBeInTheDocument()
    expect(
      screen.getByRole('link', { name: 'Return to Home page' })
    ).toHaveAttribute('href', '/')
    expect(screen.getByRole('link', { name: 'Help center' })).toHaveAttribute(
      'href',
      '/hc'
    )

    await waitForLazyImage(container)
  })

  it('functional: reloads the page when Reload Page button is clicked', async () => {
    delete window.location
    window.location = { reload: jest.fn() }

    const { container } = render(<ErrorPage statusCode={500} />)

    fireEvent.click(screen.getByText('Reload Page'))

    expect(window.location.reload).toHaveBeenCalled()

    await waitForLazyImage(container)
  })

  it('functional: uses errorMessages prop when provided', async () => {
    const { container } = render(
      <ErrorPage
        statusCode={500}
        errorMessages={{
          mainText: 'Custom main error',
          subMainText: 'Custom sub error',
        }}
      />
    )

    expect(screen.getByText('Custom main error')).toBeInTheDocument()
    expect(screen.getByText('Custom sub error')).toBeInTheDocument()

    await waitForLazyImage(container)
  })

  it('functional: falls back to default mainText when only subMainText is provided', async () => {
    const { container } = render(
      <ErrorPage
        statusCode={500}
        errorMessages={{
          subMainText: 'Custom sub error',
        }}
      />
    )

    expect(screen.getByText(/Oops, that.s our bad/)).toBeInTheDocument()
    expect(screen.getByText('Custom sub error')).toBeInTheDocument()

    await waitForLazyImage(container)
  })

  it('functional: renders custom links when links prop is provided', async () => {
    const { container } = render(
      <ErrorPage
        statusCode={404}
        links={[
          { text: 'Home', action: 'navigate', href: '/' },
          { text: 'Help', action: 'navigate', href: '/hc' },
        ]}
      />
    )

    expect(screen.getByRole('link', { name: 'Home' })).toHaveAttribute(
      'href',
      '/'
    )
    expect(screen.getByRole('link', { name: 'Help' })).toHaveAttribute(
      'href',
      '/hc'
    )

    await waitForLazyImage(container)
  })

  it('functional: renders a custom reload link from links prop', async () => {
    delete window.location
    window.location = { reload: jest.fn() }

    const { container } = render(
      <ErrorPage
        statusCode={404}
        links={[{ text: 'Try again', action: 'reload' }]}
      />
    )

    fireEvent.click(screen.getByText('Try again'))

    expect(window.location.reload).toHaveBeenCalled()

    await waitForLazyImage(container)
  })
})
