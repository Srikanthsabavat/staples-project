import React, { useContext, useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import styles from './search.scss';
import SearchBar from './searchBar';
import adobeAPI from '../../services/adobeRecommendations';
import * as customPickConstants from '../config/constants';
import CustomPickOptionsGrid from './custom-pick-options-grid';
import { NotificationBubble } from 'staples-ui/dist/components/NotificationBubble/NotificationBubble';
import SelectedCustomPicks from './selected-custom-picks';
import { linkTrack } from '../../common/analytics/redux/actions';
import { linkTrackModel } from '../../common/analytics/linkTrackModel';
import { detectIE } from '../../utils/dispatch-hydration-complete';
import { useServiceContext } from '../../common/helpers';
import CustomSpinner from '@euf/ele-loyalty/src/components/spinner/spinner';
import CustomPickContext from '../custom-pick-context';

const QUERY = {
    SUGGESTED: { searchMode: customPickConstants.MODE_SUGGESTED, superCategory: 'Popular Categories' },
    BREAK_ROOM: { searchMode: customPickConstants.MODE_CATEGORIES, superCategory: customPickConstants.CATEGORY_BREAK_ROOM },
    OFFICE_SUPPLIES: { searchMode: customPickConstants.MODE_CATEGORIES, superCategory: customPickConstants.CATEGORY_OFFICE_SUPPLIES },
    CLEANING: { searchMode: customPickConstants.MODE_CATEGORIES, superCategory: customPickConstants.CATEGORY_CLEANING }
};

const SlotsAndSearch = () => {
    const [customPickList, setCustomPickList] = useState([]);
    const [isLoading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [isStickky, setSticky] = useState(false);
    const [searchQuery, setSearchQuery] = useState(QUERY.SUGGESTED);
    const { loadingCustomPicks, submittingCustomPicks } = useContext(CustomPickContext);
    const serviceContext = useServiceContext();
    const dispatch = useDispatch();

    useEffect(() => {
        const stickyListener = () => {
            setSticky(window.scrollY > 350);
        };
        if (detectIE()) {
            window.addEventListener('scroll', stickyListener);
        }

        return () => {
            detectIE() && window.removeEventListener('scroll', stickyListener);
        };
    }, []);

    useEffect(() => {
        loadRecommendations();
    }, [searchQuery]);

    const analyticsLinkTrack = (href, analyticsLinkName) => {
        const analyticsModel = linkTrackModel(href, analyticsLinkName);
        dispatch(linkTrack(analyticsModel));
    };

    const getMboxes = () => (searchQuery.searchMode === customPickConstants.MODE_SUGGESTED ? 'REWARDS_PLUS_1_DOTCOM' : 'REWARDS_PLUS_SC_DOTCOM');

    const getSuperCategoryId = () => (searchQuery.searchMode === customPickConstants.MODE_CATEGORIES ? `SC${searchQuery.superCategory}` : '');

    const getRequest = () => (
        {
            configValues: {},
            serviceContext,
            query: {
                number: 99, // 99 = max allowed
                mboxes: getMboxes(),
                superCategoryId: getSuperCategoryId(),
                inputs: {
                    minPromoPercentage: 5,
                    sparq: true,
                    customCISResponse: { suffixCodes: ['RPLUS:PP'] }
                }
            }
        }
    );

    const loadRecommendations = () => {
        setError(null);
        setLoading(true);

        adobeAPI.getAdobeRecommendations(getRequest())
            .then((resp) => {
                const items = resp.data ?? [];
                setCustomPickList([...items]);
                if (items.length === 0) {
                    setError(`Sorry, we can't find any "${customPickConstants.SEARCH_TITLE[searchQuery.superCategory] ?? customPickConstants.SEARCH_TITLE.default}" right now.`);
                }
            })
            .catch((err) => {
            // eslint-disable-next-line no-console
                console.error('Error in Get Custom Pick Recommendations', err);
                // Show no results:
                setError(customPickConstants.SEARCH_ERROR.network_err_msg);
            })
            .finally(() => {
                setLoading(false);
            });
    };

    const setModeSuggested = () => {
        analyticsLinkTrack('/', `Suggested for you`);
        setSearchQuery(QUERY.SUGGESTED);
    };

    const setModeCategory = (superCategory) => {
        analyticsLinkTrack('/', `Popular Categories: ${superCategory}`);
        const query = Object.values(QUERY).find((query) => query.superCategory === superCategory);
        if (!query) {
            console.error(`No query found for superCategory: ${superCategory}`);
            return;
        }
        setSearchQuery(query);
    };

    return (
        <>
            <div id={styles.sticky_section} className={!isStickky ? styles.sticky_sec : styles.sticksec_forIE}>
                <SelectedCustomPicks />

                <SearchBar
                    searchMode={searchQuery.searchMode}
                    superCategory={searchQuery.superCategory}
                    setModeSuggested={setModeSuggested}
                    setModeCategory={setModeCategory}
                />
            </div>

            <div className={styles.searchContainer}>
                {error && <NotificationBubble variant={'failure'}>{error}</NotificationBubble>}
                {customPickList.length > 0 && (
                    <CustomPickOptionsGrid
                        customPickList={customPickList}
                        superCategory={searchQuery.superCategory}
                    />

                )}
                {(isLoading || loadingCustomPicks || submittingCustomPicks) && <CustomSpinner show overlay={true} isSpinnerAbsolute />}
            </div>
        </>
    );
};

export default SlotsAndSearch;
