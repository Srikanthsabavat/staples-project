import React, { useCallback, useMemo } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Icon } from 'staples-ui/dist/components/Icon/Icon';
import { Column } from 'staples-ui/dist/components/Grid/Grid';
import Link from '@ecuf/common/src/components/link';

import QSRCONSTANTS from '../../constants';
import styles from './qsrBenefitSection.scss';
import uiStyles from 'staples-ui/dist/styles/colors';
import { GetPlatform } from '../../../../commonComponents/utils/getPlatform';
import { linkTrack } from '../../../../common/analytics/redux/actions';
import { linkTrackModel } from '../../../../common/analytics/linkTrackModel';


const QsrBenefitSection = () => {
  const dispatch = useDispatch();

  // Using useSelector to access the redux state
  const { benefits, viewAllBenefitsLink, membershipType } = useSelector((state) => ({
    benefits: state.qsr.benefits,
    viewAllBenefitsLink: state.qsr.viewAllBenefitsLink,
    membershipType: state.qsr.membershipType,
  }));

  // Memoizing the membership class name
  const membClassName = useMemo(() => {
    return membershipType === 'SELECT' ? 'selectSec' : 'premiumSec';
  }, [membershipType]);

  // Memoizing the className depending on membershipType
  const getClassName = useCallback(() => {
    if (membershipType === 'PREMIUM') return 'uiStyles__background_premium';
    if (membershipType === 'SELECT') return 'uiStyles__background_select';
    return '';
  }, [membershipType]);

  // Function to track links for analytics
  const analyticsLinkTrack = useCallback((href, analyticsLinkName) => {
    const analyticsModel = linkTrackModel(href, analyticsLinkName);
    dispatch(linkTrack(analyticsModel));
  }, [dispatch]);

  // Get the formatted analytics text based on membership type
  const getAntTxt = useCallback(
    (antTxt) => {
      if (membershipType === 'PREMIUM') return `Premium${antTxt}`;
      if (membershipType === 'SELECT') return `Select${antTxt}`;
      return '';
    },
    [membershipType]
  );

  // Memoizing the aria label string
  const stringLink = useMemo(() => GetPlatform.appendStringInAriaLabel(), []);

  // Conditional rendering optimization for used and unused benefits
  const renderBenefits = useCallback((benefitsList, title, benefitType) => (
    <div className={styles[benefitType]}>
      <p className={styles.benTitle}>{title}</p>
      {benefitsList.map((benefit, index) => (
        <div key={index} className={styles.benCont}>
          <span className={styles.benImg}></span>
          {benefit.benefit === '$11.99 for top K-Cup® pods, 24/PK' ? (
            <div className={styles.benTxt}>{QSRCONSTANTS.QSR.KCUPS}</div>
          ) : (
            <div className={styles.benTxt} dangerouslySetInnerHTML={{ __html: benefit.benefit }}></div>
          )}
        </div>
      ))}
    </div>
  ), []);

  return (
    <Column spanXS={12} spanSM={12} spanMD={12} spanLG={12}>
      {benefits && (
        <div className={styles.befitUsage}>
          <h2 className={`${styles.title} ${getClassName()} ${uiStyles?.colors?.white}`}>
            Benefits Usage
          </h2>
          <div className={`${uiStyles?.colors?.light_gray_1} ${styles.benUsageSec} ${styles[membClassName]}`}>
            <Column spanXS={12} spanSM={12} spanMD={12} spanLG={12}>
              {benefits.usedBenefits && benefits.usedBenefits.length > 0 && 
                renderBenefits(benefits.usedBenefits, 'Congrats, you saved on these items!', 'benUsed')
              }
              {benefits.unusedBenefits && benefits.unusedBenefits.length > 0 && 
                renderBenefits(benefits.unusedBenefits, "Don't forget about these great benefits", 'notBenUsed')
              }
              {viewAllBenefitsLink && (
                <div className={styles.anchorLinkWrapper}>
                  <Link
                    target="_blank"
                    tabIndex="0"
                    role="presentation"
                    aria-label={`${stringLink} View all benefits`}
                    className={`${styles.anchorlink} ${styles.viewAllbenlink}`}
                    href={viewAllBenefitsLink}
                    onClick={() => analyticsLinkTrack(viewAllBenefitsLink, getAntTxt('viewAllbenefits'))}
                  >
                    View all benefits
                    <span className={styles.caretRight} aria-hidden="true">
                      <Icon name="caret_right" size={10} color="premium" />
                    </span>
                  </Link>
                </div>
              )}
            </Column>
          </div>
        </div>
      )}
    </Column>
  );
};

export default QsrBenefitSection;
