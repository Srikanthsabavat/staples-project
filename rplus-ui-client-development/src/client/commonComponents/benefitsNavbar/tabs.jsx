import React from 'react';
import PropTypes from 'prop-types';
import styled from 'styled-components';
import Link from '@ecuf/common/src/components/link';
import { colors } from 'staples-ui/dist/styles/colors';
import { mixinBreakpoint } from 'staples-ui/dist/styles/spacing';

// isActive is not currently changing tab appearance aside from the default active style
const Tabs = ({ isActive=false, name='Savings dashboard', onActiveTab }) => (
    <NavTab isActive={isActive} onClick={() => onActiveTab?.()}>
        <Link tabIndex="-1" href="javascript:void(0)">{name}</Link>
    </NavTab>
);

Tabs.propTypes = {
    isActive: PropTypes.bool,
    name: PropTypes.string,
    onActiveTab: PropTypes.func
};

export default Tabs;

const NavTab = styled.div`
  font-size: 16px;
  line-height: 18px;
  padding: 0 20px;
  background-color: ${colors.light_gray_1};
  text-align: center;

  a {
    color: ${colors.dark_gray_1};
    text-decoration: underline;

    &:hover {
      color: ${colors.black};
      cursor: pointer;
    }
  }

  ${mixinBreakpoint('sm', `
	    font-size: 14px;
  `)}

  ${mixinBreakpoint('xs', `
	    font-size: 12px;
  `)}
`;
