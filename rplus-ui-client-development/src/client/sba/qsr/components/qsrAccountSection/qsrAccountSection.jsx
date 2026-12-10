import React, { useCallback, useMemo } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Icon } from 'staples-ui/dist/components/Icon/Icon';
import { Column } from 'staples-ui/dist/components/Grid/Grid';
import Link from '@ecuf/common/src/components/link';

import styles from './qsrAccountSection.scss';
import sbaUtils from '../../../common/utils/sbaUtils';
import uiStyles from 'staples-ui/dist/styles/colors';
import { GetPlatform } from '../../../../commonComponents/utils/getPlatform';
import { linkTrack } from '../../../../common/analytics/redux/actions';
import { linkTrackModel } from '../../../../common/analytics/linkTrackModel';


const QsrAccountSection = () => {
  const dispatch = useDispatch();

  // Using useSelector to access the redux state
  const { accountInfo, membershipType, showReports } = useSelector((state) => ({
    accountInfo: state.qsr.accountInfo,
    membershipType: state.qsr.membershipType,
    showReports: state.qsr.showReports,
  }));

  // Memoizing className for performance optimization
  const getClassName = useMemo(() => {
    if (membershipType === 'PREMIUM') {
      return 'qsrAccountSection__premium';
    } else if (membershipType === 'SELECT') {
      return 'qsrAccountSection__select';
    }
    return '';
  }, [membershipType]);

  // Tracking analytics
  const analyticsLinkTrack = useCallback((href, analyticsLinkName) => {
    const analyticsModel = linkTrackModel(href, analyticsLinkName);
    dispatch(linkTrack(analyticsModel));
  }, [dispatch]);

  // Memoized aria-label string
  const stringLink = useMemo(() => GetPlatform.appendStringInAriaLabel(), []);

  // Memoized render function for account content
  const renderContent = useCallback(
    (item, index) => {
      switch (item.type) {
        case 'memberSince':
          return (
            <div key={index} className={styles.savingsInfo}>
              <div className={styles.accText}>{item.title}</div>
              <div className={styles.accValue}>{item.value}</div>
            </div>
          );
        case 'LTS':
          return (
            <div key={index} className={styles.savingsInfo}>
              <div className={styles.accText}>{item.title}</div>
              <div className={styles.accValue}>${sbaUtils.roundValue(item.value)}</div>
            </div>
          );
        case 'accUsers':
          return (
            <div key={index} className={styles.savingsInfo}>
              <div className={styles.accText}>{item.title}</div>
              <div className={styles.accValue}>{item.value}</div>
              <div className={`${styles.accText} ${styles.accUsers}`}>
                <Link
                  target="_blank"
                  tabIndex="0"
                  aria-label={`${stringLink} ${item.subTitle}`}
                  role="presentation"
                  className={styles.anchorlink}
                  href={item.link}
                  onClick={() => analyticsLinkTrack(item.link, 'addUsers')}
                >
                  {item.subTitle}
                  <span className={styles.caretRight} aria-hidden="true">
                    <Icon name="caret_right" size={10} color="premium" />
                  </span>
                </Link>
              </div>
            </div>
          );
        case 'viewreports':
          return showReports ? (
            <div key={index} className={styles.qsrlinks}>
              <p className={styles.linksTitle}>{item.title}</p>
              <p className={styles.linkSubtitle}>{item.subTitle}</p>
              {item.reports.map((link, linkIndex) => (
                <div className={styles.displayReportlinks} key={'qsra_' + linkIndex}>
                  <Link
                    target="_blank"
                    tabIndex="0"
                    aria-label={`${stringLink} ${link.report}`}
                    role="presentation"
                    className={`${styles.anchorlink} ${styles.linkDesc}`}
                    href={link.link}
                    onClick={() => analyticsLinkTrack(link.link, link.report)}
                  >
                    {link.report}
                    <span className={styles.caretRight} aria-hidden="true">
                      <Icon name="caret_right" size={10} color="premium" />
                    </span>
                  </Link>
                </div>
              ))}
            </div>
          ) : null;
        default:
          return null;
      }
    },
    [analyticsLinkTrack, showReports, stringLink]
  );

  return (
    <div className={styles.accountContainer}>
      <Column spanXS={12} spanSM={12} spanMD={12} spanLG={12}>
        {accountInfo && accountInfo.userInfo && (
          <div className={styles.accountInfo}>
            <Column spanXS={12} spanSM={12} spanMD={12} spanLG={12}>
              <h2 className={`${styles.title} ${getClassName} ${uiStyles?.colors?.white}`}>
                Account Information
              </h2>
              {accountInfo.userInfo.map((item, index) => renderContent(item, index))}
            </Column>
          </div>
        )}
      </Column>
    </div>
  );
};

export default QsrAccountSection;
