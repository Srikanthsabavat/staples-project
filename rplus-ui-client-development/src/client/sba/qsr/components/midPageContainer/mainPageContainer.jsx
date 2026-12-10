import React, { useMemo, useState } from 'react';
import { useSelector } from 'react-redux';
import get from 'lodash/get';
import { Column, Row } from 'staples-ui/dist/components/Grid/Grid';

import SavingsBreakdown from './../qsrBreakroomSection/qsrBreakroomSection';
import QsrBenefitSection from './../qsrBenefitSection/qsrBenefitSection';
import QsrAccountSection from './../qsrAccountSection/qsrAccountSection';
import QsrWorkwinSsection from './../qsrWorkwinsSection/qsrWorkwinsSecction';
import QsrNoDataSection from './../qsrNoDataSection/qsrNoDataSection';
import { useBreakpoint } from 'staples-ui/dist/utility/CustomHooks';
import { getBreakpoint } from 'staples-ui/dist/utility/helpers';
import { Breakpoint } from 'staples-ui/dist/components/Breakpoint/Breakpoint';

const MidPageContainer = () => {
  // Access Redux state using useSelector
  const nodataError = useSelector(state => get(state, 'qsr.nodataError'));
  const breakPoint = useBreakpoint();
  const isSmallBP = breakPoint === 'xs' || breakPoint === 'xxs' ||  breakPoint === 'sm';

  // Memoizing to avoid unnecessary re-renders
  const renderContent = useMemo(() => (
    <>
      {!nodataError &&
        <Row customCSS={{ gridTemplateAreas: isSmallBP ? '"one" "two" "three"' : '"one two three" "one two three"' }}>
          <Column spanLG={5} spanMD={5} spanSM={12} spanXS={12} customCSS={{ height: '100%', gridArea: isSmallBP ? "two" : "one" }} noMargin>
            <SavingsBreakdown />
          </Column>

          <Column spanLG={4} spanMD={4} spanSM={12} spanXS={12} customCSS={{ height: '100%', gridArea: isSmallBP ? "three" : "two" }} noMargin>
            <QsrBenefitSection />
          </Column>

          <Column spanLG={3} spanMD={3} spanSM={12} spanXS={12} customCSS={{ height: '100%', gridArea: isSmallBP ? "one" : "three" }} noMargin>
            <QsrAccountSection />
          </Column>
        </Row>}


      {nodataError && (
        <Row customCSS={{ gridTemplateAreas: isSmallBP ? '"one" "two"' : '"one two" "one two"' }}>
          <Column spanLG={9} spanMD={9} spanSM={12} spanXS={12} customCSS={{ height: '100%', gridArea: isSmallBP ? "two" : "one" }} noMargin>
            <QsrNoDataSection />
          </Column>
          <Column spanLG={3} spanMD={3} spanSM={12} spanXS={12} customCSS={{ height: '100%', gridArea: isSmallBP ? "one" : "two" }} noMargin>
            <QsrAccountSection />
          </Column>
        </Row>
      )}

      <Row noMargin>
        <Column span={8} noMargin>
          {!nodataError && (
            <QsrWorkwinSsection />
          )}
        </Column>
        <Column span={4} noMargin />
      </Row>
    </>
  ), [nodataError, isSmallBP]);

  return renderContent;
};

export default MidPageContainer;
