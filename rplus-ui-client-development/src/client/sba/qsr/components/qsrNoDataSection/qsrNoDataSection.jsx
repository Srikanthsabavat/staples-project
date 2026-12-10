import React, { useMemo } from 'react';
import { useSelector } from 'react-redux';
import styles from './qsrNoDataSection.scss';

const QsrNoDataSection = React.memo(() => {
  const nodataError = useSelector(state => state?.qsr?.nodataError);

  // Memoizing content to avoid re-rendering unless `nodataError` changes
  const content = useMemo(() => {
    if (!nodataError) return null;

    return (
      <div className={styles.noDataSec}>
        <div>
          <div className={styles.errTitle}>
            Sorry! We aren't able to generate a Quarterly Statement for this time period.
          </div>
          <div className={styles.errTxt}>
            You were not a member for the full duration of the selected quarter.
          </div>
          <div className={styles.errSubTxt}>
            Please select a different quarter from the dropdown above.
          </div>
        </div>
      </div>
    );
  }, [nodataError]); // Only recompute if `nodataError` changes

  return <>{content}</>;
});

export default QsrNoDataSection;
