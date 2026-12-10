import React, { useEffect, useState } from 'react';
import SlotsAndSearch from '../components/slots-and-search';
import Faqs from '../components/faqs';
import styles from './custom-pick-page.scss';
import TermsAndConditions from '../components/terms-and-conditions';
import { Container } from 'staples-ui/dist/components/Grid/Grid';
import { Icon } from 'staples-ui/dist/components/Icon/Icon';
import Banner from '../components/banner';
import { dotcomAnalytics } from '../../common/analytics/dotcomAnalytics';
import analytics from '../../common/analytics/analytics';
import { CustomPickContextWrapper } from '../custom-pick-context';

const CustomPickPageContent = () => {
    const [navigateTop, setNavigateTop] = useState(false);

    useEffect(() => {
        analytics.signalContentLoading();
        dotcomAnalytics.setPageAnalytics('rewardsplusskupage');
        const scrollListener = () => setNavigateTop(window.scrollY > 50);
        window.addEventListener('scroll', scrollListener);

        return () => window.removeEventListener('scroll', scrollListener);
    }, []);

    const handleNavigateTop = () => {
        if (typeof window !== 'undefined') {
            window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
        }
    };

    return (
        <CustomPickContextWrapper>

            <Banner />

            <SlotsAndSearch />

            <Container>
                <Faqs />
            </Container>

            <TermsAndConditions />

            {
                <div className={navigateTop ? styles.navigate_top : styles.display_none}
                    onClick={handleNavigateTop}>
                    <Icon name="caret_up" color="white" />
                    <span className={[styles.inner_navigate_top].join(' ')}>Navigate To Top</span>
                </div>
            }
        </CustomPickContextWrapper>
    );
};

export default CustomPickPageContent;

CustomPickPageContent.propTypes = {};