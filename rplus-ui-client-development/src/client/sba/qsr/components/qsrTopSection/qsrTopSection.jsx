import React, { useCallback, useMemo } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Button } from 'staples-ui/dist/components/Button/Button';
import { Column, Row } from 'staples-ui/dist/components/Grid/Grid';
import map from "lodash/map";

import styles from './qsrTopSection.scss';
import { fetchQsrData, selectedQuarter } from "../../redux/actions";

const QsrTopSection = ({ printDoc }) => {
  const dispatch = useDispatch();

  // Select state from Redux using useSelector
  const companyName = useSelector(state => state.qsr.companyName);
  const quarterlyEligibility = useSelector(state => state.qsr.quarterlyEligibility);
  const currentQuarter = useSelector(state => state.qsr.currentQuarter);
  const nodataError = useSelector(state => state.qsr.nodataError);
  const membershipType = useSelector(state => state.qsr.membershipType);
  const workwinsInfo = useSelector(state => state.qsr.workwinsInfo);

  // Memoized function to get the selected quarter to avoid unnecessary recalculations
  const getSelected = useCallback((qtr, qtrVal) => {
    if (currentQuarter && qtr && qtr === currentQuarter) {
      dispatch(selectedQuarter(qtrVal));
      return 'selected';
    }
    return '';
  }, [currentQuarter, dispatch]);

  // Event handler for quarter selection change
  const handleOnchange = useCallback((event) => {
    const selectedQtr = event.target.value;
    const index = event.nativeEvent.target.selectedIndex;
    const selQtrVal = event.nativeEvent.target[index].text;

    dispatch(selectedQuarter(selQtrVal));

    let year = selectedQtr.substring(0, 4);
    let quarter = selectedQtr.substring(10, 12);

    const Obj = {
      year,
      quarter
    };

    fetchQsrData(dispatch, Obj);
  }, [dispatch]);

  // Memoize the select options rendering
  const quarterOptions = useMemo(() => {
    return map(quarterlyEligibility?.quarters, (item, index) => (
      <option
        value={item.requestQtrVal}
        key={`qsrt_${index}`}
        selected={getSelected(item.requestQtrVal, item.displayQtrText)}
      >
        {item.displayQtrText}
      </option>
    ));
  }, [quarterlyEligibility, getSelected]);

  return (
    <Row className={styles.qsrContainer}>
      <Column spanLG={9} spanMD={9} spanSM={9} spanXS={12}>
        {companyName && (
          <h1 className={styles.companyName}>
            <span>{companyName}<span>&#39;</span>s</span>
            <div>Quarterly Statement</div>
          </h1>
        )}
      </Column>

      <Column spanLG={3} spanMD={3} spanSM={3} spanXS={12}>
        {quarterlyEligibility?.quarters?.length > 0 && (
          <>
            <label htmlFor="select-quarter" className={styles.qsrdroptext}>
              Select quarter to view:
            </label>
            <select
              id="select-quarter"
              tabIndex="0"
              className={styles.selectDropdown}
              onChange={handleOnchange}
            >
              {quarterOptions}
            </select>
          </>
        )}

        {quarterlyEligibility?.quarters?.length > 0 && !nodataError && (
          <Button
            id="statement-pdf"
            type="submit"
            size="sm"
            textColor="dark_gray"
            variant="outlined"
            onClick={() => printDoc(membershipType, workwinsInfo)}
            customCSS={{float: 'right'}}
          >
            Statement PDF
          </Button>
        )}
      </Column>
    </Row>
  );
};

export default QsrTopSection;
