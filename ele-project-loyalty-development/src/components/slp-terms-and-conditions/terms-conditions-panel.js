import React, { useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import styled, { css } from 'styled-components';
import { Tabs } from 'staples-ui';
import client from '../../apis/axios-instance';
import TermsConditionsContent from './terms-conditions-content';
import { LoadErrorPanel, LoadingPanel } from '../common/drawer-comps';
import { DOTCOM_TERMS, PLUS_TERMS, SLP_TERMS, BPC_TERMS_V2, SBO_TERMS } from '../../helpers/cms-helpers';
import { mixinBreakpoint } from 'staples-ui/dist/styles/spacing';

const TermsAndConditionsPanel = ({ apiProxy='rewards', loyaltyOnly, isRPlus=false, isBPC=false, tabIndex=0 }) => {
    const [cmsData, setCMSData] = useState();
    const [isLoading, setLoading] = useState(false);
    const [isLoadError, setLoadError] = useState(false);
    const [reloadNeeded, setReloadNeeded] = useState(true);
    const parsedTabIndex = Number.parseInt(tabIndex, 10);
    const defaultIndex = Number.isNaN(parsedTabIndex) ? 0 : parsedTabIndex;

    const contentGetter = (type) => cmsData?.[type.index];
    const primaryContentType = isBPC ? BPC_TERMS_V2 : isRPlus ? PLUS_TERMS : SLP_TERMS;
    // SBO terms apply to every user except the BPC flavor.
    // Temporary: show ER+ tab only if the showSBO cookie is set to true
    const showSBOCookie = document.type === 'undefined' ? false : document.cookie.split(';').find((item) => item.trim().startsWith('showSBO'))?.split('=')[1];
    const showSBO = !isBPC && showSBOCookie === 'true';
    const TABS = [];
    if (!loyaltyOnly) {
        TABS.push({ type: DOTCOM_TERMS, label: 'Staples' });
    }
    TABS.push({ type: primaryContentType, label: 'Easy Rewards' });
    if (showSBO) {
        TABS.push({ type: SBO_TERMS, label: 'Easy Rewards Plus' });
    }

    const getCMSContent = () => {
        if (reloadNeeded) {
            setLoadError(false);
            setLoading(true);

            const experiences = TABS.filter((tab) => tab.type?.experience).map((tab) => tab.type.experience).join('+');
            client.get(`/${apiProxy}/common/api/slpCMSProxy/terms?experience=${experiences}`)
                .then((result) => {
                    const resultData = { ...(result.data ?? {}) };

                    // // Get hard-coded content:
                    // TABS.filter((tab) => tab.type.content).forEach((tab) => {
                    //     resultData = { ...resultData, ...tab.type.content };
                    // });

                    setCMSData(resultData);
                })
                .catch((error) => {
                    setLoadError(true);

                    console.error('Error getting terms content', error.message);
                })
                .finally(() => {
                    setLoading(false);
                    setReloadNeeded(false);
                });
        }
    };

    useEffect(getCMSContent, [reloadNeeded]);

    return isLoading ? (
        <LoadingPanel />
    ) : isLoadError ? (
        <LoadErrorPanel message={'Oops! There was a problem getting this information.'} onRetry={() => setReloadNeeded(true)} />
    ) : TABS.length === 1 ? (
        <ContainerSingle>
            <TermsConditionsContent contentGetter={() => contentGetter(primaryContentType)} />
        </ContainerSingle>
    ) : (
        <ContainerTabs>
            <Tabs defaultTab={defaultIndex} customCSS={TabsStyle} tabWidth={150}>
                <Tabs.TabContainer>
                    {TABS.map((tab, index) => (
                        <Tabs.Tab key={index} index={index} name={tab.label}>{tab.label}</Tabs.Tab>
                    ))}
                </Tabs.TabContainer>
                <Tabs.TabContentContainer>
                    {TABS.map((tab, index) => (
                        <Tabs.TabContent key={index} index={index}>
                            {tab.type ? (
                                <TermsConditionsContent contentGetter={() => contentGetter(tab.type)} />
                            ) : tab.module ? (
                                <tab.module />
                            ) : null
                            }

                        </Tabs.TabContent>
                    ))}
                </Tabs.TabContentContainer>
            </Tabs>
        </ContainerTabs>
    );
};

export default TermsAndConditionsPanel;

TermsAndConditionsPanel.propTypes = {
    apiProxy: PropTypes.string,
    loyaltyOnly: PropTypes.bool,
    isRPlus: PropTypes.bool,
    isBPC: PropTypes.bool,
    tabIndex: PropTypes.number
};

TermsAndConditionsPanel.defaultProps = {
    loyaltyOnly: false,
    isRPlus: false,
    tabIndex: 0
};

const ContainerSingle = styled.div`
    padding: 0 24px;
`;

const ContainerTabs = styled.div`
    height: 100%;
`;

const TabsStyle = css`
    height: 100%;
    display: flex;
    flex-direction: column;

    [role="tab"] {
        font-size: 16px;

        ${mixinBreakpoint('sm', `
            font-size: 14px;
        `)} 
    }

    > section {
        padding: 0 24px;
        overflow-x: hidden;

        > div {
            overflow-x: auto;
        }
    }
`;
