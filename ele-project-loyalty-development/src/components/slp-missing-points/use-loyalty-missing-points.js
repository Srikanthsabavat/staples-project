import { useEffect } from 'react';
import { useDispatch } from 'react-redux';

const useLoyaltyMissingPointsTrigger = () => {
    const dispatch = useDispatch();

    useEffect(() => {
        if (typeof window !== 'undefined') {
            window.loyaltyMissingPoints = () => {
                const action = {
                    type: '@euf/ele-hf/HF_OPEN_LOYALTY_MISSING_POINTS_DRAWER',
                    payload: { openLoyaltyMissingPointsDrawer: true }
                };
                dispatch(action);
            };
        }
    }, []);
};

export default useLoyaltyMissingPointsTrigger;
