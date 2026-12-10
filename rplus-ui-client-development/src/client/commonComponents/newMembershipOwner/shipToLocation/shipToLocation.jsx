import React, { useState, useEffect, useCallback } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import isEmpty from 'lodash/isEmpty';
import styles from '../scss/newMembership.scss';
import * as newMembershipConstants from '../config/constants';
import { fetchShipToAddress } from '../../../sba/sbaBenefits/redux/actions';
import { toggleDrawer } from '../../../commonComponents/redux/actions';
import { GetPlatform } from '../../utils/getPlatform';
import Link from '@ecuf/common/src/components/link';
import CustomSpinner from '@euf/ele-loyalty/src/components/spinner/spinner';

const ShipToLocation = ({ ownerDetails }) => {
    const dispatch = useDispatch();

    const [resultedShipToAddress, setResultedShipToAddress] = useState({});
    const [isSpinner, setIsSpinner] = useState(true);
    const stringLink = GetPlatform.appendStringInAriaLabel();

    // Redux state selectors
    const toggleMembershipDrawerState = useSelector((state) => state.sharedState.toggleMembershipDrawer);
    const shipToAddressState = useSelector((state) => state.sbaBenefits.shipToNewAddress);

    // Helper functions
    const isShipToInActive = useCallback((shipToDetails) => {
        return !isEmpty(shipToDetails.shipToStatus) && shipToDetails.shipToStatus === 'INA';
    }, []);

    const loadInactiveShipToAddress = useCallback((ownerDetails) => {
        if (isEmpty(ownerDetails)) return {};
        const shipToAddress = !isEmpty(ownerDetails.shipToAddress)
            ? {
                address1: ownerDetails.shipToAddress.address1,
                city: ownerDetails.shipToAddress.city,
                state: ownerDetails.shipToAddress.state,
                postalCode: ownerDetails.shipToAddress.zipCode,
            }
            : {};
        return {
            shipTo: ownerDetails.shipToId,
            shipToName: ownerDetails.shipToName,
            shipToAddress,
            shipToStatus: ownerDetails.shipToStatus,
        };
    }, []);

    const loadMessageActionRequired = (shipToDetails) => {
        if (!isEmpty(shipToDetails) && isShipToInActive(shipToDetails)) {
            return (
                <div className={styles.messageActionRequired}>
                    {newMembershipConstants.SHIPTO_INACTIVE}
                </div>
            );
        }
    };

    const loadShipToLocation = useCallback((res) => {
        let shipToAddress;
        if (!isEmpty(shipToAddressState)) {
            shipToAddress = shipToAddressState.results[0];
        } else if (toggleMembershipDrawerState.showShipTo && !isEmpty(ownerDetails) && !isEmpty(ownerDetails.shipToStatus) && (isShipToInActive(ownerDetails))) {
            shipToAddress = loadInactiveShipToAddress(ownerDetails);
        } else {
            shipToAddress = res.results[0];
        }
        setResultedShipToAddress(shipToAddress);
        setIsSpinner(false);
    }, [shipToAddressState]);

    const onEditShipToLocation = () => {
        const editShipTo = {
            ...toggleMembershipDrawerState,
            showConfirm: false,
            showSelectOwner: false,
            showShipTo: true,
        };
        dispatch(toggleDrawer(editShipTo));
    };

    useEffect(() => {
        const reqParams = { level: 'SHIPTO' };
        let reqObj = {};

        if (
            toggleMembershipDrawerState.showShipTo &&
            !isEmpty(ownerDetails) &&
            !isEmpty(ownerDetails.shipToStatus) &&
            !isShipToInActive(ownerDetails)
        ) {
            reqObj = { shipTo: ownerDetails.shipToId };
        }

        if (
            toggleMembershipDrawerState.showConfirm &&
            !isEmpty(toggleMembershipDrawerState.shipToInfo)
        ) {
            reqObj = { shipTo: toggleMembershipDrawerState.shipToInfo.shipToId };
        }

        if (!isEmpty(reqObj) && !isEmpty(reqObj.shipTo)) {
            fetchShipToAddress(dispatch, reqObj, reqParams)
                .then((res) => {
                    loadShipToLocation(res);
                })
                .catch((error) => {
                    console.error('Error while processing membership cancellation:', error);
                });
        }
    }, [toggleMembershipDrawerState, ownerDetails, isShipToInActive]);

    return (
        <div className={styles.subTitle}>
            {toggleMembershipDrawerState.showConfirm && (
                <CustomSpinner show={isSpinner} overlay={true} />
            )}
            <div className={styles.header}>
                {toggleMembershipDrawerState.showShipTo
                    ? newMembershipConstants.CURRENT_SHIPTO_LOCATION
                    : newMembershipConstants.SELECT_CONFIRM_TITLE}
                {toggleMembershipDrawerState.showConfirm && (
                    <span>
                        <Link
                            tabIndex="0"
                            role="presentation"
                            href="javascript:void(0)"
                            aria-label={`${stringLink} Edit ${toggleMembershipDrawerState.showShipTo
                                    ? newMembershipConstants.CURRENT_SHIPTO_LOCATION
                                    : newMembershipConstants.SELECT_CONFIRM_TITLE
                                }`}
                            onClick={onEditShipToLocation}
                        >
                            Edit
                        </Link>
                    </span>
                )}
            </div>
            <div className={styles.header_1}>
                {newMembershipConstants.SHIP_TO_NAME}
                {!isEmpty(resultedShipToAddress) && (
                    <span>
                        {!isEmpty(resultedShipToAddress.shipTo) && (
                            <label>{resultedShipToAddress.shipTo}</label>
                        )}
                        {!isEmpty(resultedShipToAddress.shipToName) && (
                            <label>{resultedShipToAddress.shipToName}</label>
                        )}
                        {!isEmpty(resultedShipToAddress.shipToAddress) &&
                            !isEmpty(resultedShipToAddress.shipToAddress.address1) && (
                                <label>{resultedShipToAddress.shipToAddress.address1}</label>
                            )}
                        {!isEmpty(resultedShipToAddress.shipToAddress) && (
                            <label>
                                {`${!isEmpty(resultedShipToAddress.shipToAddress.city)
                                        ? resultedShipToAddress.shipToAddress.city
                                        : newMembershipConstants.BLANK_EMPTY_STRING
                                    } 
                                ${!isEmpty(resultedShipToAddress.shipToAddress.state)
                                        ? resultedShipToAddress.shipToAddress.state
                                        : newMembershipConstants.BLANK_EMPTY_STRING
                                    } 
                                ${!isEmpty(resultedShipToAddress.shipToAddress.postalCode)
                                        ? resultedShipToAddress.shipToAddress.postalCode
                                        : newMembershipConstants.BLANK_EMPTY_STRING
                                    }`}
                            </label>
                        )}
                    </span>
                )}
                {loadMessageActionRequired(resultedShipToAddress)}
            </div>
        </div>
    );
};

export default ShipToLocation;
