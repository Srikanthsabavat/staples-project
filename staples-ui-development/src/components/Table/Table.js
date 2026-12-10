import PropTypes from 'prop-types'
import React, {
  useState,
  useRef,
  useEffect,
  useCallback,
  useImperativeHandle,
  forwardRef,
} from 'react'
import ArrowDownIcon from '../../icons/arrow-down'
import ArrowUpIcon from '../../icons/arrow-up'
import CancelIcon from '../../icons/cancel'
import ThumbsUpIcon from '../../icons/thumbs-up'
import {
  useShiftSelected,
  useSelected,
  useDebounce,
} from '../../utility/CustomHooks'
import { CANON_TO_EVENT_KEY, getEventKey, isSafari } from '../../utility/helpers'
import { Toggle } from '../Toggle/Toggle'
import CheckboxCell from './sub-components/CheckboxCell'
import CheckboxHeaderCell from './sub-components/CheckboxHeaderCell'
import TableCell from './sub-components/TableCell'
import TableContainer from './sub-components/TableContainer'
import TableEditCell from './sub-components/TableEditCell'
import TableHeader from './sub-components/TableHeader'
import TableHeaderCell from './sub-components/TableHeaderCell'
import TableHeaderRow from './sub-components/TableHeaderRow'
import TableRow from './sub-components/TableRow'
import TitleIcon from './sub-components/TitleIcon'
import ToggleCell from './sub-components/ToggleCell'
import ToggleHeaderCell from './sub-components/ToggleHeaderCell'
import {
  Title,
  Table as StyledTable,
  TableBody,
  CheckboxInput,
  StickyRightHeaderCellApprove, StickyRightHeaderCellDecline, StickyRightCellApprove, StickyRightCellDecline,
} from './Table.styles'

