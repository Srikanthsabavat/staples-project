import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import PropTypes from 'prop-types';
import isEmpty from 'lodash/isEmpty';
import { Button } from 'staples-ui/dist/components/Button/Button';
import { Modal } from 'staples-ui/dist/components/Modal/Modal';
// import { Link } from 'staples-ui/dist/components/Link/Link';
import { setAutoRenew } from '../../services/redux/apiActionsSBA';
import { fetchGlobalMembershipDetailsForSBA } from '../../sba/sbaBenefits/redux/actions';
import { showToastBar } from '../redux/actions';
import { datePickerFromDate, getTermEndDate } from '../../commonComponents/utils/dateFormat';
import { linkTrack } from '../../common/analytics/redux/actions';
import { linkTrackModel } from '../../common/analytics/linkTrackModel';
import { Spinner } from 'staples-ui/dist/components/Animations/Spinner';
import styled from 'styled-components';
import { colors } from 'staples-ui/dist/styles/colors';
import { typography } from 'staples-ui/dist/styles/fonts';


const AutoRenewMembership = ({ membership, Link }) => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const dispatch = useDispatch();
    const [isSubmitting, setSubmitting] = useState(false);

    // Utility function for analytics link tracking
    const analyticsLinkTrack = (analyticsLinkName) => {
        try {
            const analyticsModel = linkTrackModel('/gms/sba/sbaBenefits', analyticsLinkName);
            dispatch(linkTrack(analyticsModel));
        } catch (error) {
            console.error('Error tracking link analytics:', error);
        }
    };

    // Handler to open modal
    const openModalPopup = () => {
        setIsModalOpen(true);
    };

    // Handler to cancel modal
    const onCancel = () => {
        analyticsLinkTrack('Cancel');
        setIsModalOpen(false);
    };

    // Enable/disable auto-renew membership
    const toggleAutoRenew = () => {
        const { membershipId, autoRenewIndicator } = membership ?? {};

        if (membershipId) {
            setSubmitting(true);
            setAutoRenew({
                membershipId: membershipId,
                autoRenewFlag: !autoRenewIndicator,
            })
                .then((result) => {
                    onCancel();
                    if (!isEmpty(result)) {
                        const req = {
                            fromDate: '',
                            toDate: '',
                        };
                        fetchGlobalMembershipDetailsForSBA(dispatch, req).then(() => {
                            dispatchToastBarSuccess(!autoRenewIndicator);
                        });
                    } else {
                        throw new Error('Empty result');
                    }
                })
                .catch(() => {
                    dispatchToastBarFailed();
                })
                .finally(() => {
                    setIsModalOpen(false);
                    setSubmitting(false);
                });
        }
    };

    // Load success/failure toast notifications
    const dispatchToastBarSuccess = (setToEnabled) => {
        const toastMessage = setToEnabled
            ? 'Account has been enabled for auto-renewal and will be automatically billed at time of renewal'
            : 'Account has been disabled for auto-renewal and will expire at the end of the membership year.';

        dispatch(showToastBar({
            showToastBar: true,
            toastMessage,
            notificationType: 'success',
        }));
        analyticsLinkTrack(`Auto-Renew: ${getAutoRenewIndicator()}`);
    };

    const dispatchToastBarFailed = () => {
        dispatch(showToastBar({
            showToastBar: true,
            toastMessage: 'Error, please try again at another time.',
            notificationType: 'failure',
        }));
        analyticsLinkTrack('Failed');
    };

    // // Determines if auto-renew section should be visible
    // const isAutoRenewVisible = () => {
    //     const hiddenUserTypeArray = ['SYS', 'CSR', 'GPO', 'GST', 'PTL'];
    //     return !isEmpty(membership) && !isEmpty(userTypeForAutoRenew) && hiddenUserTypeArray.includes(userTypeForAutoRenew);
    // };

    // Determine auto-renew indicator status
    const getAutoRenewIndicator = () => (membership?.autoRenewIndicator ? 'Enabled' : 'Disabled');

    // Load modal content
    const loadModalLayout = () => {
        const modalEnableText = 'You are about to enable auto-renewal. This member will be renewed automatically at the end of the current membership year';
        const modalDisableText = 'You are about to disable auto-renewal. This member will not be renewed automatically at the end of the current membership year.';
        return (
            <AutoRenewModalLayout>
                <AutoRenewModalBody>
                    <h5>Auto Renew Membership</h5>
                    <span>{membership?.autoRenewIndicator ? modalDisableText : modalEnableText}</span>
                </AutoRenewModalBody>
                <AutoRenewModalFooter>
                    <Button variant="secondary" onClickHandler={onCancel}>
                        Cancel
                    </Button>
                    <Button variant="primary" onClickHandler={toggleAutoRenew}>
                        Confirm
                    </Button>
                </AutoRenewModalFooter>
            </AutoRenewModalLayout>
        );
    };

    // Load past renewal information
    const loadRenewDatePastInfoModal = () => (
        <AutoRenewModalLayout>
            <AutoRenewModalBody>
                <span>
                    {membership?.autoRenewIndicator
                        ? `The membership renewal has already been submitted. Please refer to your order submitted on ${datePickerFromDate(getTermEndDate(membership?.currentTermEndDate))}.`
                        : `The member was not auto-renewed on ${datePickerFromDate(getTermEndDate(membership?.currentTermEndDate))}. Please submit a manual order to renew this member.`}
                </span>
            </AutoRenewModalBody>
            <AutoRenewModalFooter>
                <Button onClickHandler={onCancel}>
                    OK
                </Button>
            </AutoRenewModalFooter>
        </AutoRenewModalLayout>
    );

    const AutoRenewLink = () => (
        <Link
            disabled={isSubmitting}
            ariaLabel={`Auto Renew ${getAutoRenewIndicator()} Please select to change`}
            onClick={openModalPopup}>{`Auto-Renew: ${getAutoRenewIndicator()}`}
        </Link >
    );

    return (
        <>
            <AutoRenewLink />
            { isSubmitting && <Spinner size={'xs'} />}

            { isModalOpen && (
                <Modal
                    hasCloseButton={true}
                    onClose={onCancel}
                    clickOutsideToClose={false}
                    showModal={isModalOpen}
                >
                    <Modal.Header><></></Modal.Header>
                    <Modal.Body>
                        {membership?.isRenewalDatePast ? loadRenewDatePastInfoModal() : loadModalLayout()}
                    </Modal.Body>
                </Modal>
            )}
        </>
    );
};

AutoRenewMembership.defaultProps = {
    userTypeForAutoRenew: '',
    membership: {},
};

AutoRenewMembership.propTypes = {
    userTypeForAutoRenew: PropTypes.string,
    membership: PropTypes.object,
    Link: PropTypes.elementType
};

export default AutoRenewMembership;

const AutoRenewModalLayout = styled.div`
    background-color: ${colors.white};
`;

const AutoRenewModalBody = styled.div`
    padding: 0 30px 30px 30px;
    font-family: ${typography.type.motiva_medium};
    color: ${colors.dark_gray_1};
    font-size: 14px;

    h5 {
        text-align: center;
    }

`;

const AutoRenewModalFooter = styled.div`
    display: flex;
    justify-content: center;
    font-size: 14px;
    span {
        padding: 0 20px;
    }
`;
