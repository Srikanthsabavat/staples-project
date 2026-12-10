import React, { useState, useEffect, useCallback } from 'react';
import PropTypes from 'prop-types';
import isEmpty from 'lodash/isEmpty';
import { Column } from 'staples-ui/dist/components/Grid/Grid';
import Tabs from './tabs';
import { SparqHeader } from '../../commonComponents/utils/getSparqHeader';
import styled from 'styled-components';
import { typography } from 'staples-ui/dist/styles/fonts';
import { colors } from 'staples-ui/dist/styles/colors';
import { mixinBreakpoint } from 'staples-ui/dist/styles/spacing';


const BenefitsNavBar = ({ tabsData, onClick, userContact }) => {
    const [showSticky, setShowSticky] = useState(false);
    const [activeTab, setActiveTab] = useState(1);

    const getLoggedInUserInfo = () => {
        if (!isEmpty(userContact) && userContact.firstName) {
            return `${userContact.firstName} ${userContact.lastName}!`;
        }
        return null;
    };

    const setStickyHeader = useCallback(() => {
        const benefitsPageHeader = document.getElementById('benefitsWelcome');
        const navbar = document.getElementById('stickyNonXs') || document.getElementById('stickyXs');
        if (!navbar) return;
        const scrollTop = window.pageYOffset + 72;
        const fixedNavThreshold = benefitsPageHeader.offsetTop + benefitsPageHeader.offsetHeight;//navbar.offsetTop;// + navbar.offsetHeight;

        setShowSticky(scrollTop > fixedNavThreshold);
    }, []);

    useEffect(() => {
        window.addEventListener('scroll', setStickyHeader);
        return () => {
            window.removeEventListener('scroll', setStickyHeader);
        };
    }, [setStickyHeader]);

    const handleClick = (tabId, divID) => {
        setActiveTab(tabId);
        onClick(divID);
    };

    const isActive = (id) => activeTab === id;

    const welcomeName = getLoggedInUserInfo();
    // const sparHeaderOffset = SparqHeader.isplusBenefitsPage() ? ;
    // const sparHeaderOffset =
    // SparqHeader.isSparqHeaderLoaded() ||
    // SparqHeader.isplusBenefitsPage();

    return (
        <Column span={12} noMargin>
            <UserHeading id="benefitsWelcome"
                aria-label={`${'Welcome to the'} ${SparqHeader.isplusBenefitsPage() ? 'Plus' : 'SBA'} ${'Benefits page'} ${welcomeName ? welcomeName : ''}`}>

                {welcomeName ? <span>Welcome back, {welcomeName}</span> : <span>Welcome back!</span>}
            </UserHeading>


            <Column spanXS={12} spanSM={12} spanMD={12} spanLG={12} noMargin>
                <NavBar
                    id="stickyNonXs" $sticky={showSticky}>
                    <NavBarContent>
                        {tabsData?.tabs && (
                            <NavBarContainer tabCount={tabsData.tabs.length}>
                                {tabsData.tabs.map((tab, key) => (
                                    <Tabs
                                        key={key}
                                        name={tab.name}
                                        href={tab.href}
                                        isActive={isActive(tab.id)}
                                        onActiveTab={() => handleClick(tab.id, tab.href)}
                                    />
                                ))}
                            </NavBarContainer>
                        )}
                    </NavBarContent>
                </NavBar>
            </Column>
        </Column>
    );
};

BenefitsNavBar.defaultProps = {
    tabsData: {},
    onClick: () => {},
    userContact: {}
};

BenefitsNavBar.propTypes = {
    tabsData: PropTypes.object,
    onClick: PropTypes.func,
    userContact: PropTypes.object
};

export default BenefitsNavBar;


const UserHeading = styled.h1`
  font-size: 28px;
  text-align: center;
  padding: 30px 0;
  line-height: 30px;
  margin: 0 10px;
  font-family: ${typography.type.motiva_medium};
`;

const NavBar = styled.div`
    width: calc(100% - 36px);
    max-width: calc(1440px - 36px); 
    margin: auto;
    /* padding: 0 18px; */
    
    ${({ $sticky }) => (
        $sticky ? `
            position: fixed;
            z-index: 9995;
            top: 72px;
            background-color: ${colors.light_gray_1};
        ` : ''
    )}

    ${({ $sparHeaderOffset }) => (
        $sparHeaderOffset &&
        `
        top: 60px;
        `)}
`;

const NavBarContent = styled.div`
    background-color: ${colors.light_gray_1};
`;

const NavBarContainer = styled.div`
    width: auto;
    height: 60px;
    display: flex;
    justify-content: center;
    align-items: center;
    margin: auto;
    overflow: auto;

    --tab-count: ${({ tabCount = 2 }) => tabCount};

    > * {
        flex-basis: calc(100% / (var(--tab-count) + 1));
    }

    @media (max-width: ${mixinBreakpoint.lg}) {
        width: 60%;
    }
`;

