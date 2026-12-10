import React, { useEffect, useRef, useState } from 'react';
import PropTypes from 'prop-types';
import {
    Drawer,
    Button,
    FormikWrapper,
    FormikElement,
    TextInput,
    Link,
    NotificationBubble,
    Spinner
} from 'staples-ui';
import { colors } from 'staples-ui/dist/styles/colors';
import { typography } from 'staples-ui/dist/styles/fonts';
import { mixinBreakpoint } from 'staples-ui/dist/styles/spacing';
import enroll_API from '../../apis/slpEnroll_API';
import styled from 'styled-components';
import ProfilePanel from '../slp-onboarding/profile-panel';
import * as profileConstants from '../slp-onboarding/profile-panel-constants';
import TermsPanel from '../slp-terms-and-conditions/terms-conditions-panel';
import { SLPInvokeAnalytics } from '../../redux/actions';
import { useCloseOnNav } from '../common/drawer-comps';

const ERROR_GENERIC = 'Whoops! There was a problem enrolling you. Please try again later.';
const ERROR_LABELS = {
    GRS_ERROR_INVALID_FIRTSNAME: 'first name',
    GRS_ERROR_INVALID_LASTNAME: 'last name',
    GRS_ERROR_INVALID_PHONENUMBER: 'phone number',
    GRS_ERROR_INVALID_COMPANYNAME: 'organization name',
    GRS_ERROR_MISSING_COMPANYNAME: 'organization name',
    GRS_ERROR_INVALID_COMPANY_DESIGNATION: 'role',
    GRS_ERROR_INVALID_ZIPCODE: 'zip code',
    GRS_ERROR_INVALID_ADDRESSLINE1: 'address',
    GRS_ERROR_INVALID_ADDRESSLINE2: 'address',
    GRS_ERROR_INVALID_CITY: 'city',
    GRS_ERROR_INVALID_STATE: 'state',
    GRS_ERROR_INVALID_COUNTRY_CODE: 'country code',
    GRS_ERROR_MISSING_EMAILID: 'email',
    GRS_ERROR_INVALID_EMAILID: 'email'
};

// Same regex as GUS firstLastNameDotcomValidation (user-ui-client utils)
const NAME_REGEX = /^[a-zA-Z\s]+$/;

