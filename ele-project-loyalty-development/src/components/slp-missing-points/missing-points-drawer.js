import React, { useEffect, useRef, useState } from 'react';
import PropTypes from 'prop-types';
import styled from 'styled-components';
import { Link, Drawer, FormikWrapper, FormikElement, TextInput, TextArea, Button, CircleIcon, SingleDatePicker, NotificationBubble, useBreakpoint, Radio } from 'staples-ui';
import { colors } from 'staples-ui/dist/styles/colors';
import { typography } from 'staples-ui/dist/styles/fonts';
import client from '../../apis/axios-instance';
import { useSelector } from 'react-redux';
import { sessionPath } from '../../apis/utils';
import { LoadErrorPanel, LoadingPanel, SubmitPanel, useCloseOnNav } from '../common/drawer-comps';

const ERROR_MSG = 'Sorry something went wrong. Please try again or contact customer service.';
const [OPTION_ONLINE, OPTION_POS] = ['OPTION_ONLINE', 'OPTION_POS'];

const useAccountInfo = (apiProxy) => {
    const fromState = useSelector((state) => state.loyalty?.accountInfo);
    const [accountInfo, setAccountInfo] = useState({});
    const [reloadNeeded, setReloadNeeded] = useState(true);
    const [isLoading, setLoading] = useState(false);
    const [loadError, setLoadError] = useState(null);

    useEffect(() => {
        if (fromState) {
            setAccountInfo(fromState);
        } else if (reloadNeeded) {
            setLoadError(null);
            setLoading(true);
            client.get(`${sessionPath(apiProxy)}/slpProfileProxy/accountInfo`)
                .then((result) => {
                    if (result.data?.code === 'GRS_SUCCESS_LOOKUP_REWARDS') {
                        setAccountInfo(result.data?.accounts?.[0]);
                    } else {
                        throw result.data?.code;
                    }
                })
                .catch((error) => {
                    setLoadError(error);
                })
                .finally(() => {
                    setLoading(false);
                    setReloadNeeded(false);
                });
        }
    }, [reloadNeeded]);

    return { accountInfo, isLoading, loadError, setReloadNeeded };
};

const formatMMDDYY = (date) => {
    const month = `${date.getMonth()+1}`.padStart(2, '0');
    const day = `${date.getDate()}`.padStart(2, '0');
    const year = `${date.getFullYear()}`.slice(-2);
    return `${month}${day}${year}`;
};

