import React, { useCallback } from 'react';
import { useSelector } from 'react-redux';
import sbaUtils from '../../common/utils/sbaUtils';
import logo from "../images/staples_logo.png";
import styles from './pdf.scss';
import QSRCONSTANTS from '../constants';
import ImportedImage from '@euf/ele-loyalty/src/components/common/imported-image';

const PDF = () => {
  // Using useSelector to access data from the Redux store
  const {
    savingsBreakdown,
    totalSpend,
    accountInfo,
    companyName,
    selectedQuartervalue,
    benefits,
    workwinsInfo
  } = useSelector((state) => ({
    savingsBreakdown: state.qsr.savingsBreakdown,
    totalSpend: state.qsr.totalSpend,
    accountInfo: state.qsr.accountInfo,
    companyName: state.qsr.companyName,
    selectedQuartervalue: state.qsr.selectedQuartervalue,
    benefits: state.qsr.benefits,
    workwinsInfo: state.qsr.workwinsInfo,
  }));

  // Memoizing content rendering functions
  const renderContent = useCallback((item, index) => {
    switch (item.type) {
      case 'quarterSavings':
        return (
          <tr key={index}>
            <td><span className={`${styles.savingsTitle} ${styles.qtrsavingsTitle}`}>{item.value.title}</span></td>
            <td><span className={`${styles.savingsVal} ${styles.qtrsavingsVal}`}>${sbaUtils.roundValue(item.value.value)}</span>
              {item.value.subValue && <div className={styles.savingSubVal} dangerouslySetInnerHTML={{ __html: item.value.subValue }} />}
            </td>
          </tr>
        );
      case 'lor':
      case 'ppp':
      case 'otherben':
        return (
          <tr key={index}>
            <td><span className={styles.savingsTitle}>{item.value.title}</span></td>
            <td><span className={styles.savingsVal}>${sbaUtils.roundValue(item.value.value)}</span>
              {item.value.subValue && <div dangerouslySetInnerHTML={{ __html: item.value.subValue }} />}
            </td>
          </tr>
        );
      default:
        return null;
    }
  }, []);

  const renderContentAccount = useCallback((item, index) => {
    switch (item.type) {
      case 'memberSince':
      case 'accUsers':
        return (
          <tr key={index}>
            <td>
              <div className={styles.accSec}>
                <div className={styles.accTitle}>{item.title}</div>
                <div className={styles.accVal}>{item.value}</div>
              </div>
            </td>
          </tr>
        );
      case 'LTS':
        return (
          <tr key={index}>
            <td>
              <div className={styles.accSec}>
                <div className={styles.accTitle}>{item.title}</div>
                <div className={styles.accVal}>${sbaUtils.roundValue(item.value)}</div>
              </div>
            </td>
          </tr>
        );
      default:
        return null;
    }
  }, []);

  const renderWorkWinsContent = useCallback((item, index) => {
    if (item.type === "savings") {
      return (
        <tr key={index} className={styles.wwData}>
          <td><span className={`${styles.wwTxt} ${styles.wwsavtxt}`} dangerouslySetInnerHTML={{ __html: item.title }} /></td>
          <td><div className={`${styles.wwValue} ${styles.wwsavValue}`}>${sbaUtils.roundValue(item.value)}</div></td>
        </tr>
      );
    }
    if (item.type !== "employee" && item.type !== "link") {
      return (
        <tr key={index} className={styles.wwData}>
          <td><div className={styles.wwTxt}>{item.title}</div></td>
          <td><div className={styles.wwValue}>{item.value}</div></td>
        </tr>
      );
    }
    return null;
  }, []);

  return (
    <div className={styles.pdfContainer}>
      <div id="pdfWrapper" className={styles.pdfContent}>
        {/* LOGO */}
        <div className={styles.logoWrapper}>
          <ImportedImage className={styles.logo} loadedImage={logo} alt="Staples Logo" />
        </div>
        {/* company and selected quarter */}
        <div className={styles.topSec}>
          <div className={styles.compName}>
            <span>{companyName}&#39;s</span>
            <div>Quarterly Statement</div>
          </div>
          <div className={styles.statementSec}>
            <div className={styles.disptimePeriod}>Statement Time Period:</div>
            <div className={styles.dispQtr}>{selectedQuartervalue}</div>
          </div>
        </div>
        <div className={styles.qsrSections}>
          <div className={styles.qsrleftSections}>
            {/* Savings Breakdown */}
            {savingsBreakdown && savingsBreakdown.length > 0 && (
              <table id="qsrpdfpage" className={styles.qsrPdf}>
                <tbody>
                  <tr>
                    <th className={styles.title} colSpan="2">
                      Savings Breakdown <br />
                      {totalSpend?.title && (
                        <span className={styles.savingsSpnedTitle}>
                          <span>{totalSpend.title}: </span><span>${sbaUtils.roundValue(totalSpend.value)}</span>
                        </span>
                      )}
                    </th>
                  </tr>
                  {savingsBreakdown.map(renderContent)}
                </tbody>
              </table>
            )}

            {/* Benefits Usage */}
            {benefits && (
              <table className={styles.benefitsPdf}>
                <tbody>
                  <tr>
                    <th className={styles.title} colSpan="1">Benefit Usage</th>
                  </tr>
                  {benefits.usedBenefits?.length > 0 && (
                    <tr>
                      <div className={styles.benUsed}>
                        <p className={styles.benTitle}>Congrats, you saved on these items!</p>
                        {benefits.usedBenefits.map((benefit, index) => (
                          <div key={index} className={styles.benCont}>
                            <span className={styles.benImg}></span>
                            <div className={styles.benTxt} dangerouslySetInnerHTML={{ __html: benefit.benefit }} />
                          </div>
                        ))}
                      </div>
                    </tr>
                  )}
                  {benefits.unusedBenefits?.length > 0 && (
                    <tr>
                      <div className={`${styles.notBenUsed} ${styles.benUsed}`}>
                        <p className={styles.benTitle}>Don't forget about these great benefits</p>
                        {benefits.unusedBenefits.map((benefit, index) => (
                          <div key={index} className={styles.benCont}>
                            <span className={styles.benImg}></span>
                            {benefit.benefit === '$11.99 for top K-Cup® pods, 24/PK' ? <div className={styles.benTxt}>{QSRCONSTANTS.QSR.KCUPS}</div>
																: <div className={styles.benTxt} dangerouslySetInnerHTML={{ __html: benefit.benefit }}></div>}
                          </div>
                        ))}
                      </div>
                    </tr>
                  )}
                </tbody>
              </table>
            )}

            {/* WorkWins Breakdown */}
            {workwinsInfo?.workWinsBreakDown && (
              <table className={styles.workwinsPdf}>
                <tbody>
                  <tr>
                    <th className={styles.title} colSpan="2">
                      WorkWins<sup>TM</sup> Breakdown<br />
                      {workwinsInfo.spendValue && (
                        <div className={styles.totalSpend}>
                          <span>Total WorkWins<sup>TM</sup> spend this quarter: </span>
                          <span>${sbaUtils.roundValue(workwinsInfo.spendValue)}</span>
                        </div>
                      )}
                    </th>
                  </tr>
                  {workwinsInfo.workWinsBreakDown.map(renderWorkWinsContent)}
                </tbody>
              </table>
            )}
          </div>

          {/* Account Info */}
          {accountInfo?.userInfo && (
            <table className={styles.qsrPdfAccount}>
              <tbody>
                <tr>
                  <th className={styles.title} colSpan="2">Account Information</th>
                </tr>
                {accountInfo.userInfo.map(renderContentAccount)}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
};

export default PDF;
