import React from 'react';
import PropTypes from 'prop-types';
import { Label } from 'staples-ui';

const SLPBadges = ({ badgetText }) => (
    <>
        {badgetText !== '' && (
            <Label
                customCSS={'width: fit-content; position: absolute; top: 0; left: 0; z-index: 2;'}
                variant={'rewards'}
            >
                {badgetText}
            </Label>
        )}
    </>
);
export default SLPBadges;

SLPBadges.defaultProps = {
    badgetText: '',
};

SLPBadges.propTypes = {
    badgetText: PropTypes.string,
};

