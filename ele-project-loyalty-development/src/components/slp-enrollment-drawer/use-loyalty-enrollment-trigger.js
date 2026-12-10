import { useEffect } from 'react';
import { useDispatch } from 'react-redux';

const useLoyaltyEnrollmentTrigger = (isDotcom=false) => {
    const dispatch = useDispatch();

    useEffect(() => {
        if (isDotcom && typeof window !== 'undefined') {
            window.loyaltyEnroll = (props) => {
                const action = {
                    type: '@euf/ele-hf/HF_OPEN_LOYALTY_ENROLLMENT_DRAWER',
                    payload: { ...props, openLoyaltyEnrollmentDrawer: true }
                };
                dispatch(action);
            };

            // Including missing points trigger here so only one custom hook needs to be called in header
            window.loyaltyMissingPoints = (props) => {
                const action = {
                    type: '@euf/ele-hf/HF_OPEN_LOYALTY_MISSING_POINTS_DRAWER',
                    payload: { ...props, openLoyaltyMissingPointsDrawer: true }
                };
                dispatch(action);
            };
            window.loyaltyOnboarding = (props) => {
                const action = {
                    type: '@euf/ele-hf/HF_OPEN_SLP_ONBOARDING_DRAWER',
                    payload: { ...props, openSLPOnboardingDrawer: true }
                };
                dispatch(action);
            };
            window.loyaltyOffers = (props) => {
                const action = {
                    type: '@euf/ele-hf/HF_OPEN_LOYALTY_OFFERS_DRAWER',
                    payload: { ...props, openLoyaltyOffersDrawer: true }
                };
                dispatch(action);
            };
            window.loyaltySkuOffers = (props) => {
                const action = {
                    type: '@euf/ele-hf/HF_OPEN_LOYALTY_SKU_OFFERS_DRAWER',
                    payload: { ...props, openLoyaltySKUOffersDrawer: true }
                };
                dispatch(action);
            };
            window.loyaltyBonusPointsCategories = (props) => {
                const action = {
                    type: '@euf/ele-hf/HF_OPEN_LOYALTY_BPC_DRAWER',
                    payload: { ...props, openLoyaltyBPCDrawer: true }
                };
                dispatch(action);
            };
            window.loyaltyHowToDrawer = (props) => {
                const action = {
                    type: '@euf/ele-hf/HF_OPEN_LOYALTY_HOW_TO_DRAWER',
                    payload: { ...props, openLoyaltyHowToDrawer: true }
                };
                dispatch(action);
            };
        }
    }, [isDotcom]);
};

export default useLoyaltyEnrollmentTrigger;
