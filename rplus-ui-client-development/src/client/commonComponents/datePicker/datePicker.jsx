import React, { useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Button } from 'staples-ui/dist/components/Button/Button';
import { fetchGlobalMembershipDetails } from '../../plusBenefits/redux/actions';
import { fetchGlobalMembershipDetailsForSBA } from '../../sba/sbaBenefits/redux/actions';
import { changeDateToDMY } from '../utils/dateFormat';
import { linkTrack } from '../../common/analytics/redux/actions';
import { linkTrackModel } from '../../common/analytics/linkTrackModel';
import { useDomain } from '../utils/customHooks';
import { SingleDatePicker } from 'staples-ui/dist/components/DatePicker/SingleDatePicker';
import { Column, Row } from 'staples-ui/dist/components/Grid/Grid';
import { getBreakpoint } from 'staples-ui/dist/utility/helpers';

const DatePickerBenefits = () => {
    const domain = useDomain();
    const benefitsStore = domain.isDOTCOM ? 'plusBenefitsState' : 'sbaBenefits';
    const breakpoint = getBreakpoint();
    const isBPLarge = breakpoint === 'lg'|| breakpoint === 'md'
    const { now, minDate, maxDate } = useMemo(() => {
        const now = Date.now();
        const maxDate = new Date(now);
        const minDate = new Date(now);
        minDate.setFullYear(maxDate.getFullYear() - 2);

        return { now, minDate, maxDate };
    }, []);
    const currentTermStartDate = useSelector((state) => new Date(state[benefitsStore]?.membership?.currentTermStartDate ?? now));
    const currentTermEndDate = useSelector((state) => new Date(state[benefitsStore]?.membership?.currentTermEndDate ?? now));
    const [startDate, setStartDate] = useState(currentTermStartDate);
    const [endDate, setEndDate] = useState(currentTermEndDate.getTime() < now ? currentTermEndDate : new Date(now));
    const dispatch = useDispatch();

    const analyticsLinkTrack = (href, analyticsLinkName) => {
        const analyticsModel = linkTrackModel(href, analyticsLinkName);
        dispatch(linkTrack(analyticsModel));
    };

    const submitDateRange = () => {
        analyticsLinkTrack('/', 'viewSavingsButton');

        const dateObj = {
            fromDate: changeDateToDMY(startDate),
            toDate: changeDateToDMY(endDate)
        };

        if (domain.isSBA) {
            fetchGlobalMembershipDetailsForSBA(dispatch, dateObj);
        } else {
            fetchGlobalMembershipDetails(dispatch, dateObj);
        }
    };

    return (
        <Row noMargin>
            <Column spanLG={2} spanMD={4} spanSM={4} spanXS={12}>
                <SingleDatePicker
                    defaultDate={new Date(startDate) > new Date(endDate) ? endDate : startDate }
                    minDate={minDate}
                    maxDate={endDate}
                    onSelect={(date) => setStartDate(date)}
                    title={'Start Date'}
                    size={isBPLarge ? 'sm': 'xs'}
                    customCSS={'margin: 10px 0;'}
                />
            </Column>
            <Column spanLG={2} spanMD={4} spanSM={4} spanXS={12}>
                <SingleDatePicker
                    defaultDate={endDate}
                    minDate={minDate}
                    maxDate={maxDate}
                    onSelect={(date) => {
                        setEndDate(date);
                        if(new Date(startDate) > new Date(date)){
                            setStartDate(date);
                        }
                    }}
                    title={'End Date'}
                    size={isBPLarge ? 'sm': 'xs'}
                    customCSS={'margin: 10px 0;'}
                />
            </Column>
            <Column spanLG={6} spanMD={4} spanSM={4} spanXS={12}>
                <Button id="viewSavings"
                    variant="primary"
                    size={isBPLarge ? 'md' : 'sm'}
                    onClickHandler={submitDateRange}>
                    View Savings</Button>
            </Column>
        </Row>
    );
};

export default DatePickerBenefits;
