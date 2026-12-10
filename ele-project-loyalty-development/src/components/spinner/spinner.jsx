import React, { Fragment, memo } from 'react';
import PropTypes from 'prop-types';
import { Spinner } from 'staples-ui';
import { SpinnerLoyalty, SpinnerLoyaltyBackdrop, SpinnerLoyaltyOverlay } from './spinner.styles'; // Adjust path as necessary
import { useBreakpoint } from 'staples-ui/dist/utility/CustomHooks';

const CustomSpinner = ({ show, overlay, isSpinnerAbsolute }) => {
    const breakpoint = useBreakpoint();

    return (
        <Fragment>
            {show ? (
                <Fragment>
                    {overlay ? (
                        <SpinnerLoyaltyOverlay />
                    ) : (
                        <SpinnerLoyaltyBackdrop />
                    )}
                    <SpinnerLoyalty className={isSpinnerAbsolute ? 'position_absolute' : ''}>
                        <Spinner size={breakpoint === 'xs' ? 'sm' : 'lg'} />
                    </SpinnerLoyalty>
                </Fragment>
            ) : null}
        </Fragment>
    );
};

CustomSpinner.propTypes = {
    show: PropTypes.bool,
    overlay: PropTypes.bool,
    isSpinnerAbsolute: PropTypes.bool,
};

CustomSpinner.defaultProps = {
    show: false,
    overlay: false,
    isSpinnerAbsolute: false,
};

export default memo(CustomSpinner);
