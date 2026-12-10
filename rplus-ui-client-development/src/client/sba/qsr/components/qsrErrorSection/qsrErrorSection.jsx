import React, { useCallback, useMemo } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import Link from '@ecuf/common/src/components/link';
import { Icon } from 'staples-ui/dist/components/Icon/Icon';
import { Column } from 'staples-ui/dist/components/Grid/Grid';

import styles from './qsrErrorSection.scss';
import uiStyles from 'staples-ui/dist/styles/colors';
import { linkTrack } from '../../../../common/analytics/redux/actions';
import { linkTrackModel } from '../../../../common/analytics/linkTrackModel';
import { GetPlatform } from "../../../../commonComponents/utils/getPlatform";


const QsrErrorSection = () => {
  const dispatch = useDispatch();

  // Select state using useSelector (Redux hook)
  const techError = useSelector(state => state.qsr.techError);
  const error = useSelector(state => state.qsr.error);
  const errorInfo = useSelector(state => state.qsr.errorInfo);

  // Memoize the platform string to prevent recalculating on every render
  const stringLink = useMemo(() => GetPlatform.appendStringInAriaLabel(), []);

  // useCallback to memoize the link tracking function to avoid unnecessary re-renders
  const handleLinkTrack = useCallback((href, analyticsLinkName) => {
    const analyticsModel = linkTrackModel(href, analyticsLinkName);
    dispatch(linkTrack(analyticsModel));
  }, [dispatch]);

  if (!techError && !error) {
    return null; // If there's no error, return null to avoid unnecessary rendering
  }

  return (
    <Column spanXS={12} spanSM={12} spanMD={12} spanLG={12}>
      <div className={styles.errContainer}>
        <div className={`${uiStyles?.colors?.light_gray_1} ${styles.errorSec}`}>
          <Column spanXS={9} spanSM={9} spanMD={9} spanLG={9}>
            <div className={styles.errCont}>
              <div className={styles.errTitle}>
                Sorry! We aren't able to generate a Quarterly Statement right now.
              </div>
              <div>
                <p className={styles.errMsg}>Why am I seeing this message?</p>
                <div className={styles.displayflex}>
                  <div className={styles.errTxtCon}>
                    <div className={styles.newMem}>You’re a new member</div>
                    <p className={styles.subtxt}>
                      Your Quarterly Statement will be ready once you’ve been a member for at least 90 days.
                    </p>
                    <p className={styles.errMsges}>
                      Check back then to learn about all the ways you’ve saved!
                    </p>
                  </div>
                  <div>
                    <div className={styles.newMem}>Technical Glitch</div>
                    <p className={styles.subtxt}>
                      If you’ve been a member for more than 90 days, we may be having a temporary issue retrieving your data.
                    </p>
                    <p className={styles.errMsges}>Please try again later.</p>
                  </div>
                </div>
                {errorInfo?.viewAllBenefitslink && (
                  <div className={styles.link}>
                    <Link
                      href={errorInfo.viewAllBenefitslink}
                      role="presentation"
                      aria-label={`${stringLink} View all benefits`}
                      className={styles.anchorlink}
                      onClick={() => handleLinkTrack(errorInfo.viewAllBenefitslink, 'viewallbenefits')}
                    >
                      View all benefits
                    </Link>
                    <span aria-hidden="true">
                      <Icon name="caret_right" size={10} color="premium" />
                    </span>
                  </div>
                )}
              </div>
            </div>
          </Column>
        </div>
      </div>
    </Column>
  );
};

export default QsrErrorSection;
