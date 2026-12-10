import { render, screen, cleanup, fireEvent } from '@testing-library/react'
import React from 'react'
import renderer from 'react-test-renderer'
import { Pagination } from './Pagination'

describe('Pagination', () => {
  afterEach(() => {
    cleanup()
  })

  it('axe-core: Pagination', async () => {
    const { container } = render(
      <Pagination
        data-testid={defaultProps.testId}
        totalItems={200}
        itemsPerPage={10}
        showControls={true}
        showFastForward={true}
      />,
      global.container
    )

    const results = await axeCore(container)
    expect(results.violations).toHaveLength(0)
  })

  it('renders as expected, matching snapshot', () => {
    const component = renderer.create(
      <Pagination
        totalItems={200}
        itemsPerPage={10}
        id='pagination-test'
      />
    )
    expect(component.toJSON()).toMatchSnapshot()
  })

  it('should render without required prop', () => {
    render(
      <Pagination
        data-testid={defaultProps.testId}
        totalItems={200}
        itemsPerPage={10}
      />,
      global.container
    )
    expect(screen.getByTestId(defaultProps.testId)).toBeTruthy()
  })

  it('should render on next click', () => {
    render(
      <Pagination
        data-testid={defaultProps.testId}
        totalItems={200}
        itemsPerPage={10}
      />,
      global.container
    )
    const pagination = screen.getByTestId(defaultProps.testId)
    const nextButton = pagination.childNodes[1].childNodes[2]
    fireEvent.click(nextButton)
    expect(screen.getByTestId(defaultProps.testId)).toBeTruthy()
  })

  it('should render on previous click', () => {
    render(
      <Pagination
        data-testid={defaultProps.testId}
        totalItems={200}
        itemsPerPage={10}
        showControls={true}
      />,
      global.container
    )
    const pagination = screen.getByTestId(defaultProps.testId)
    const nextButton = pagination.childNodes[1].childNodes[2]
    fireEvent.click(nextButton)
    const prevButton = pagination.childNodes[1].childNodes[0]
    fireEvent.click(prevButton)
    expect(screen.getByTestId(defaultProps.testId)).toBeTruthy()
  })

  // showFastForward feature tests
  it('should not render fast forward buttons when showFastForward is not provided', () => {
    render(
      <Pagination
        data-testid={defaultProps.testId}
        totalItems={200}
        itemsPerPage={10}
        showControls={true}
      />,
      global.container
    )
    expect(screen.queryByLabelText('First page of results')).toBeNull()
    expect(screen.queryByLabelText('Last page of results')).toBeNull()
  })

  it('should render fast forward buttons when showFastForward is true', () => {
    render(
      <Pagination
        data-testid={defaultProps.testId}
        totalItems={200}
        itemsPerPage={10}
        showControls={true}
        showFastForward={true}
      />,
      global.container
    )
    expect(screen.getByLabelText('First page of results, disabled')).toBeTruthy()
    expect(screen.getByLabelText('Last page of results')).toBeTruthy()
  })

  it('should disable first page button when on first page', () => {
    render(
      <Pagination
        data-testid={defaultProps.testId}
        totalItems={200}
        itemsPerPage={10}
        showControls={true}
        showFastForward={true}
        startIndex={1}
      />,
      global.container
    )
    const firstPageBtn = screen.getByLabelText('First page of results, disabled')
    expect(firstPageBtn).toHaveAttribute('tabindex', '-1')
  })

  it('should disable last page button when on last page', () => {
    render(
      <Pagination
        data-testid={defaultProps.testId}
        totalItems={200}
        itemsPerPage={10}
        showControls={true}
        showFastForward={true}
        startIndex={20}
      />,
      global.container
    )
    const lastPageBtn = screen.getByLabelText('Last page of results, disabled')
    expect(lastPageBtn).toHaveAttribute('tabindex', '-1')
  })

  it('should navigate to last page on last page button click', () => {
    const onPageSelect = jest.fn()
    render(
      <Pagination
        data-testid={defaultProps.testId}
        totalItems={200}
        itemsPerPage={10}
        showControls={true}
        showFastForward={true}
        startIndex={1}
        onPageSelect={onPageSelect}
      />,
      global.container
    )
    const lastPageBtn = screen.getByLabelText('Last page of results')
    fireEvent.click(lastPageBtn)
    expect(onPageSelect).toHaveBeenCalledWith(20, 0)
  })

  it('should navigate to first page on first page button click', () => {
    const onPageSelect = jest.fn()
    render(
      <Pagination
        data-testid={defaultProps.testId}
        totalItems={200}
        itemsPerPage={10}
        showControls={true}
        showFastForward={true}
        startIndex={5}
        onPageSelect={onPageSelect}
      />,
      global.container
    )
    const firstPageBtn = screen.getByLabelText('First page of results')
    fireEvent.click(firstPageBtn)
    expect(onPageSelect).toHaveBeenCalledWith(1, 0)
  })

  it('ada-functional: should navigate to first page on Enter key on first page button', () => {
    const onPageSelect = jest.fn()
    render(
      <Pagination
        data-testid={defaultProps.testId}
        totalItems={200}
        itemsPerPage={10}
        showControls={true}
        showFastForward={true}
        startIndex={5}
        onPageSelect={onPageSelect}
      />,
      global.container
    )
    const firstPageBtn = screen.getByLabelText('First page of results')
    fireEvent.keyDown(firstPageBtn, { key: 'Enter' })
    expect(onPageSelect).toHaveBeenCalledWith(1, 0)
  })

  it('ada-functional: should navigate to last page on Space key on last page button', () => {
    const onPageSelect = jest.fn()
    render(
      <Pagination
        data-testid={defaultProps.testId}
        totalItems={200}
        itemsPerPage={10}
        showControls={true}
        showFastForward={true}
        startIndex={1}
        onPageSelect={onPageSelect}
      />,
      global.container
    )
    const lastPageBtn = screen.getByLabelText('Last page of results')
    fireEvent.keyDown(lastPageBtn, { key: ' ' })
    expect(onPageSelect).toHaveBeenCalledWith(20, 0)
  })

  it('should enable first page button after navigating away from first page', () => {
    render(
      <Pagination
        data-testid={defaultProps.testId}
        totalItems={200}
        itemsPerPage={10}
        showControls={true}
        showFastForward={true}
        startIndex={1}
      />,
      global.container
    )
    const pagination = screen.getByTestId(defaultProps.testId)
    // click next (index 1 in controls, since fast-forward first btn is index 0)
    const nextButton = pagination.childNodes[1].childNodes[3]
    fireEvent.click(nextButton)
    expect(screen.getByLabelText('First page of results')).toBeTruthy()
  })

  it('should enable last page button after navigating away from last page', () => {
    render(
      <Pagination
        data-testid={defaultProps.testId}
        totalItems={200}
        itemsPerPage={10}
        showControls={true}
        showFastForward={true}
        startIndex={20}
      />,
      global.container
    )
    const pagination = screen.getByTestId(defaultProps.testId)
    // click prev (index 1 in controls, since first-page btn is index 0)
    const prevButton = pagination.childNodes[1].childNodes[1]
    fireEvent.click(prevButton)
    expect(screen.getByLabelText('Last page of results')).toBeTruthy()
  })
})

const defaultProps = {
  startIndex: 3,
  showControls: true,
  showViewAll: true,
  testId: 'pagination',
}