export const Table = forwardRef(({
  onClickHandler = () => { },
  isMultiSelect = false,
  selectable = false,
  isStickyHeader = false,
  moreOptions = false,
  showCopy = false,
  showDelete = false,
  showEdit = false,
  showMore = false,
  caption = '',
  height = 400,
  onScrollEnd = () => { },
  singleCheckboxEvent = () => { },
  selectAllCheckBoxEvent = () => { },
  disabledRows = [],
  customSort = undefined,
  allowShiftSelect = false,
  isToggle = false,
  isStickyColumnRight = false,
  stickyRightWidth = undefined,
  size = undefined,
  onApprove = () => { },
  onDecline = () => { },
  data,
  isStickyColumn,
  showRowCount,
  resetRowSelection,
}, ref) => {
  const defaultSortColumn = data.headings.findIndex((item) => item?.sortable)
  const [sortColumn, setSortColumn] = useState(
    defaultSortColumn !== -1 ? defaultSortColumn : null
  )
  const defaultSelectedRows = isToggle
    ? data.rows
      .map((row, idx) => (row[0] === true ? idx : null))
      .filter((idx) => idx !== null)
    : []
  const [selectedRows, setSelectedRows] = useState(defaultSelectedRows)
  const [sortOrder, setSortOrder] = useState('asc')
  const tableRef = useRef(null)

  const toggleRefs = useRef([])

  const { selected, change, isOverLimit } = useSelected(
    [],
    disabledRows,
    MAX_SELECTION
  )
  const [isShiftSelected, setIsShiftSelected] = useState(null)
  const allRowIndex = [...Array(data.rows.length)].map((_, i) => i)
  const onChange = useShiftSelected(allRowIndex, change)

  const handleHeaderClick = (column) => {
    if (column === sortColumn) {
      const newSortOrder = sortOrder === 'asc' ? 'desc' : 'asc'
      setSortOrder(newSortOrder)
      if (customSort) customSort(column, newSortOrder)
    } else {
      setSortColumn(column)
      setSortOrder('asc')
      if (customSort) customSort(column, 'asc')
    }
  }

  const handleHeaderKeyDown = (e, column) => {
    if (getEventKey(e) === CANON_TO_EVENT_KEY.enter) {
      handleHeaderClick(column)
    }
  }

  const isValidDate = (dateValue) => {
    const date = new Date(dateValue)
    return !isNaN(date.getTime())
  }

  const sortedData =
    sortColumn !== null && !customSort
      ? data.rows.sort((a, b) => {
        const valueA = a[sortColumn]
        const valueB = b[sortColumn]
        const valueADate = isValidDate(valueA) ? new Date(valueA) : null
        const valueBDate = isValidDate(valueB) ? new Date(valueB) : null

        if (valueA && sortOrder === 'asc') {
          return isValidDate(valueA)
            ? valueADate - valueBDate
            : valueA.localeCompare(valueB)
        } else if (valueB) {
          return isValidDate(valueB)
            ? valueBDate - valueADate
            : valueB.localeCompare(valueA)
        }
      })
      : data.rows

  const handleCheckboxChange = (event, id) => {
    if (allowShiftSelect) {
      onChange(event, id)
      setIsShiftSelected(event.target.checked)
    } else {
      const checked = event.target.checked
      const totalSelectedRows = checked
        ? [...selectedRows, id]
        : selectedRows.filter((rowId) => rowId !== id)
      setSelectedRows(totalSelectedRows)
      singleCheckboxEvent(totalSelectedRows, isOverLimit)
    }
  }

  const handleToggleChange = (event, id) => {
    const totalSelectedRows = selectedRows.includes(id)
      ? selectedRows.filter((rowId) => rowId !== id)
      : [...selectedRows, id]
    setSelectedRows(totalSelectedRows)
    singleCheckboxEvent(totalSelectedRows, isOverLimit)
  }

  const handleSelectAll = (event) => {
    setIsShiftSelected(null)
    const checked = event.target.checked
    if (checked) {
      const allRows = allRowIndex.filter(
        (selectedRow) => !disabledRows.includes(selectedRow)
      )
      setSelectedRows(allRows)
      selectAllCheckBoxEvent(allRows)
      if (allowShiftSelect) {
        change(checked, allRows)
      }
    } else {
      const allRows = allRowIndex.filter(
        (selectedRow) => !disabledRows.includes(selectedRow)
      )
      if (allowShiftSelect) {
        change(checked, allRows)
      }
      setSelectedRows([])
      selectAllCheckBoxEvent([])
    }
  }

  const rowLength = sortedData.length
  const bottomMenuLessRow = rowLength <= 3 ? 1 : 2
  const bottomMenuMoreRow = rowLength > 5 ? MIN_ROW : 3

  const handleScroll = useCallback(() => {
    const { scrollTop, clientHeight, scrollHeight } = tableRef.current
    if (Math.round(scrollTop) + clientHeight >= scrollHeight) {
      onScrollEnd()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const handleSafariScroll = () => {
    const { scrollTop, clientHeight, scrollHeight } = tableRef.current
    if (Math.round(scrollTop) + clientHeight === scrollHeight) {
      onScrollEnd()
    }
  }

  const debouncedHandleScrollEnd = useDebounce(handleSafariScroll, 100)

  useEffect(() => {
    if (isSafari()) {
      const handleScrollEnd = () => {
        debouncedHandleScrollEnd()
      }
      tableRef.current?.addEventListener('scroll', handleScrollEnd)
      return () => {
        tableRef.current?.removeEventListener('scroll', handleScrollEnd)
      }
    } else {
      tableRef.current?.addEventListener('scrollend', handleScroll)
      return () => {
        // eslint-disable-next-line react-hooks/exhaustive-deps
        tableRef.current?.removeEventListener('scrollend', handleScroll)
      }
    }
  }, [debouncedHandleScrollEnd, handleScroll])

  useEffect(() => {
    if (resetRowSelection) {
      setSelectedRows([])
      if (allowShiftSelect) {
        const allRows = allRowIndex.filter(
          (selectedRow) => !disabledRows.includes(selectedRow)
        )
        change(false, allRows)
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [resetRowSelection])

  useEffect(() => {
    if (allowShiftSelect) {
      const allRows = selected.filter(
        (selectedRow) => !disabledRows.includes(selectedRow)
      )
      setSelectedRows(allRows)
      if (isShiftSelected != null) {
        singleCheckboxEvent(allRows, isOverLimit)
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selected])

  const activeRows = []
  if (data && data.rows.length > 0) {
    data.rows.map((row, index) => {
      if (!disabledRows.includes(index)) {
        activeRows.push(row)
      }
    })
  }

  // imperative API on the table
  useImperativeHandle(
    ref,
    () => ({
      setSelectedRows: (rows, fireCallbacks = false) => {
        setSelectedRows(rows)
        if (isToggle) {
          for (let i = 0; i < toggleRefs.current.length; i++) {
            const tRef = toggleRefs.current[i]
            const shouldBeChecked = rows.includes(i)
            tRef?.setChecked?.(shouldBeChecked, fireCallbacks)
          }
        }
      },
      getSelectedRows: () => selectedRows.slice(),
      clearSelectedRows: (fireCallbacks = false) => {
        setSelectedRows([])
        if (isToggle) {
          toggleRefs.current.forEach((tRef) =>
            tRef?.setChecked?.(false, fireCallbacks)
          )
        }
      },
    }),
    [selectedRows, isToggle]
  )

  return (
    <div data-sui>
      {showRowCount && selected.length > 0 && (
        <TitleIcon isSticy={isStickyHeader}>
          {selected.length} Selected{' '}
        </TitleIcon>
      )}
      {showRowCount && selected.length === 0 && (
        <Title>{data.rows.length} Users </Title>
      )}
      <TableContainer
        isStickyHeader={isStickyHeader}
        rowCount={sortedData.length}
        moreOptions={moreOptions}
        tableRef={tableRef}
        height={height}
      >
        <StyledTable>
          {caption && <caption>{caption}</caption>}
          <TableHeader isStickyHeader={isStickyHeader}>
            <TableHeaderRow>
              {selectable && (
                <CheckboxHeaderCell
                  isStickyColumn={isStickyColumn}
                  selectable={selectable}
                >
                  {isMultiSelect && (
                    <CheckboxInput
                      type="checkbox"
                      aria-label="select all rows"
                      checked={
                        selectedRows.length === activeRows.length &&
                        activeRows.length > 0
                      }
                      disabled={activeRows.length === 0}
                      onChange={handleSelectAll}
                      data-testid="select-all"
                    />
                  )}
                </CheckboxHeaderCell>
              )}
              {data.headings.map((column, index) => {
                if ((size === 'xs' || size === 'sm') && isStickyColumnRight) {
                  const stickyWidth = stickyRightWidth || (size === 'xs' ? 50 : 100)
                  if (index === data.headings.length - 2) {
                    return (
                      <StickyRightHeaderCellApprove
                        key={index}
                        width={stickyWidth}
                        scope="col"
                      >
                        {size === 'xs' ? null : column.title}
                      </StickyRightHeaderCellApprove>
                    )
                  }
                  if (index === data.headings.length - 1) {
                    return (
                      <StickyRightHeaderCellDecline
                        key={index}
                        width={stickyWidth}
                        scope="col"
                      >
                        {size === 'xs' ? null : column.title}
                      </StickyRightHeaderCellDecline>
                    )
                  }
                }
                return (column.sortable ? (
                  <TableHeaderCell
                    isStickyColumn={isStickyColumn && index === 0}
                    onClick={() => handleHeaderClick(index)}
                    onKeyDown={(e) => handleHeaderKeyDown(e, index)}
                    key={index}
                    scope="col"
                    selectable={selectable}
                    tabIndex="0"
                  >
                    {column.title}{' '}
                    {sortColumn === index && (
                      <span>
                        {sortOrder === 'asc' ? (
                          <ArrowUpIcon
                            size={16}
                            color="color_gray_400"
                          />
                        ) : (
                          <ArrowDownIcon
                            size={16}
                            color="color_gray_400"
                          />
                        )}
                      </span>
                    )}
                  </TableHeaderCell>
                ) : isStickyColumn && index === 0 ? (
                  <TableHeaderCell
                    isStickyColumn={isStickyColumn}
                    key={index}
                    scope="col"
                    selectable={selectable}
                  >
                    {column.title}
                  </TableHeaderCell>
                ) : isToggle && index === 0 ? (
                  <ToggleHeaderCell
                    isStickyColumn={isStickyColumn}
                    key={index}
                    selectable={isToggle}
                    scope="col"
                  >
                    {column.title}
                  </ToggleHeaderCell>
                ) : (
                  <TableHeaderCell
                    key={index}
                    scope="col"
                  >
                    {column.title}
                  </TableHeaderCell>
                )
                )
              })}
              {moreOptions && (
                <TableHeaderCell
                  isStickyColumn={isStickyColumn}
                  isActionColumn={true}
                />
              )}
            </TableHeaderRow>
          </TableHeader>
          <TableBody>
            {sortedData.map((row, rowIndex) => (
              <TableRow
                key={rowIndex}
                isSelected={isToggle ? false : selectedRows.includes(rowIndex)}
              >
                {selectable && (
                  <CheckboxCell
                    isStickyColumn={isStickyColumn}
                    isSelected={selectedRows.includes(rowIndex)}
                    selectable={selectable}
                  >
                    <CheckboxInput
                      type="checkbox"
                      checked={selectedRows.includes(rowIndex)}
                      onChange={(event) =>
                        handleCheckboxChange(event, rowIndex)
                      }
                      disabled={disabledRows.includes(rowIndex)}
                      aria-label={`select row ${rowIndex + 1}`}
                    />
                  </CheckboxCell>
                )}
                {row.map((cellValue, index) => {
                  if ((size === 'xs' || size === 'sm') && isStickyColumnRight) {
                    const stickyWidth = stickyRightWidth || (size === 'xs' ? 50 : 100)
                    if (index === row.length - 2) {
                      return (
                        <StickyRightCellApprove
                          key={index}
                          width={stickyWidth}
                        >
                          <ThumbsUpIcon
                            onClick={() => onApprove(rowIndex)}
                            role="button"
                            aria-label="Approve"
                            size={24}
                            color="color_blue_500"
                          />
                        </StickyRightCellApprove>
                      )
                    }
                    if (index === row.length - 1) {
                      return (
                        <StickyRightCellDecline
                          key={index}
                          width={stickyWidth}
                        >
                          <CancelIcon
                            onClick={() => onDecline(rowIndex)}
                            role="button"
                            aria-label="Reject"
                            size={27}
                            color="color_black"
                          />
                        </StickyRightCellDecline>
                      )
                    }
                  }
                  return (
                    index === row.length - 1 && moreOptions ? (
                      <TableEditCell
                        row={row}
                        onClickHandler={onClickHandler}
                        key={index}
                        keyIndex={index}
                        hasBorder={
                          rowIndex < sortedData.length - 1 ||
                          sortedData.length <= MIN_ROW
                        }
                        isBottomRow={
                          (rowIndex >= rowLength - bottomMenuMoreRow &&
                            rowLength > MIN_ROW) ||
                          (rowLength > 2 &&
                            rowIndex >= rowLength - bottomMenuLessRow &&
                            rowLength <= MIN_ROW) ||
                          (rowLength > MAX_ROW && rowIndex > MIN_ROW)
                        }
                        showEdit={showEdit}
                        showDelete={showDelete}
                        showCopy={showCopy}
                        showMore={showMore}
                        rowIndex={rowIndex}
                      >
                        {cellValue}
                      </TableEditCell>
                    ) : isStickyColumn && index === 0 ? (
                      <TableCell
                        isStickyColumn={isStickyColumn}
                        isLink={data.headings[index].isLink}
                        isSelected={selectedRows.includes(rowIndex)}
                        key={index}
                        hasBorder={
                          rowIndex < sortedData.length - 1 ||
                          sortedData.length <= MIN_ROW
                        }
                        selectable={selectable}
                      >
                        {cellValue}
                      </TableCell>
                    ) : isToggle && index === 0 ? (
                      <ToggleCell
                        isStickyColumn={isStickyColumn}
                        key={index}
                        selected={cellValue}
                        selectable={selectable}
                      >
                        <Toggle
                          ref={(el) => (toggleRefs.current[rowIndex] = el)}
                          selected={cellValue}
                          disabled={disabledRows.includes(rowIndex)}
                          size="sm"
                          onChange={(event) =>
                            handleToggleChange(event, rowIndex)
                          }
                          customCSS={'justify-content: center;'}
                        >
                          <Toggle.Button />
                        </Toggle>
                      </ToggleCell>
                    ) : (
                      <TableCell
                        isLink={data.headings[index].isLink}
                        isSelected={selectedRows.includes(rowIndex)}
                        key={index}
                        hasBorder={
                          rowIndex < sortedData.length - 1 ||
                          sortedData.length <= MIN_ROW
                        }
                      >
                        {cellValue}
                      </TableCell>
                    )
                  )
                })}
              </TableRow>
            ))}
          </TableBody>
        </StyledTable>
      </TableContainer>
    </div>
  )
})

export const MIN_ROW = 4
export const MAX_ROW = 10
export const MAX_SELECTION = 1000

Table.propTypes = {
  data: PropTypes.object.isRequired,
  onClickHandler: PropTypes.func,
  isMultiSelect: PropTypes.bool,
  selectable: PropTypes.bool,
  isStickyHeader: PropTypes.bool,
  moreOptions: PropTypes.bool,
  showEdit: PropTypes.bool,
  showDelete: PropTypes.bool,
  showCopy: PropTypes.bool,
  showMore: PropTypes.bool,
  isStickyColumn: PropTypes.bool,
  caption: PropTypes.string,
  resetRowSelection: PropTypes.bool,
  height: PropTypes.number,
  onScrollEnd: PropTypes.func,
  singleCheckboxEvent: PropTypes.func,
  selectAllCheckBoxEvent: PropTypes.func,
  disabledRows: PropTypes.arrayOf(PropTypes.number),
  customSort: PropTypes.func,
  allowShiftSelect: PropTypes.bool,
  isToggle: PropTypes.bool,
  isStickyColumnRight: PropTypes.bool,
  stickyRightWidth: PropTypes.number,
  size: PropTypes.oneOf(['xs', 'sm']),
  onApprove: PropTypes.func,
  onDecline: PropTypes.func,
}
