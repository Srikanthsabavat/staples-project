import PropTypes from 'prop-types'
import React from 'react'
import { Footer as StyledFooter } from '../BottomSheet.styles'

const Footer = ({ children, customCSS }) => (
  <StyledFooter
    data-sui
    customCSS={customCSS}
    data-testid="footer-root"
  >{children}</StyledFooter>
)

Footer.propTypes = {
  children: PropTypes.node.isRequired,
  customCSS: PropTypes.oneOfType([PropTypes.string, PropTypes.object]),
}

export default Footer
