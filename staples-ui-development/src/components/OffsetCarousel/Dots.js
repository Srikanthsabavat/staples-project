import PropTypes from 'prop-types'
import React, { useState, useEffect } from 'react'
import { CarouselDotsButton, CarouselDots } from './Dots.styles'

export function Dots({
  activePage = 0,
  onClick = () => {},
  customCSS = null,
  id = '',
  numPages,
}) {
  const [page, setPage] = useState(activePage)

  useEffect(() => {
    setPage(activePage)
  }, [activePage])

  const setActivePage = (i) => {
    setPage(i)
    onClick(i)
  }

  const renderDots = () => {
    const dot = []
    for (let i = 0; i < numPages; i++) {
      dot.push(
        <CarouselDotsButton
          key={i}
          onClick={() => setActivePage(i)}
          isActive={i === page}
        />
      )
    }
    return dot
  }

  return (
    <CarouselDots
      data-sui
      id={id}
      customCSS={customCSS}
    >
      {renderDots()}
    </CarouselDots>
  )
}

Dots.propTypes = {
  numPages: PropTypes.number.isRequired,
  activePage: PropTypes.number,
  onClick: PropTypes.func,
  customCSS: PropTypes.string,
  id: PropTypes.string,
}
