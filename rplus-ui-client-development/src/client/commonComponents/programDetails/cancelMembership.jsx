import React, { useCallback, useState, useRef } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Row, Column } from 'staples-ui/dist/components/Grid/Grid';
import { Button } from 'staples-ui/dist/components/Button/Button';
import { Modal } from 'staples-ui/dist/components/Modal/Modal';
import { reduxForm } from 'redux-form';
import * as GET_CONSTANTS from './constants';
import {
    toggleCancelMembership,
    toggleCancelMembershipNotify,
    cancelMembershipReason
} from '../redux/actions';
import { canclMemshipValidateForm } from '../utils/form-validations';
import CancelMembershipSuccess from './cancelMembershipSuccess';
import { linkTrack } from '../../common/analytics/redux/actions';
import { linkTrackModel } from '../../common/analytics/linkTrackModel';
import { getBreakpoint } from 'staples-ui/dist/utility/helpers';
import { FormikWrapper } from 'staples-ui/dist/components/Formik/FormikWrapper';
import { FormikElement } from 'staples-ui/dist/components/Formik/FormikElement';
import { TextArea } from 'staples-ui/dist/components/TextArea/TextArea';
import { Radio } from 'staples-ui/dist/components/Radio/Radio';
import {
    PanelHeader,
    PanelLayout,
    PanelInfo,
    PanelSubHeader,
    UnorderedList,
    Item,
    BoldText,
    PanelErrorMessage
} from './cancelMembership.styles';

const CancelMembership = () => {
    const dispatch = useDispatch();
    const breakPoint = getBreakpoint();
    let formikRef = useRef(null);

    const isCancelMembershipModalOpen = useSelector((state) => state.sharedState.isCancelMembershipModalOpen);
    const CancelMembershipConstants = GET_CONSTANTS.CancelMembershipConstants;

    const [cancelAttributes, setCancelAttributes] = useState({
        reason: null,
        otherReason: null,
        additionalFeedback: null,
        isAPIError: false
    });

    const reasonOptions = [
        {
            value: CancelMembershipConstants.changeMind,
            text: 'I changed my mind'
        },
        {
            value: CancelMembershipConstants.betterPricing,
            text: 'Expected better pricing',
        },
        {
            value: CancelMembershipConstants.dissatisfiedProduct,
            text: 'Dissatisfied with the product selection',
        },
        {
            value: CancelMembershipConstants.unjustifyFee,
            text: 'Benefits don’t justify the membership fee',
        },
        {
            value: CancelMembershipConstants.unjustifyPurchase,
            text: 'Don’t purchase enough to jusify the fee',
        },
        {
            value: CancelMembershipConstants.otherReason,
            text: 'Other',
        },
    ];

    const closeModal = useCallback(() => {
        dispatch(toggleCancelMembership(false));
        dispatch(linkTrack(linkTrackModel('/', 'overlay:Cancel Membership: keepBenefitsButton')));
    }, [dispatch]);

    const onSubmit = (values) => {
        cancelMembershipReason(values, dispatch)
            .then((res) => {
                if (res?.payload?.status === 'success' || res?.status === 'success') {
                    dispatch(toggleCancelMembership(false)).then(() => {
                        dispatch(toggleCancelMembershipNotify(true));
                    });
                }
            })
            .catch((error) => {
                console.error('Error while processing membership cancellation:', error);
            });

        dispatch(linkTrack(linkTrackModel('/', 'overlay:Cancel Membership: endBenefitsButton')));
    };

    const onSelectReason = (value, index) => {
        if (formikRef) {
            const selectedValue = reasonOptions[index].value;
            formikRef.setFieldValue('reason', index);
            setCancelAttributes({
                reason: selectedValue,
                additionalFeedback: formikRef.values.additionalFeedback,
                otherReason: value === 'Other' ? formikRef.values.otherReason : null
            });
        }
    };

    const inputRadioField = (props) => (<>
        {props.errorMsg !== null && props.selectedValue === null && ( // eslint-disable-line react/prop-types
            <PanelErrorMessage>Please select your reason for cancelling</PanelErrorMessage>
        )}
        <Radio {...props} size="sm" />
    </>);

    const callbackFnToFormikRef = (context) => {
        if (context) {
            formikRef = context;
        }
    };

    const callbackFnOnErrors = (context) => {
        console.error(context);
    };


    return (
        <>

            {!isCancelMembershipModalOpen && <CancelMembershipSuccess />}
            <Modal showModal={isCancelMembershipModalOpen} onClose={closeModal} hasCloseButton={true} fullscreen={breakPoint === 'xs' || breakPoint === 'xxs'} showBackBtn={false}>
                <Modal.Header>
                    <div />
                </Modal.Header>
                <Modal.Body>
                    <PanelLayout>
                        <PanelHeader>We’re sorry to see you go</PanelHeader>
                        <PanelInfo>Before you leave, we might be able to help! Feel free to call us at <BoldText>1-855-815-5390</BoldText>.</PanelInfo>
                        <PanelInfo>If you cancel your membership today, you will no longer receive these exclusive benefits:</PanelInfo>
                        <UnorderedList>
                            <Item>Free Next-Day Delivery with no minimum. (non-members have a $35 minimum)</Item>
                            <Item>10% back in rewards on all ink & toner purchases in store & online</Item>
                            <Item>Guaranteed lowest prices on your 5 favorites</Item>
                        </UnorderedList>
                        <PanelSubHeader>Tell us why:</PanelSubHeader>
                        <Row>
                            <Column spanXS={12} spanSM={12} spanMd={12} spanLG={12}>
                                <FormikWrapper initialValues={cancelAttributes}
                                    onSubmit={onSubmit}
                                    disableSubmit={cancelAttributes.reason === null}
                                    enableReinitialize={true}
                                    defineResetOnForm={true}
                                    validateOnBlur={false}
                                    callbackFnOnErrors={callbackFnOnErrors}
                                    callbackFnToFormikRef={callbackFnToFormikRef}
                                    customCSS={'float: right; align-items: center; padding: 20px 0'}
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
                                                        closeModal();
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
                                    }}>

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

                                    {cancelAttributes.reason === 'Other' &&
                                        <FormikElement
                                            name="otherReason"
                                            id="otherReason"
                                            component={TextArea}
                                            isRequired={cancelAttributes.reason === 'Other'}
                                            label="Other"
                                            maxlength={100}
                                            onChange={(event) => {
                                                event.preventDefault();
                                                formikRef.setFieldValue('otherReason', event.target.value);
                                            }}
                                            customCSS={{ marginTop: '20px' }}
                                        />
                                    }

                                    <FormikElement
                                        name="additionalFeedback"
                                        component={TextArea}
                                        label="Additional feedback"
                                        value={cancelAttributes.additionalFeedback}
                                        onChange={(event) => {
                                            event.preventDefault();
                                            formikRef.setFieldValue('additionalFeedback', event.target.value);
                                        }}
                                        customCSS={{ marginTop: '10px' }}
                                    />
                                </FormikWrapper>
                            </Column>
                        </Row>
                    </PanelLayout>
                </Modal.Body>
            </Modal>
        </>
    );
};

export default reduxForm({
    form: 'CancelMembership',
    validate: canclMemshipValidateForm,
    destroyOnUnmount: false,
    enableReinitialize: true
})(CancelMembership);
