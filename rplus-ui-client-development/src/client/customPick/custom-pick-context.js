import React, { createContext, useCallback, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Axios from 'axios';
import { setCustomPicksAction } from './redux/actions';
import { dotcomAnalytics } from '../common/analytics/dotcomAnalytics';
import { linkTrack } from '../common/analytics/redux/actions';
import { linkTrackModel } from '../common/analytics/linkTrackModel';
import { Modal } from 'staples-ui/dist/components/Modal/Modal';

const CustomPickContext = createContext();

export default CustomPickContext;

export const SLOT_KEYS = ['slot1', 'slot2', 'slot3', 'slot4', 'slot5'];

// eslint-disable-next-line react/prop-types
export const CustomPickContextWrapper = ({ children }) => {
    const { customPicks, memberError } = useSelector((state) => state.customPickState ?? {});
    const memberEmailAddress = useSelector((state) => state.cartState?.res?.userProfile?.contact?.email);
    const [addedPicks, setAddedPicks] = useState({});
    const [removedPicks, setRemovedPicks] = useState({});
    const [customPicksLoadError, setCustomPicksLoadError] = useState(false);
    const [loadingCustomPicks, setLoadingCustomPicks] = useState(false);
    const [submittingCustomPicks, setSubmittingCustomPicks] = useState(false);
    const dispatch = useDispatch();
    const isModified = useMemo(() => Object.keys(addedPicks).length > 0 || Object.keys(removedPicks).length > 0, [addedPicks, removedPicks]);
    const isModifiable = useMemo(() => {
        if (memberError || !customPicks) { 
            return false; 
        }
        const filledSlots = SLOT_KEYS.map((slot) => customPicks[slot]).filter((pick) => Object.keys(pick).length > 0);
        return filledSlots.length === 0 || filledSlots.some((pick) => pick.isEditable);
    }, [customPicks, memberError]);
    const [maxSlotsError, setMaxSlotsError] = useState(false);
    const [saveStatus, setSaveStatus] = useState(null);

    const clearSaveStatus = useCallback(() => setSaveStatus(null), []);

    const reloadCustomPicks = () => {
        setLoadingCustomPicks(true);
        return Axios.get('/rplus/session/api/customPick/retrieveCustomPickSkus')
            .then((resp) => {
                dispatch(setCustomPicksAction(resp.data));
            })
            .catch((error) => setCustomPicksLoadError(error))
            .finally(() => setLoadingCustomPicks(false));
    };

    const getSubmitPayload = () => {
        const updateRequest = JSON.parse(JSON.stringify(customPicks));
        updateRequest.memberEmailAddress = memberEmailAddress;

        SLOT_KEYS.forEach((slot) => {
            if (addedPicks[slot]) {
                updateRequest[slot] = { ...updateRequest[slot], skuNo: addedPicks[slot]?.itemId, type: 'CUSTOM_PICK', productDetails: null };
            }
            else if (removedPicks[slot]) {
                updateRequest[slot] = { ...updateRequest[slot], skuNo: null, type: null, productDetails: null };
            }
        });

        return updateRequest;
    };

    const savePickChanges = () => {
        setSubmittingCustomPicks(true);
        clearSaveStatus();
        Axios.post('/rplus/session/api/customPick/updateCustomPickSku', getSubmitPayload())
            .then((resp) => {
                setAddedPicks({});
                setRemovedPicks({});
                reloadCustomPicks();
                setSaveStatus({ success: true });
                dotcomAnalytics.rewardsPlusCustomPickSKUTrackSuccess('SUBMIT_SELECTION ', {
                    items: SLOT_KEYS.map((slot) => resp.data[slot]?.skuNo).filter((skuNo) => skuNo)
                });
            })
            .catch((error) => {
                setSaveStatus({ error });
                dotcomAnalytics.rewardsPlusCustomPickSKUTrackFailure(error);
            })
            .finally(() => setSubmittingCustomPicks(false));
    };

    const removeSavedPick = (slot) => {
        const skuItem = customPicks[slot];
        const newRemoved = { ...removedPicks };
        newRemoved[slot] = true;
        setRemovedPicks(newRemoved);
        clearSaveStatus();
        dotcomAnalytics.rewardsPlusCustomPickSKUTrackSuccess('CHANGE_SKU', { items: [skuItem?.skuNo] });
    };

    const removeAddedPick = (slot) => {
        const skuItem = addedPicks[slot];
        const newAdded = { ...addedPicks };
        delete newAdded[slot];
        setAddedPicks(newAdded);
        clearSaveStatus();
        dotcomAnalytics.rewardsPlusCustomPickSKUTrackSuccess('REMOVE_SKU', { items: [skuItem?.itemId] });
    };

    const nextAvailableSlot = useMemo(() => SLOT_KEYS.find((slot) => !addedPicks[slot] && !(customPicks?.[slot]?.skuNo && !removedPicks[slot])), [addedPicks, customPicks, removedPicks]);

    const addPick = (skuItem) => {
        if (!nextAvailableSlot) {
            dotcomAnalytics.rewardsPlusCustomPickSKUTrackFailure('all slots full');
            setMaxSlotsError(true);
            return;
        }
        const newAdded = { ...addedPicks };
        newAdded[nextAvailableSlot] = skuItem;
        setAddedPicks(newAdded);
        clearSaveStatus();
        dotcomAnalytics.rewardsPlusCustomPickSKUTrackSuccess('ADD_SKU', { items: [skuItem.itemId] });
    };

    const resetPicks = () => {
        setAddedPicks({});
        setRemovedPicks({});
        dispatch(linkTrack(linkTrackModel('/', 'Reset Picks')));
    };

    const selectedSkus = useMemo(() => SLOT_KEYS.reduce((skus, slot) => {
        const skuNo = addedPicks[slot]?.itemId ?? (removedPicks[slot] ? null : customPicks?.[slot]?.skuNo);
        if (skuNo) {
            skus[skuNo] = true;
        }
        return skus;
    }, {}), [removedPicks, customPicks, addedPicks]);

    return (
        <CustomPickContext.Provider value={{ addPick, addedPicks, clearSaveStatus, customPicks, customPicksLoadError, nextAvailableSlot, isModifiable, isModified, loadingCustomPicks, memberError, reloadCustomPicks, removedPicks, removeAddedPick, removeSavedPick, resetPicks, savePickChanges, saveStatus, selectedSkus, submittingCustomPicks }}>
            {children}
            { maxSlotsError && (
                <Modal hasCloseButton
                    showModal
                    onClose={() => setMaxSlotsError(false)}>
                    <Modal.Header><h2>Maximum number of items selected</h2></Modal.Header>
                    <Modal.Body>
                        <p>You have selected the maximum number of items.</p>
                        <p>If you want to select a different item, you must remove an item first.</p>
                    </Modal.Body>
                </Modal>
            )}
        </CustomPickContext.Provider>
    );
};