import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import PropTypes from 'prop-types';
import isEmpty from 'lodash/isEmpty';
import isEqual from 'lodash/isEqual';
import { toggleDrawer } from '../redux/actions';
import { toggleMembershipDrawer } from '../redux/selectors';
import { Row } from 'staples-ui/dist/components/Grid/Grid';
import SelectOwners from '../newMembershipOwner/selectOwners/selectOwners';
import SelectShipTo from '../newMembershipOwner/selectShipTo/selectShipTo';
import SelectConfirm from '../newMembershipOwner/selectConfirm/selectConfirm';
import { Drawer } from 'staples-ui/dist/components/Drawer/Drawer';

const NewMembershipOwnerDrawer = ({
    membershipInfo = {},
    loadCustomDrawerTriggerFunction = () => { },
    ownerDetails,
    drawerRef: passedDrawerRef
}) => {
    const drawerRef = passedDrawerRef || useRef(null);
    const dispatch = useDispatch();
    const membershipDrawerToggle = useSelector((state) => toggleMembershipDrawer(state.sharedState));
    const [prevDrawers, setPrevDrawers] = useState([]);
    const getLastElement = () => prevDrawers[prevDrawers.length - 1];

    useEffect(() => {

        if (!isEqual(getLastElement(), membershipDrawerToggle) &&
            membershipDrawerToggle &&
            Object.keys(membershipDrawerToggle).length > 0 &&
            prevDrawers.length < 3) {
            setPrevDrawers((prev) => [...prev, membershipDrawerToggle]);
        }

    }, [membershipDrawerToggle, prevDrawers]);

    const isDrawerLoadsSelectOwner = useCallback(() => !!membershipDrawerToggle && membershipDrawerToggle.showSelectOwner, [membershipDrawerToggle]);

    const isDrawerLoadsSelectShipTo = useCallback(() => !!membershipDrawerToggle && membershipDrawerToggle.showShipTo, [membershipDrawerToggle]);

    const isDrawerLoadsSelectConfirm = useCallback(() => !!membershipDrawerToggle && membershipDrawerToggle.showConfirm, [membershipDrawerToggle]);

    const drawerTitle = useCallback(() => {
        if (isDrawerLoadsSelectOwner()) return 'Select owner';
        if (isDrawerLoadsSelectShipTo()) return 'Select ship-to';
        return 'Confirm';
    }, [isDrawerLoadsSelectOwner, isDrawerLoadsSelectShipTo]);

    const closeDrawer = useCallback(() => {
        if (drawerRef.current) {
            try {
                drawerRef.current.close();
            } catch (error) {
                console.error('Failed to close drawer:', error);
            }
        }
    }, [drawerRef]);

    const isDrawerBackButtonRequired = useCallback(() => {
        const onOpenShipToFromNavBar = !!membershipDrawerToggle && membershipDrawerToggle.hideBackButton;
        return (isDrawerLoadsSelectConfirm() || (isDrawerLoadsSelectShipTo() && !onOpenShipToFromNavBar));
    }, [membershipDrawerToggle, isDrawerLoadsSelectShipTo, isDrawerLoadsSelectConfirm]);

    const goToPreviousDrawer = useCallback(() => {
        if (!isEmpty(prevDrawers)) {
            let showPrevDrawer;

            // If only one drawer is left, show the first one
            if (prevDrawers.length === 1) {
                showPrevDrawer = prevDrawers[0]; // The only (first) drawer
            } else {
                // Get the second last drawer
                showPrevDrawer = prevDrawers[prevDrawers.length - 2];
            }

            // Dispatch the action to show the previous drawer
            if (showPrevDrawer) {
                dispatch(toggleDrawer(showPrevDrawer));
            }

            // Remove the last drawer from prevDrawers
            setPrevDrawers((prev) => prev.slice(0, prev.length - 1)); // Remove the last drawer
        }
    }, [dispatch, prevDrawers]);


    return (
        <React.Fragment>
            <Row>
                <Drawer
                    backText={isDrawerBackButtonRequired() ? 'Back' : ''}
                    backCallback={goToPreviousDrawer}
                    onClose={() => { setPrevDrawers([]); }}
                    ref={drawerRef}
                >
                    <Drawer.Trigger>
                        <div>
                            {loadCustomDrawerTriggerFunction()}
                        </div>
                    </Drawer.Trigger>

                    <Drawer.Content>

                        <Drawer.Title>
                            <div>{drawerTitle()}</div>
                            <Drawer.Close />
                        </Drawer.Title>

                        {isDrawerBackButtonRequired() && <Drawer.StickyHeader />}

                        <Drawer.Body customCSS={'background-color: #f3f3f3;'}>
                            {isDrawerLoadsSelectOwner() && <SelectOwners />}
                            {isDrawerLoadsSelectShipTo() && <SelectShipTo ownerDetails={ownerDetails} />}
                            {isDrawerLoadsSelectConfirm() && <SelectConfirm membershipInfo={membershipInfo} onDrawerClosed={closeDrawer} />}
                        </Drawer.Body>

                    </Drawer.Content>

                </Drawer>
            </Row>
        </React.Fragment>
    );
};

NewMembershipOwnerDrawer.propTypes = {
    loadCustomDrawerTriggerFunction: PropTypes.func,
    membershipInfo: PropTypes.object,
    ownerDetails: PropTypes.object.isRequired,
    drawerRef: PropTypes.object
};

export default NewMembershipOwnerDrawer;