const MissingPointsDrawer = ({ apiProxy='rewards', showDrawer, onOpen, onClose }) => {
    const [formikRef, setFormikRef] = useState();
    const [isSubmitting, setSubmitting] = useState(false);
    const [showConfirmation, setShowConfirmation] = useState(false);
    const [error, setError] = useState();
    const [transactionDate, setTransactionDate] = useState(new Date());
    const [origin, setOrigin] = useState(OPTION_ONLINE);
    const drawerRef = useRef();
    const { accountInfo, isLoading, loadError, setReloadNeeded } = useAccountInfo(apiProxy);
    // const contactInfo = useSelector((state) => state.loyalty?.accountInfo?.contactInfo ?? {});
    const breakpoint = useBreakpoint();

    const _onClose = () => {
        formikRef?.resetForm?.();
        setFormikRef(null);
        setSubmitting(false);
        setShowConfirmation(false);
        setError(null);
        onClose?.();
    };

    const onSubmit = (values) => {
        setError(null);
        setSubmitting(true);
        const { requestedPoints, remarks } = values;
        const transactionId = origin === OPTION_ONLINE
            ? values.transactionId
            : `POS.${values.posStoreNo?.padStart?.(4, '0')}.${formatMMDDYY(transactionDate)}.${values.posTransId?.padStart?.(5, '0')}.${values.posRegNo?.padStart?.(2, '0')}`;
        const data = { transactionDate, transactionId, requestedPoints, remarks, contactInfo: accountInfo.contactInfo };
        client.post(`${sessionPath(apiProxy)}/slpMissingPointsProxy/requestMissingPoints`, data)
            .then((result) => {
                if (result.data?.code === 'MISSING_POINTS_INSERT_SUCCESS') {
                    setShowConfirmation(true);
                } else {
                    setError(ERROR_MSG);
                }
            })
            .catch((err) => {
                console.error('Error submitting missing points', err);
                setError(ERROR_MSG);
            })
            .finally(() => {
                setSubmitting(false);
            });
    };

    const handleClose = () => {
        drawerRef.current.close();
    };

    useEffect(() => {
        showDrawer && drawerRef.current?.open?.();
    }, [showDrawer]);

    useCloseOnNav(drawerRef);

    const setFormikRefHandler = (ref) => setFormikRef(ref);

    const getMinDate = () => {
        const minDate = new Date();
        minDate.setFullYear(minDate.getFullYear() - 1);
        return minDate;
    };

    const getNumberValidator = (name, max) => (
        (val) => {
            if (!val || val.length === 0) {
                return 'Required';
            }

            if (val.length > max) {
                return `${name} must be ${max} characters or fewer.`;
            }

            if (!/^[\d]*$/.test(val)) {
                return `${name} must contain only digits.`;
            }
        }
    );

    const loadCommonFormElements = () => (
        <>
            <SingleDatePicker
                defaultDate={transactionDate}
                maxDate={new Date()}
                minDate={getMinDate()}
                title={'Order date'}
                onSelect={(date) => {
                    const currentDate = new Date();

                    if (date.getTime() > currentDate.getTime()) {
                        setTransactionDate(currentDate);
                        return;
                    }

                    if (date.getTime() < getMinDate().getTime()) {
                        setTransactionDate(getMinDate());
                        return;
                    }

                    setTransactionDate(date);
                }
                }
                size={['xs'].includes(breakpoint) ? 'xs' : 'lg'}
            />
            <FormikElement
                name="requestedPoints"
                component={TextInput}
                label="# of Missing points"
                isRequired
                validateOnChange
                validate={getNumberValidator('Points', 10)}
            />
            <FormikElement
                name="remarks"
                component={TextArea}
                label="Offer details"
                isRequired
                validateOnChange
                height={128}
            />
        </>
    );

    const loadOnlineForm = () => (
        <FormikWrapper callbackFnToFormikRef={setFormikRefHandler} initialValues={{}} onSubmit={onSubmit}>
            <FormContainer>
                <FormikElement
                    name="transactionId"
                    component={TextInput}
                    label="Order number"
                    isRequired
                    validateOnChange
                    validate={getNumberValidator('Order number', 30)}
                />
                { loadCommonFormElements() }
            </FormContainer>
        </FormikWrapper>
    );

    const loadPosForm = () => (
        <FormikWrapper callbackFnToFormikRef={setFormikRefHandler} initialValues={{}} onSubmit={onSubmit}>
            <FormContainer>
                <FormikElement
                    name="posStoreNo"
                    component={TextInput}
                    label="Store number"
                    isRequired
                    validateOnChange
                    validate={getNumberValidator('Store number', 4)}
                />
                <FormikElement
                    name="posRegNo"
                    component={TextInput}
                    label="Register number"
                    isRequired
                    validateOnChange
                    validate={getNumberValidator('Register number', 2)}
                />
                <FormikElement
                    name="posTransId"
                    component={TextInput}
                    label="Transaction ID"
                    isRequired
                    validateOnChange
                    validate={getNumberValidator('Transaction ID', 5)}
                />
                { loadCommonFormElements() }
            </FormContainer>
        </FormikWrapper>
    );

    return (
        <Drawer ref={drawerRef} onClose={_onClose} onOpen={() => onOpen?.()}>
            <Drawer.Trigger><></></Drawer.Trigger>
            <Drawer.Content>
                <Drawer.Title>Report Missing Points<Drawer.Close /></Drawer.Title>
                <Drawer.Body customCSS={'padding: 0;'}>
                    {isLoading ? (
                        <LoadingPanel />
                    ) : loadError ? (
                        <LoadErrorPanel message={'Oops! There was a problem accessing your information.'} onRetry={() => setReloadNeeded(true)} />
                    ) : (
                        <Container>
                            {showConfirmation ? (
                                <ConfirmationPane>
                                    <IconContainer><CircleIcon name={'email'} color={'brand'} iconColor={'white'} size={36} /></IconContainer>
                                    <h2>Thank you.</h2>
                                    <p>Your submission has been received and will be investigated. Please allow up to 5 business days for review.</p>
                                </ConfirmationPane>
                            ) : (
                                <>
                                    {error && <NotificationBubble variant={'failure'} customCSS={'margin-bottom: 12px;'}>{error}</NotificationBubble>}
                                    <h2>We just need a few pieces of information:</h2>
                                    <label>Was your order placed:</label>
                                    <Radio
                                        orientation={'horizontal'}
                                        options={[{ id: OPTION_ONLINE, text: 'Online', value: OPTION_ONLINE }, { id: OPTION_POS, text: 'In store', value: OPTION_POS }]}
                                        selectedValue={OPTION_ONLINE}
                                        onChange={(value) => setOrigin(value)}
                                        customCSS={'margin-bottom: 24px;'}
                                    />

                                    {origin === OPTION_ONLINE ? loadOnlineForm() : loadPosForm()}

                                    <Disclaimer><strong>Disclaimer:</strong> Easy Rewards points for qualifying purchases are usually issued within 24-48 hours after an in-store purchase or shipment of an online or phone order.</Disclaimer>

                                    {isSubmitting && <SubmitPanel />}
                                </>
                            )}
                        </Container>
                    )}
                </Drawer.Body>
                <Drawer.Footer>
                    <ActionRow>
                        {showConfirmation ? (
                            <Button onClickHandler={handleClose}>Close</Button>
                        ) : (
                            <>
                                <Link
                                    onClick={handleClose}
                                    customCSS={'padding: 0 20px'}
                                    size={'lg'}
                                >
                                    Cancel
                                </Link>
                                <Button disabled={isSubmitting} onClickHandler={() => formikRef?.submitForm?.()} customCSS={'margin: 0;'}>
                                    Send
                                </Button>
                            </>
                        )}
                    </ActionRow>
                </Drawer.Footer>
            </Drawer.Content>
        </Drawer>
    );
};

export default MissingPointsDrawer;

MissingPointsDrawer.propTypes = {
    apiProxy: PropTypes.string,
    onOpen: PropTypes.func,
    onClose: PropTypes.func,
    showDrawer: PropTypes.bool
};

const Container = styled.div`
    position: relative;
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    padding: 36px 24px;

    h2 {
        margin-bottom: 36px;
    }
`;

const IconContainer = styled.div`
    display: flex;
    justify-content: center;
    align-items: center;
    width: 100%;
    padding: 56px 0;
`;

const FormContainer = styled.div`
    display: flex;
    flex-direction: column;
    width: 100%;
    gap: 24px;
    align-items: stretch;

    label {
        color: ${colors.ink_light_black};
        text-transform: none;
    }

    > div {
        width: 100%;
    }
`;

const ActionRow = styled.div`
    display: flex;
    justify-content: flex-end;
    align-items: center;
    gap: 24px;
`;

const ConfirmationPane = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 100%;
    text-align: center;
`;

const Disclaimer = styled.div`
    text-align: center;
    margin: 24px 0;

    strong {
        font-family: ${typography.type.motiva_medium};
    }
`;
