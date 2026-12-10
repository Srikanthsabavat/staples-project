
import React, { useCallback, useRef, useState } from 'react';
import PropTypes from 'prop-types';
import { Tabs, Row, Column, Button } from 'staples-ui';
import { colors } from 'staples-ui/dist/styles/colors';
import { Header } from './slp-offers-tabs.styles';
import SLPOffersList from './slp-offers-list';
import { SLPInvokeAnalytics } from '../../redux/actions';
import { ActivateCheck } from './slp-offers-card-template';

const SLPOffersTabs = ({ apiProxy = 'rewards', simulate_xs }) => {
    const targettedRef = useRef();
    const [allTargettedActivated, setAllTargettedActivated] = useState(false);
    const [isActivatingAll, setActivatingAll] = useState(false);
    const [isError, setError] = useState(false);
    const [offersCount, setOfferCount] = useState(0);

    const activateAll = useCallback(async () => {
        setActivatingAll(true);
        await targettedRef.current?.activateAllOffers?.();
        setActivatingAll(false);
    }, [targettedRef.current]);

    const onLoadSuccess = (loadSuccess) => {
        setError(!loadSuccess);
    };

    const totalOffers = (count) => {
        setOfferCount(count);
    };

    const ActivateButtonLayout = () => (<Header>
        {!allTargettedActivated ? !isError && (
            <Button
                size={'sm'}
                variant={'outlined'}
                textColor={'easy_rewards'}
                customCSS={`border-color: ${colors.easy_rewards};&:hover {
                    text-decoration: none !important;
                  };`}
                disabled={isActivatingAll}
                onClick={activateAll}
            >Activate All</Button>
        ) : (
            <>
                {/* <CircleIcon name={'check'} color={'easy_rewards'} iconColor={'white'} size={10} /> */}
                <ActivateCheck />
                <span>Activated all</span>
            </>
        )}
    </Header>);

    const tabs = [
        { title: 'For you', content: <SLPOffersList
            ref={targettedRef}
            offerType={'TARGETED/RECYCLING'}
            columnCount={3}
            showViewAll={true}
            apiProxy={apiProxy}
            onAllActivated={() => setAllTargettedActivated(true)}
            simulate_xs={simulate_xs}
            onLoadSuccess={onLoadSuccess}
            totalOffers={totalOffers} />
        },

        { title: 'More offers', content:  <SLPOffersList
            offerType={'MASS/RECYCLING'}
            columnCount={3}
            showViewAll={true}
            apiProxy={apiProxy}
            simulate_xs={simulate_xs} />
        }
    ];

    return (<>
        <Row>
            <Column>
                <Tabs defaultTab={0}>

                    <Tabs.TabContainer>

                        {tabs.map((tab, index) => (
                            <Tabs.Tab role="tablist" key={tab.title} index={index} tabsData={tabs} onClick={() => {
                                SLPInvokeAnalytics({
                                    type: 'LINK_TRACK',
                                    payload: {
                                        linkTo: '#',
                                        text:  `OffersTab: ${tab.title}`
                                    }
                                });
                            }}>{tab.title}</Tabs.Tab>
                        ))}

                    </Tabs.TabContainer>

                    <Tabs.TabContentContainer>

                        {tabs.map((tab, index) => (
                            <Tabs.TabContent key={tab.title} index={index}>
                                {offersCount > 0 && index === 0 && <ActivateButtonLayout />}
                                {tab.content}
                            </Tabs.TabContent>
                        ))}

                    </Tabs.TabContentContainer>
                </Tabs>
            </Column>
        </Row>
    </>);
};

SLPOffersTabs.propTypes = {
    apiProxy: PropTypes.string,
    simulate_xs: PropTypes.bool
};

export default SLPOffersTabs;