const SLPEnrollmentDrawer = ({
    title,
    apiProxy,
    onOpen,
    onClose,
    onSuccess,
    showDrawer,
}) => {
    const drawerRef = useRef();
    const [formikRef, setFormikRef] = useState(null);
    const [userInfo, setUserInfo] = useState({});
    const [isLoading, setLoading] = useState(true);
    const [isSubmitting, setSubmitting] = useState(false);
    const [submitError, setSubmitError] = useState(false);
    const [isLoadError, setLoadError] = useState(false);
    const [showTerms, setShowTerms] = useState(false);
    const [accountType, setAccountType] = useState(profileConstants.TYPE_CONSUMER);
    const [formValues, setFormValues] = useState({});

    useCloseOnNav(drawerRef);

    const onAccountTypeSelect = (selection) => setAccountType(selection);

    const showCompanyInfo = () => accountType === profileConstants.TYPE_BUSINESS;

    const onSubmit = (values) => {
        const firstName = userInfo.contact?.firstName || values.firstName;
        const lastName = userInfo.contact?.lastName || values.lastName;
        const companyName = userInfo.contact?.companyName || values.companyName;
        // const companyDesignation = userInfo.contact?.companyDesignation || values.companyDesignation;
        const emailId = userInfo.contact?.email;
        const phoneNumber = userInfo.contact?.phone2 || values.phone.replace(/[()\s-]/g, '');
        const termsAndConditionAccepted = 'Y';
        setSubmitError(false);
        setSubmitting(true);
        enroll_API.enroll(accountType, { firstName, lastName, emailId, phoneNumber, termsAndConditionAccepted, companyName }, apiProxy)
            .then((results) => {
                if (results.data?.success) {
                    onSuccess?.(results.data.rewardsNumber);
                    drawerRef.current?.close?.('enrolled');
                    SLPInvokeAnalytics({
                        type: 'REWARDS_SIGNUP_SUCCESS',
                        payload: {
                            rewardstier: 'SLP',
                            email: emailId,
                            rewardsNumber: results?.data?.rewardsNumber
                        }
                    });
                } else {
                    setSubmitError(results.data?.code ?? 'UNKNOWN');
                }
            })
            // eslint-disable-next-line no-unused-vars
            .catch((error) => {
                setSubmitError(true);
                SLPInvokeAnalytics({
                    type: 'REWARDS_SIGNUP_ERROR'
                });
            })
            .finally(() => setSubmitting(false));
    };

    const onFieldChange = (fieldName) => (
        (e, value) => {
            const newValues = { ...formValues };
            newValues[fieldName] = value;
            setFormValues(newValues);
        }
    );

    const setFormikRefHandler = (ref) => {
        setFormikRef(ref);
    };

    const drawerCloseHandler = () => {
        formikRef && formikRef.resetForm();
        setFormikRef(null);
        onClose();
        SLPInvokeAnalytics({
            type: 'LINK_TRACK',
            payload: {
                linkTo: '#',
                text: `EnrollmentDrawer: Cancel`
            }
        });
    };

    const validateText = (name, maxLength) => ((text = '') => {
        const trimmed = text.trim();
        if (trimmed.length === 0 || trimmed.length > maxLength) {
            return `${name} must be between 1 and ${maxLength} characters`;
        }
    });

    // Letters and spaces only, same as GUS "Edit user details"
    const validateName = (name, maxLength) => ((text = '') => (
        validateText(name, maxLength)(text)
        || (!NAME_REGEX.test(text.trim()) ? `Please enter a valid ${name.toLowerCase()}` : undefined)
    ));

    const validateCompany = (text) => (showCompanyInfo() ? validateText('Organization name', 30)(text) : null);

    useEffect(() => {
        if (showDrawer) {
            setLoading(true);

            enroll_API.getUserInfo(apiProxy)
                .then((result) => {
                    setUserInfo(result.data);
                })
                .catch((error) => {
                    console.error('Enrollment Drawer load error:', error);
                    setLoadError(true);
                })
                .finally(() => setLoading(false));
        } else {
            setSubmitError(false);
            setLoadError(false);
        }
    }, [showDrawer]);

    const getSubmitErrorMessage = (code) => {
        if (code === 'GRS_ERROR_EMAIL_ADDRESS_EXISIS') {
            return <span>Your email address is associated with an existing Easy Rewards™ account. Contact us at <Link size={'lg'} customCSS={'margin: 0;'} href={'mailto:staplesrewards@staples.com'}>staplesrewards@staples.com</Link> for assistance and you’ll be earning and saving in no time.</span>;
        }
        if (code === 'GRS_ERROR_INVALID_FIRTSNAME' && !userInfo.contact?.firstName) {
            return 'The provided first name is invalid. Please re-enter:';
        }
        if (code === 'GRS_ERROR_INVALID_LASTNAME' && !userInfo.contact?.lastName) {
            return 'The provided last name is invalid. Please re-enter:';
        }
        if (code === 'GRS_ERROR_INVALID_COMPANYNAME') {
            return 'The provided organization name is invalid. Please re-enter:';
        }

        const label = ERROR_LABELS[code];

        if (label) {
            return `There was a problem with the ${label} value. You can fix this by going to your Account Info page.`;
        }

        return ERROR_GENERIC;
    };


    useEffect(() => {
        if (showDrawer) {
            drawerRef.current.open();
        } else {
            drawerRef.current.close();
        }
    }, [showDrawer]);

    const loadFormPanel = () => (
        <Container>
            <Headline>We need some information to complete your enrollment</Headline>
            {submitError && (
                <NotificationBubble variant={'failure'}>{getSubmitErrorMessage(submitError)}</NotificationBubble>
            )}
            <FormikWrapper
                initialValues={formValues}
                defineSubmitOnForm={true}
                enableReinitialize={true}
                focusOnFirstElement={false}
                onSubmit={onSubmit}
                callbackFnToFormikRef={setFormikRefHandler}
                disableSubmit
            >
                {(!userInfo.contact?.firstName || !userInfo.contact?.lastName) && (
                    <FormRow>
                        {!userInfo.contact?.firstName && (
                            <FieldWrapper>
                                <FormikElement
                                    name="firstName"
                                    component={TextInput}
                                    label="First name"
                                    isRequired
                                    validateOnChange
                                    validate={validateName('First name', 15)}
                                    onChange={onFieldChange('firstName')}
                                />
                            </FieldWrapper>
                        )}

                        {!userInfo.contact?.lastName && (
                            <FieldWrapper>
                                <FormikElement
                                    name="lastName"
                                    component={TextInput}
                                    label="Last name"
                                    isRequired
                                    validateOnChange
                                    validate={validateName('Last name', 20)}
                                    onChange={onFieldChange('lastName')}
                                />
                            </FieldWrapper>
                        )}
                    </FormRow>
                )}

                {!userInfo.contact?.phone2 && (
                    <FormRow>
                        <FieldWrapper>
                            <FormikElement
                                name="phone"
                                component={TextInput}
                                label="Phone number"
                                isRequired
                                validateOnChange
                                type="phone"
                                onChange={onFieldChange('phone')}
                            />
                        </FieldWrapper>
                    </FormRow>
                )}


                <ProfilePanel onSelect={onAccountTypeSelect} selectedValue={accountType} />

                <Hideable hidden={!showCompanyInfo()}>
                    <FormRow>
                        <FieldWrapper>
                            <FormikElement
                                name={'companyName'}
                                component={TextInput}
                                label={accountType == profileConstants.TYPE_BUSINESS ? 'Organization' : 'School'}
                                isRequired={showCompanyInfo()}
                                validateOnChange
                                validate={validateCompany}
                                onChange={onFieldChange('companyName')}
                            />
                        </FieldWrapper>
                    </FormRow>
                </Hideable>
            </FormikWrapper>

            {isSubmitting && (
                <SubmittingContainer>
                    <Spinner size={'lg'} />
                </SubmittingContainer>
            )}
        </Container>
    );

    return (
        <Drawer
            id="loyalty-slp-enrollment-drawer"
            side={'right'}
            onClose={drawerCloseHandler}
            onOpen={onOpen}
            backText={'back'}
            backCallback={() => setShowTerms(false)}
            ref={drawerRef}
        >
            <Drawer.Trigger><React.Fragment /></Drawer.Trigger>

            <Drawer.Content>
                <Drawer.Title>
                    {title}
                    <Drawer.Close />
                </Drawer.Title>
                {showTerms && <Drawer.StickyHeader />}
                <Drawer.Body>
                    {isLoading || isLoadError ? (
                        <LoadingPanel>
                            {isLoading ? (
                                <Spinner size={'lg'} />
                            ) : (
                                <Error>Whoops! There was a problem gathering your info. Please make sure you&apos;re logged in and try again.</Error>
                            )
                            }

                        </LoadingPanel>
                    ) : showTerms ? (
                        <TermsPanel />
                    ) : (
                        loadFormPanel()
                    )}
                </Drawer.Body>

                {!showTerms && (
                    <Drawer.Footer>
                        <Footer>
                            <Disclaimer>
                                By joining Easy Rewards, you agree to the Staples and Easy Rewards <InlineLink onClick={() => setShowTerms(true)}>Terms and Conditions</InlineLink>, <InlineLink href={'/hc?id=dbb94c10-973c-478b-a078-00e58f66ba32'}>Privacy Notice</InlineLink>, <InlineLink href={'/hc?id=d0641e76-dd9f-4d69-80d3-ff148ddcd188'}>California Notice</InlineLink>. You also agree to receive Staples promotional communications.
                                You may unsubscribe at any time.
                            </Disclaimer>
                            <ActionRow>
                                <Link
                                    onClick={drawerCloseHandler}
                                    customCSS={'padding: 0 20px'}
                                    size={'lg'}
                                >
                                    Cancel
                                </Link>
                                <Button disabled={isLoading || isLoadError} onClickHandler={() => formikRef && formikRef.submitForm()} customCSS={'margin: 0;'}>
                                    Join Easy Rewards
                                </Button>
                            </ActionRow>
                        </Footer>
                    </Drawer.Footer>
                )}
            </Drawer.Content>
        </Drawer>
    );
};

