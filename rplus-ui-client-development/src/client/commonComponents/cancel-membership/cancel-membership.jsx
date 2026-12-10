import React, { useState, useRef } from 'react';
import PropTypes from 'prop-types';
import { useSelector, shallowEqual } from 'react-redux';
import {
    PanelLayout,
    PanelHeader,
    PanelInfo,
    PanelSubHeader,
    UnorderedList,
    Item,
    BoldText,
    TextFieldOther,
    TextFieldFeedback,
    PanelErrorMessage
} from './cancel-membership.styles';
import { NotificationBubble } from 'staples-ui/dist/components/NotificationBubble/NotificationBubble';
import { Button } from 'staples-ui/dist/components/Button/Button';
// import { Link } from 'staples-ui/dist/components/Link/Link';
import { Modal } from 'staples-ui/dist/components/Modal/Modal';
import { TextArea } from 'staples-ui/dist/components/TextArea/TextArea';
import { FormikWrapper } from 'staples-ui/dist/components/Formik/FormikWrapper';
import { FormikElement } from 'staples-ui/dist/components/Formik/FormikElement';
import { Radio } from 'staples-ui/dist/components/Radio/Radio';
import CancelSBAMembershipAPI from '../../services/cancelSBAMembership';

const CancelMembershipPopup = ({ Link }) => {

    const formikRef = useRef();
    const scrollRef = useRef();
    const sbaBenefitsMembershipInfo = () => useSelector((state) => state?.sbaBenefits?.membership ?? {}, shallowEqual),
        membershipType = sbaBenefitsMembershipInfo()?.membershipType;

    const KEY_OTHER = 'Other',
        [isModalOpen, setModalOpen] = useState(false),
        [showConfirmation, setShowConfirmation] = useState(false),
        [cancelAttributes, setCancelAttributes] = useState({
            reason: null,
            otherReason: null,
            additionalFeedback: null,
            isAPIError: false
        }),
        reasonOptions = [
            {
                value: 'I changed my mind',
                text: 'I changed my mind'
            },
            {
                value: 'Expected better pricing',
                text: 'Expected better pricing',
            },
            {
                value: 'Dissatisfied with the product selection',
                text: 'Dissatisfied with the product selection',
            },
            {
                value: 'Benefits don’t justify the membership fee',
                text: 'Benefits don’t justify the membership fee',
            },
            {
                value: 'Don’t purchase enough to jusify the fee',
                text: 'Don’t purchase enough to jusify the fee',
            },
            {
                value: KEY_OTHER,
                text: KEY_OTHER,
            },
        ];

    const inputRadioField = (props) => (<>
        { props.errorMsg !== null && props.selectedValue === null && ( // eslint-disable-line react/prop-types
            <PanelErrorMessage>Please select your reason for cancelling</PanelErrorMessage>
        )}
        <Radio {...props} />
    </>);

    const triggerCancelMembership = async (cancelMemParams) => {

        try {
            const resultCancellation = await CancelSBAMembershipAPI.cancelSBAMembership(cancelMemParams),
                { status, data } = resultCancellation;

            if (status == 200 && data?.data?.status !== 'failed') {
                setShowConfirmation(true);
            }
            else {
                throw 'Error in cancel SBA Membership API call';
            }

        } catch (ex) {
            setCancelAttributes({
                otherReason: cancelMemParams.otherReason,
                additionalFeedback: cancelMemParams.additionalFeedback,
                reason: cancelMemParams.reason,
                isAPIError: true
            });
            scrollRef.current?.scrollIntoView?.({ behavior: 'smooth' });
            console.error('Error in cancel SBA Membership API call', ex);
        }
    };

    const CancelMembershipLink = () => (
        <Link onClick={openModalPopup}>Cancel Membership</Link >
    );

    const onSelectReason = (value, index) => {
        if (formikRef.current) {
            const selectedValue = reasonOptions[index].value;
            formikRef.current.setFieldValue('reason', index);
            setCancelAttributes({
                reason: selectedValue,
                additionalFeedback: formikRef.current.values.additionalFeedback,
                otherReason: value === KEY_OTHER ? formikRef.current.values.otherReason : null
            });
        }
    };

    const callbackFnOnErrors = (context) => {
        console.error(context);
    };

    const CancellationRequest = () => (<PanelLayout>
        <PanelHeader>We’re sorry to see you go</PanelHeader>

        <PanelInfo>Before you leave, we might be able to help! Feel free to call us at <BoldText>1 (877) 826-7755</BoldText>.</PanelInfo>
        <PanelInfo>If you cancel your Premium membership today, you will be downgraded to a free account and will no longer receive these exclusive benefits:</PanelInfo>
        <UnorderedList>
            <Item>Proactive Price Protection</Item>
            <Item>Member-only savings</Item>
        </UnorderedList>
        <PanelSubHeader>Tell us why:</PanelSubHeader>
        <PanelInfo>Learning from your experience will help us improve the program for our customers.
            <FormikWrapper
                initialValues={cancelAttributes}
                onSubmit={onSubmit}
                disableSubmit={cancelAttributes.reason === null}
                enableReinitialize={true}
                defineResetOnForm={true}
                validateOnBlur={false}
                callbackFnOnErrors={callbackFnOnErrors}
                callbackFnToFormikRef={(ref) => formikRef.current = ref}
                customCSS={'float: right; align-items: center'}
                footerContent={{
                    components: [
                        {
                            component: Button,
                            btnLabel: 'Keep my benefits',
                            props: {
                                id: 'cancel',
                                variant: 'secondary',
                                title: 'Keep my benefits',
                                type: 'button',
                                size: 'sm',
                                onClickHandler: (event) => {
                                    event.preventDefault();
                                    closeModalPopup();
                                },
                            },
                        },
                        {
                            component: Button,
                            btnLabel: 'End my benefits',
                            type: 'Submit',
                            props: {
                                disabled: !cancelAttributes?.reason,
                                size: 'sm',
                                id: 'submit',
                                title: 'End my benefits',
                                type: 'submit',
                            },
                        }
                    ],
                }}
            >

                <FormikElement
                    name="reason"
                    label="reason"
                    id="reason"
                    selectedValue={cancelAttributes.reason}
                    validateOnChange={false}
                    options={reasonOptions}
                    onChange={onSelectReason}
                    isRequired
                    component={inputRadioField} />

                {cancelAttributes.reason === KEY_OTHER &&
                    <TextFieldOther>
                        <FormikElement
                            name="otherReason"
                            id="otherReason"
                            component={TextArea}
                            isRequired={cancelAttributes.reason === KEY_OTHER}
                            label="Other"
                            maxlength={100}
                            onChange={(event) => {
                                event.preventDefault();
                                formikRef.current.setFieldValue('otherReason', event.target.value);
                            }}
                        /></TextFieldOther>
                }

                <TextFieldFeedback>
                    <FormikElement
                        name="additionalFeedback"
                        component={TextArea}
                        label="Additional feedback"
                        value={cancelAttributes.additionalFeedback}
                        onChange={(event) => {
                            event.preventDefault();
                            formikRef.current.setFieldValue('additionalFeedback', event.target.value);
                        }}
                    />
                </TextFieldFeedback>

                <div ref={scrollRef}>{cancelAttributes?.isAPIError && <NotificationBubble
                    version="sparq"
                    variant={'failure'}
                    alertType="primary"
                    textSize={'md'}
                    id={'notificationId'}
                    alignItem="center"
                >
                    Sorry, we’re having connection issues and are unable to process your cancellation.
                    You can try again later, or cancel over the phone by calling <BoldText>1-555-555-5555</BoldText>.
                </NotificationBubble>}</div>

            </FormikWrapper>
        </PanelInfo>


    </PanelLayout>);

    const openModalPopup = () => {
        setModalOpen(!isModalOpen);
    };

    const closeModalPopup = () => {
        setModalOpen(!isModalOpen);
        setCancelAttributes({});
        setShowConfirmation(false);
        if (showConfirmation) {
            navigateToLandingPage();
        }
    };

    const onSubmit = (values) => {
        triggerCancelMembership({
            ...values,
            membershipProgramType: membershipType,
            reason: values.reason === KEY_OTHER ? `Other-${values.otherReason}` : values.reason,
        });
    };

    const navigateToLandingPage = () => {
        window.location.href = `${window.location.origin}/sahome`;
    };

    const CancellationConfirmation = () => (<PanelLayout>
        <PanelHeader>Your Premium membership has been cancelled</PanelHeader>
        <PanelInfo>You will receive a prorated refund for the unused remainder of your membership period.</PanelInfo>
        <PanelInfo>If you would like to reactivate your Staples advantage membership, please call 1-855-000-0000.</PanelInfo>
        <Button variant={'primary'}
            customCSS={'float: right'}
            onClickHandler={() => {
                navigateToLandingPage();
            }}>Return to homepage</Button>
    </PanelLayout>);

    return (
        <>
            {/*sbaBenefitsMembershipInfo()?.membershipStatus !== 'NOT_A_MEMBER' && <CancelMembershipLink />*/}
            <CancelMembershipLink />
            { isModalOpen && (
                <Modal showModal
                    hasCloseButton={true}
                    onClose={closeModalPopup}
                    closeOnBackdropClick={false}>
                    <Modal.Header>
                        <div />
                    </Modal.Header>
                    <Modal.Body>
                        {showConfirmation ? <CancellationConfirmation /> : <CancellationRequest />}
                    </Modal.Body>
                </Modal>
            )}
        </>
    );

};

CancelMembershipPopup.propTypes = {
    Link: PropTypes.elementType
};

export default CancelMembershipPopup;
