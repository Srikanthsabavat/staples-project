import PropTypes from 'prop-types'
import React, { useState, useEffect } from 'react'

import CaretLeftIcon from '../../icons/caret_left'
import CaretRightIcon from '../../icons/caret_right'
import { Dropdown } from '../Dropdown/Dropdown'
import {
  PaginationWrapper,
  PaginationText,
  PaginationControlWrapper,
  PaginationControl,
  CountText,
  ViewAll,
  SelectionContainer,
  PageNumber,
  FastForwardIconWrapper,
} from './Pagination.styles'

export function Pagination({
  startIndex = 1,
  showControls = true,
  showViewAll = true,
  customCSS = null,
  onPageSelect = () => { },
  id = '',
  size = 'lg',
  showLabel = true,
  customText = 'items',
  itemsPerPageOptions = [],
  totalItems,
  itemsPerPage,
  showFastForward = false,
  ...rest
}) {

  // constants
  const endItemNumber = startIndex * itemsPerPage

  // state
  const [startingItem, setStartingItem] = useState(
    startIndex ? (startIndex - 1) * itemsPerPage + 1 : 1
  )
  const [endingItem, setEndingItem] = useState(
    startIndex
      ? totalItems < endItemNumber
        ? totalItems
        : endItemNumber
      : itemsPerPage
  )
  const [currentPage, setCurrentPage] = useState(startIndex)
  const [totalPages, setTotalPages] = useState(0)
  const [pagesArr, setPagesArr] = useState([])
  const [itemsCount, setItemsCount] = useState(itemsPerPageOptions.length ? itemsPerPageOptions[0] : 0)

  // methods
  useEffect(() => {
    if (itemsPerPageOptions.length) {
      setTotalPages(
        Math.ceil(
          totalItems / (itemsCount ? isNaN(parseInt(itemsCount)) ? totalItems : itemsCount : itemsPerPageDefault)
        )
      )
    } else {
      setTotalPages(
        Math.ceil(
          totalItems / (itemsPerPage < 1 ? itemsPerPageDefault : itemsPerPage)
        )
      )
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [itemsCount, totalItems])

  useEffect(() => {
    setPagesArr(Array.from({ length: totalPages }, (_, i) => i + 1))
  }, [totalPages])

  useEffect(() => {
    setStartingItem((currentPage - 1) * itemsPerPage + 1)
    setEndingItem(currentPage * itemsPerPage)
  }, [currentPage, itemsPerPage])

  useEffect(() => {
    setCurrentPage(startIndex)
  }, [startIndex])

  const firstPageClickHandler = () => {
    onPageSelect(1, itemsCount)
    setCurrentPage(1)
  }

  const lastPageClickHandler = () => {
    onPageSelect(totalPages, itemsCount)
    setCurrentPage(totalPages)
  }

  const prevClickHandler = () => {
    onPageSelect(currentPage - 1, itemsCount)
    setCurrentPage(currentPage - 1)
  }

  const nextClickHandler = () => {
    onPageSelect(currentPage + 1, itemsCount)
    setCurrentPage(currentPage + 1)
  }

  const selectPage = (_, page) => {
    onPageSelect(page, itemsCount)
    setCurrentPage(page)
  }

  const selectView = (_, count) => {
    onPageSelect(1, count)
    setCurrentPage(1)
    setItemsCount(count)
  }

  const viewingAriaLabel = `Viewing ${startingItem}-${endingItem > totalItems ? totalItems : endingItem} of ${totalItems} items`

  return (
    <PaginationWrapper
      role="navigation"
      aria-label="Pagination"
      id={id}
      customCSS={customCSS}
      {...rest}
      data-sui
      style={{
        height:
          showControls && showLabel
            ? '81px'
            : !showControls && showLabel
              ? '26px'
              : showControls && !showLabel
                ? '40px'
                : 0,
      }}
    >
      {showLabel && (
        <PaginationText aria-label={viewingAriaLabel}>
          <div>
            Viewing
            {itemsPerPageOptions.length ? (
              <SelectionContainer size={size}>
                <Dropdown
                  label=""
                  options={itemsPerPageOptions}
                  onChange={selectView}
                  width={dropdownWidth}
                  defaultValue={itemsCount}
                />
              </SelectionContainer>
            ) : (
              <PageNumber>
                {startingItem}-{endingItem > totalItems ? totalItems : endingItem}
              </PageNumber>
            )}
            of <PageNumber>{totalItems}</PageNumber> {customText}
            {showViewAll && <ViewAll aria-label="View all">View all</ViewAll>}
          </div>
        </PaginationText>
      )}

      {showControls && (
        <PaginationControlWrapper showLabel={showLabel}>
          {showFastForward && (
            <PaginationControl
              aria-label={currentPage <= 1 ? 'First page of results, disabled' : 'First page of results'}
              onClick={firstPageClickHandler}
              onKeyDown={(e) => currentPage > 1 && (e.key === 'Enter' || e.key === ' ') && firstPageClickHandler()}
              disabled={currentPage <= 1}
              tabIndex={currentPage <= 1 ? -1 : 0}
              style={{ marginRight: '8px' }}
            >
              <FastForwardIconWrapper>
                <CaretLeftIcon
                  size={12}
                  color="color_gray_600"
                />
                <CaretLeftIcon
                  size={12}
                  color="color_gray_600"
                />
              </FastForwardIconWrapper>
            </PaginationControl>
          )}
          <PaginationControl
            aria-label={currentPage <= 1 ? 'Previous page of results, disabled' : 'Previous page of results'}
            onClick={prevClickHandler}
            onKeyPress={currentPage <= 1 ? null : prevClickHandler}
            disabled={currentPage <= 1}
            tabIndex={currentPage <= 1 ? -1 : 0}
          >
            <CaretLeftIcon
              size={15}
              color="color_gray_600"
            />
          </PaginationControl>
          <CountText>
            Page
            {/* {currentPage}  */}
            <SelectionContainer size={size}>
              <Dropdown
                defaultValue={currentPage}
                label=""
                id={`Pagination-dp-${id}`}
                options={pagesArr}
                onChange={(e, page) => selectPage(e, page)}
                width={dropdownWidth}
              />
            </SelectionContainer>
            of {totalPages}
          </CountText>

          <PaginationControl
            aria-label={totalPages <= currentPage ? 'Next page of results, disabled' : 'Next page of results'}
            onClick={nextClickHandler}
            onKeyPress={totalPages <= currentPage ? null : nextClickHandler}
            disabled={totalPages <= currentPage}
            aria-disabled={totalPages <= currentPage}
            tabIndex={totalPages <= currentPage ? -1 : 0}
          >
            <CaretRightIcon
              size={15}
              color="color_gray_600"
            />
          </PaginationControl>
          {showFastForward && (
            <PaginationControl
              aria-label={totalPages <= currentPage ? 'Last page of results, disabled' : 'Last page of results'}
              onClick={lastPageClickHandler}
              onKeyDown={(e) => currentPage < totalPages && (e.key === 'Enter' || e.key === ' ') && lastPageClickHandler()}
              disabled={totalPages <= currentPage}
              aria-disabled={totalPages <= currentPage}
              tabIndex={totalPages <= currentPage ? -1 : 0}
              style={{ marginLeft: '8px' }}
            >
              <FastForwardIconWrapper>
                <CaretRightIcon
                  size={12}
                  color="color_gray_600"
                />
                <CaretRightIcon
                  size={12}
                  color="color_gray_600"
                />
              </FastForwardIconWrapper>
            </PaginationControl>
          )}
        </PaginationControlWrapper>
      )}
    </PaginationWrapper>
  )
}

// constants
const itemsPerPageDefault = 10
const dropdownWidth = '86px'

Pagination.propTypes = {
  totalItems: PropTypes.number.isRequired,
  itemsPerPage: PropTypes.number.isRequired,
  startIndex: PropTypes.number,
  showControls: PropTypes.bool,
  showViewAll: PropTypes.bool,
  customCSS: PropTypes.string,
  onPageSelect: PropTypes.func,
  id: PropTypes.string,
  size: PropTypes.oneOf(['sm', 'lg']),
  showLabel: PropTypes.bool,
  customText: PropTypes.string,
  itemsPerPageOptions: PropTypes.array,
  showFastForward: PropTypes.bool,
}