SLPEnrollmentDrawer.defaultProps = {
    title: 'Join Staples Easy Rewards',
    apiProxy: 'rewards',
    onOpen: () => { },
    onClose: () => { },
    showDrawer: false
};

SLPEnrollmentDrawer.propTypes = {
    title: PropTypes.string,
    apiProxy: PropTypes.string,
    onOpen: PropTypes.func,
    onClose: PropTypes.func,
    onSuccess: PropTypes.func,
    showDrawer: PropTypes.bool
};

export default SLPEnrollmentDrawer;

const InlineLink = (props) => <Link {...props} customCSS={'margin: 0;'} color={'black'} />;

const Container = styled.div`
    --font-size-large: 16px;
    --line-eight-large: 24px;
    --font-size-small: 14px;
    --line-height-small: 20px;

    ${mixinBreakpoint('xs', `
        --font-size-large: 14px;
        --line-eight-large: 20px;
        --font-size-small: 12px;
        --line-height-small: 16px;        
    `)}
`;

const SubmittingContainer = styled.div`
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    z-index: 100;
    display: flex;
    justify-content: center;
    align-items: center;
    background-color: ${colors.light_gray_transparent};
`;

const Headline = styled.h2`
    margin: 0;
    font-size: var(--font-size-large);
    font-family: ${typography.type.motiva_medium};
    line-height: var(--line-height-large);
    margin-top: 12px;
    margin-bottom: 24px;
`;

const Footer = styled.div`
    display: flex;
    flex-direction: column;
    margin: 12px 0;
`;

const ActionRow = styled.div`
    display: flex;
    justify-content: flex-end;
    align-items: center;
    margin-top: 24px;
`;

const Disclaimer = styled.div`
    font-size: var(--font-size-small);
    font-family: ${typography.type.motiva_light};
    line-height: var(--line-height-small); 
`;

const Hideable = styled.div`
    visibility: ${({ hidden }) => (hidden ? 'hidden' : 'visible')};
    height: ${({ hidden }) => (hidden ? 0 : 'unset')};
    width: ${({ hidden }) => (hidden ? 0 : 'unset')};
`;

const FormRow = styled.div`
    display: flex;
    padding: 12px 0 24px 0;

    > :nth-child(even) {
        margin-left: 12px;
    }
`;

const FieldWrapper = styled.div`
    width: 100%;        
`;

const LoadingPanel = styled.div`
    width: 100%;
    height: 500px;
    background-color: ${colors.white};
    display: flex;
    align-items: center;
    justify-content: center;
`;

const Error = styled.h2`
    color: ${colors.staples_red};
`;
