import React, { useEffect, useRef } from 'react';
import PropTypes from 'prop-types';
import { Drawer } from 'staples-ui';
import SlpOffersAll from './slp-offers-all';
import { useCloseOnNav } from '../common/drawer-comps';


const SLPOffersDrawer = ({
    title,
    onOpen,
    onClose,
    showDrawer,
    size,
    apiProxy
}) => {
    const drawerRef = useRef();

    const drawerCloseHandler = () => {
        onClose();
    };

    useEffect(() => {
        showDrawer
            ? drawerRef?.current?.open()
            : drawerRef?.current?.close();

    }, [showDrawer]);

    useCloseOnNav(drawerRef);

    return (
        <Drawer
            id="loyalty-slp-offers-drawer"
            side={'right'}
            onClose={drawerCloseHandler}
            onOpen={onOpen}
            ref={drawerRef}
            size={size}
        >
            <Drawer.Trigger><React.Fragment /></Drawer.Trigger>

            <Drawer.Content>
                <Drawer.Title>
                    {title}
                    <Drawer.Close />
                </Drawer.Title>

                <Drawer.Body>
                    <SlpOffersAll apiProxy={apiProxy} simulate_xs />
                </Drawer.Body>
            </Drawer.Content>
        </Drawer>
    );
};

SLPOffersDrawer.defaultProps = {
    title: 'Easy Rewards Offers',
    onOpen: () => { },
    onClose: () => { },
    showDrawer: false,
    size: 'sm',
    offerType: 'MASS/TARGETED',
    apiProxy: 'rewards',
};

SLPOffersDrawer.propTypes = {
    title: PropTypes.string,
    onOpen: PropTypes.func,
    onClose: PropTypes.func,
    showDrawer: PropTypes.bool,
    size: PropTypes.string,
    offerType: PropTypes.string,
    apiProxy:  PropTypes.string
};

export default SLPOffersDrawer;

