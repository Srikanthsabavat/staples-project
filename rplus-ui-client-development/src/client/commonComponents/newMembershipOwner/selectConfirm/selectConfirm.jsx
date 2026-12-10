import React, { useState, useCallback } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import PropTypes from 'prop-types';
import { Icon, Button } from 'staples-ui';
import styles from '../scss/newMembership.scss';
import isEmpty from 'lodash/isEmpty';
import * as newMembershipConstants from '../config/constants';
import { updateOwnerDetails, fetchOwnerDataDetails } from '../../../sba/sbaBenefits/redux/actions';
import { showToastBar, toggleDrawer } from '../../redux/actions';
import ShipToLocation from '../shipToLocation/shipToLocation';
import { GetPlatform } from '../../utils/getPlatform';
import Link from '@ecuf/common/src/components/link';
import CustomSpinner from '@euf/ele-loyalty/src/components/spinner/spinner';


const SelectConfirm = ({ membershipInfo, onDrawerClosed }) => {
    const dispatch = useDispatch();

    const [error, setError] = useState(false);
    const [isSpinner, setIsSpinner] = useState(false);

    const toggleMembershipDrawerState = useSelector((state) => state.sharedState.toggleMembershipDrawer);

    const onConfirm = async() => {
        setIsSpinner(true);

        const objQuery = {
            shipToId: toggleMembershipDrawerState.shipToInfo.shipToId,
            userId: toggleMembershipDrawerState.ownerInfo.legacyId,
            membershipId: membershipInfo.membershipId
        };

        if (isEmpty(objQuery.shipToId) || isEmpty(objQuery.userId) || isEmpty(objQuery.membershipId)) {
            setError(true);
            setIsSpinner(false);
            return;
        }

        objQuery.shipToId = btoa(objQuery.shipToId); // Encode the ShipToID

        const result = await updateOwnerDetails(dispatch, objQuery);   
        await saveShipToAndOwnerInfo(result)
    };

    const saveShipToAndOwnerInfo = async(result) => {
  
        if (result) {
            fetchOwnerDataDetails(dispatch, result).then(() => {
                onCancel();
                setTimeout(() => {
                    dispatch(toggleDrawer({
                        showConfirm: false,
                        showSelectOwner: false,
                        showShipTo: false,
                        ownerInfo: {}
                    }));
                    dispatch(showToastBar({
                        showToastBar: true,
                        toastMessage: newMembershipConstants.API_CONFIRM_SUCCESS,
                        notificationType: 'success'
                    }));
                }, 500);
            }).catch(() => {
                setError(true);
                setIsSpinner(false);
            });
        } else {
            setError(true);
            setIsSpinner(false);
        }
    };

    const onCancel = useCallback(() => {
        onDrawerClosed();
    }, [onDrawerClosed]);

    const onEditOwnerDetails = useCallback(() => {
        dispatch(toggleDrawer({
            showConfirm: false,
            showSelectOwner: true,
            showShipTo: false
        }));
    }, [dispatch]);

    const stringLink = GetPlatform.appendStringInAriaLabel();

    return (
        <div id='selectConfirm' className={`${styles.newMembershipLayout} ${styles.select_ConfirmPage}`}>
            <div className={styles.titleDescription}>
                {newMembershipConstants.SELECT_CONFIRM_DESCRIPTION}
            </div>

            <div className={styles.subTitle}>
                <div className={styles.header}>
                    {newMembershipConstants.NEW_OWNER}
                    <span>
                        <Link
                            tabIndex='0'
                            role='presentation'
                            href='javascript:void(0)' // Ensure enter works
                            aria-label={`${stringLink} Edit ${newMembershipConstants.NEW_OWNER}`}
                            onClick={onEditOwnerDetails}>Edit</Link>
                    </span>
                </div>
                {toggleMembershipDrawerState?.ownerInfo && (
                    <div className={styles.headerValue}>
                        {`${toggleMembershipDrawerState.ownerInfo.contact.firstName} ${toggleMembershipDrawerState.ownerInfo.contact.lastName}`}
                    </div>
                )}
            </div>

            <ShipToLocation />

            <span className={styles.selectButton}>
                <Button variant='primary' onClick={onConfirm}>
                    {newMembershipConstants.BUTTON_CONFIRM}
                </Button>
                <Button variant='primary' onClick={onCancel}>
                    {newMembershipConstants.BUTTON_CANCEL}
                </Button>
            </span>

            {error && (
                <div className={styles.messageBlock}>
                    <span aria-hidden='true'>
                        <Icon
                            name='warning-triangle'
                            size={18}
                            color='dark_red'
                        />
                    </span>
                    <label>{newMembershipConstants.API_CONFIRM_ERROR}</label>
                </div>
            )}

            <CustomSpinner show={isSpinner} overlay />
        </div>
    );
};

SelectConfirm.propTypes = {
    membershipInfo: PropTypes.object,
    onDrawerClosed: PropTypes.func
};

SelectConfirm.defaultProps = {
    membershipInfo: {},
    onDrawerClosed: () => {}
};

export default SelectConfirm;
