import React, { useState } from 'react';
import { Link } from 'staples-ui';
import MissingPointsDrawer from './missing-points-drawer';

// eslint-disable-next-line react/prop-types
const MissingPoints = ({ children }) => {
    const [showDrawer, setShowDrawer] = useState(false);

    const onClose = () => {
        setShowDrawer(false);
    };

    return (<>
        <Link onClick={() => setShowDrawer(true)} href={'javascript:null'} customCSS={'margin: 0;'}>{children}</Link>
        {showDrawer && <MissingPointsDrawer apiProxy={'rewards'} showDrawer={showDrawer} onClose={onClose} />}
    </>);
};

export default MissingPoints;
