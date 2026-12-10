import React, { useCallback, useMemo } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Icon } from 'staples-ui';
import Link from '@ecuf/common/src/components/link';

import styles from './qsrWorkwinsSection.scss';
import uiStyles from 'staples-ui/dist/styles/colors';
import sbaUtils from '../../../common/utils/sbaUtils';
import { GetPlatform } from "../../../../commonComponents/utils/getPlatform";
import { linkTrack } from '../../../../common/analytics/redux/actions';
import { linkTrackModel } from '../../../../common/analytics/linkTrackModel';

const QsrWorkwinSsection = () => {
  const dispatch = useDispatch();

  // Accessing data from the Redux store using useSelector
  const { workwinsInfo } = useSelector((state) => ({
    workwinsInfo: state.qsr.workwinsInfo,
    viewAllPartPerks: state.qsr.viewAllPartPerks,
    membershipType: state.qsr.membershipType
  }));

  // Memoizing the stringLink value for performance optimization
  const stringLink = useMemo(() => GetPlatform.appendStringInAriaLabel(), []);

  // Tracking link clicks with memoization to prevent re-renders
  const analyticsLinkTrack = useCallback((href, analyticsLinkName) => {
    const analyticsModel = linkTrackModel(href, analyticsLinkName);
    dispatch(linkTrack(analyticsModel));
  }, [dispatch]);

  // Rendering content based on the item type
  const renderContent = useCallback((item, index) => {
    if (item.type === "employee") {
      return (
        <div key={index} className={styles.wwData}>
          <div className={styles.wwTxt}>
            <Link
              tabIndex="0"
              target="_blank"
              role="presentation"
              aria-label={`${stringLink} Register more employees`}
              href={item.value}
              onClick={() => analyticsLinkTrack(item.value, 'wwRegistermoreEmploy')}
              className={`${styles.anchorlink} ${styles.registermorelink}`}
            >
              {item.title}
              <span className={styles.caretRight} aria-hidden="true">
                <Icon name="caret_right" size={9} color="premium" />
              </span>
            </Link>
          </div>
        </div>
      );
    } else if (item.type === "savings") {
      return (
        <div key={index} className={styles.wwData}>
          <div className={`${styles.wwTxt} ${styles.wwsavtxt}`} dangerouslySetInnerHTML={{ __html: item.title }}></div>
          <div className={`${styles.wwValue} ${styles.wwsavValue}`}>${sbaUtils.roundValue(item.value)}</div>
        </div>
      );
    } else if (item.type === "link") {
      return (
        <div key={index} className={`${styles.wwnotUsed}`}>
          <div className={styles.wwnotUsedTxt}>{item.title}</div>
          <div className={styles.wwnotUsedLink}>
            <Link
              tabIndex="0"
              target="_blank"
              role="presentation"
              aria-label={`${stringLink} Learn more`}
              href={item.wwLearnMoreLink}
              onClick={() => analyticsLinkTrack(item.wwLearnMoreLink, 'wwnotusedLearnmore')}
              className={styles.anchorlink}
              dangerouslySetInnerHTML={{ __html: item.wwLearnMoreText }}
            >
              <span aria-hidden="true">
                <Icon name="caret_right" size={9} color="premium" />
              </span>
            </Link>
          </div>
        </div>
      );
    } else {
      return (
        <div key={index} className={styles.wwData}>
          <div className={styles.wwTxt}>{item.title}</div>
          <div className={styles.wwValue}>{item.value}</div>
        </div>
      );
    }
  }, [analyticsLinkTrack, stringLink]);

  return (
    <>
      {workwinsInfo && workwinsInfo.workWinsBreakDown && (
        <div className={styles.workwinsSection}>
          <h2 className={`${styles.title} ${uiStyles?.colors?.premium} ${uiStyles?.colors?.white}`}>
            <div>WorkWins<sup>TM</sup> Breakdown</div>
            {workwinsInfo.spendValue && (
              <div className={styles.totalSpend}>
                <span>Total WorkWins<sup>TM</sup> spend this quarter: </span>
                <span>${sbaUtils.roundValue(workwinsInfo.spendValue)}</span>
              </div>
            )}
          </h2>

          <div className={`${uiStyles?.colors?.light_gray_1} ${styles.workwinMeainsec}`}>
            {workwinsInfo.workWinsBreakDown.map((item, index) => renderContent(item, index))}
          </div>
        </div>
      )}
    </>
  );
};

export default QsrWorkwinSsection;
