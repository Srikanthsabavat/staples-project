import React, { useRef, useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import { Drawer, Button, Link, FormikWrapper, FormikElement, TextInput, Spinner, NotificationBubble } from 'staples-ui';
import { colors } from 'staples-ui/dist/styles/colors';
import profile_API from '../../apis/slpProfile_API';
import { TYPE_CONSUMER, TYPE_BUSINESS } from './profile-panel-constants';
import ProfilePanel from './profile-panel';
import styled from 'styled-components';
import { useCloseOnNav } from '../common/drawer-comps';

const NOP = () => {};

const ProfileDrawer = ({ apiProxy, onOpen=NOP, onClose=NOP, showDrawer, onSuccess }) => {
    const drawerRef = useRef();
    const formRef = useRef();
    const [accountType, setAccountType] = useState(TYPE_CONSUMER);
    const [loading, setLoading] = useState(true);
    const [loadingError, setLoadingError] = useState(false);
    const [error, setError] = useState(false);
    const [phoneNumber, setPhoneNumber] = useState(null);
    const [companyName, setCompanyName] = useState();
    const [companyDesignation, setCompanyDesignation] = useState();
    const requiresCompanyInfo = () => accountType !== TYPE_CONSUMER;

    useEffect(() => {
        profile_API.getAccountInfo(apiProxy)
            .then((results) => {
                const account = results.data?.accounts?.[0];
                const contactInfo = account?.contactInfo ?? {};
                setPhoneNumber(contactInfo.phoneNumber);
                setCompanyName(contactInfo.companyName);
                setCompanyDesignation(contactInfo.companyDesignation);
                account && setAccountType(account.accountType.toLowerCase());
            })
            .catch((error) => {
                console.error('Could not get accountInfo', error);
                setLoadingError(true);
            })
            .finally(() => setLoading(false));
    }, []);

    useEffect(() => {
        if (showDrawer) {
            drawerRef.current.open();
        } else {
            drawerRef.current.close();
        }
    }, [showDrawer]);

    useCloseOnNav(drawerRef);

    const onSubmit = (formValues) => {
        setError(false);
        setLoading(true);
        const data = { accountType, contactInfo: { phoneNumber, ...formValues } };

        profile_API.updateProfile(apiProxy, 'accountType', data)
            .then((results) => {
                if (results.data?.success) {
                    onSuccess?.(accountType);
                    drawerRef.current?.close?.();
                } else {
                    setError(true);
                }
            })
            .catch(() => { setError(true); })
            .finally(() => setLoading(false));
    };

    const onSelect = (value) => {
        setAccountType(value);
    };

    const update = () => {
        if (requiresCompanyInfo()) {
            formRef.current.submitForm();
        } else {
            onSubmit({});
        }
    };

    return (
        <Drawer ref={drawerRef} onClose={onClose} onOpen={onOpen}>
            <Drawer.Trigger><React.Fragment /></Drawer.Trigger>
            <Drawer.Content>
                <Drawer.Title>
                    Who do you shop for?
                    <Drawer.Close />
                </Drawer.Title>
                <Drawer.Body>
                    { error && <NotificationBubble variant={'failure'} maxWidth={true}>Whoops! Something went wrong. Please try again later.</NotificationBubble>}
                    <ProfilePanel selectedValue={accountType} onSelect={onSelect} />
                    { requiresCompanyInfo() && (
                        <FormikWrapper callbackFnToFormikRef={(formik) => formRef.current = formik} onSubmit={onSubmit} initialValues={{ companyName, companyDesignation }}>
                            <FormContainer>
                                <FormikElement name={'companyName'} component={TextInput} label={accountType == TYPE_BUSINESS ? 'Company' : 'School'} isRequired customCSS={'margin: 12px 0;'} validateOnChange />
                                <FormikElement name={'companyDesignation'} component={TextInput} label={'Title'} isRequired customCSS={'margin: 12px 0;'} validateOnChange />
                                { !phoneNumber && (
                                    <FormikElement name={'phoneNumber'} component={TextInput} type="phone" label={'Phone'} isRequired customCSS={'margin: 12px 0;'} validateOnChange />
                                )}
                            </FormContainer>
                        </FormikWrapper>
                    )}
                    { loading && <Loading><Spinner size={'lg'} /></Loading> }
                    { loadingError && <LoadingError><h2>Whoops! Something went wrong. Please make sure you are enrolled in Easy Rewards and try again.</h2></LoadingError>}
                </Drawer.Body>
                <Drawer.Footer>
                    <Footer>
                        <Link size={'lg'} onClick={() => drawerRef.current?.close?.()}>Cancel</Link>
                        <Button onClickHandler={update} disabled={loading || loadingError}>Update</Button>
                    </Footer>
                </Drawer.Footer>
            </Drawer.Content>
        </Drawer>
    );
};

export default ProfileDrawer;

ProfileDrawer.propTypes = {
    apiProxy: PropTypes.string,
    onOpen: PropTypes.func,
    onClose: PropTypes.func,
    onSuccess: PropTypes.func,
    showDrawer: PropTypes.bool
};

const Loading = styled.div`
    position: absolute;
    top: 0;
    left: 0;
    height: 100%;
    width: 100%;
    opacity: 60%;
    background-color: ${colors.dark_gray_1};
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 100;
`;

const LoadingError = styled.div`
    position: absolute;
    top: 0;
    left: 0;
    height: 100%;
    width: 100%;
    background-color: ${colors.white};
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 100;
    text-align: center;

    h2 {
        color: b${colors.staples_red};
    }
`;

const FormContainer = styled.div`
    display: flex;
    flex-direction: column;

    ${FormikElement} {
        margin: 24px 0;
    }
`;

const Footer = styled.div`
    display: flex;
    align-items: center;
    justify-content: flex-end;
`;
