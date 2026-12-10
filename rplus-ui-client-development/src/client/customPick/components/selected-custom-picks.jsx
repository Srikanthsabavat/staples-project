import React, { useContext, useState } from 'react';
import PropTypes from 'prop-types';
import styles from './selected-custom-picks.scss';
import { Button } from 'staples-ui/dist/components/Button/Button';
import { SelectedPickOverlay } from './item-overlay';
import ConfirmCustomPicksModal from './confirm-custom-picks-modal';
import { linkTrack } from '../../common/analytics/redux/actions';
import { linkTrackModel } from '../../common/analytics/linkTrackModel';
import Link from '@ecuf/common/src/components/link';
import CustomPickContext, { SLOT_KEYS } from '../custom-pick-context';
import { useRouter } from '@ecuf/common/lib/router';
import { useDispatch } from 'react-redux';

const RECOMMENDED = 'RECOMMENDED';
const CUSTOM_PICK = 'CUSTOM_PICK';

// eslint-disable-next-line react/prop-types
const PickTile = ({ slot, skuNo, type, image, originalPrice, memberPrice, isEditable, onClick }) => {
    const { memberError, removeAddedPick, removeSavedPick } = useContext(CustomPickContext);

    return (
        <div key={slot}>
            {type === RECOMMENDED && (
                <p className={styles.type}>Suggested Pick</p>
            )}
            <div className={type === RECOMMENDED ? `${styles.skus_ib} ${styles.dashed_border}` : skuNo ? `${styles.skus_ib} ${styles.dotted_border}` : styles.empty_skus_ib}>
                {skuNo && (
                    <div
                        className={type === CUSTOM_PICK ? styles.sku_present : styles.without_badge}
                        onClick={onClick}
                        title={'Click to view more details'}
                    >
                        {type === CUSTOM_PICK && (
                            <div className={styles.saved_pick_badge}>
                                <span className={styles.slant_border} />
                                <span className={styles.saved_pick_text}>Saved Pick</span>
                            </div>
                        )}
                        <div className={styles.image_center}>
                            <img height="90" width="90" src={image} />
                        </div>
                        <div className={styles.price}>
                            <div className={styles.regular}>
                                <span className={styles.font_11}>Regular Price</span>
                                {originalPrice && <span className={styles.float_right}>{originalPrice}</span>}
                            </div>
                            <div className={styles.custom_pick}>
                                <span className={styles.font_11}>Custom pick Price</span>
                                {memberPrice && <span className={styles.float_right}>{memberPrice}</span>}
                            </div>
                        </div>
                    </div>
                )}
                {!skuNo && (
                    <p className={styles.empty_slot_msg}>Select an item below</p>
                )}
            </div>
            { skuNo && type && isEditable && !memberError && (
                <div className={styles.align_center}>
                    <Link className={styles.action}
                        onClick={() => removeSavedPick(slot)}>Change</Link>
                </div>
            )}
            { skuNo && !type && (
                <div className={styles.align_center}>
                    <Link className={styles.action}
                        onClick={() => removeAddedPick(slot)}>Remove</Link>
                </div>
            )}
        </div>
    );
};

const AddedPickTile = ({ slot, addedPick, onClick }) => {
    const { itemId:skuNo, image:skuImage, originalPrice, price:memberPrice } = addedPick;

    return <PickTile slot={slot} onClick={onClick} skuNo={skuNo} image={skuImage} originalPrice={originalPrice} memberPrice={memberPrice} />;
};
AddedPickTile.propTypes = {
    slot: PropTypes.string,
    addedPick: PropTypes.object,
    onClick: PropTypes.func
};

const SavedPickTile = ({ slot, onClick, savedPick }) => {
    const skuNo = savedPick.skuNo;
    const type = savedPick.type;
    const isEditable = savedPick.isEditable;
    const image = savedPick.productDetails?.productImage;
    const originalPriceVal = savedPick.productDetails?.basePrice;
    const originalPrice = originalPriceVal ? ` $${originalPriceVal}` : null;
    const memberPriceVal = savedPick.productDetails?.rMemberPrice;
    const memberPrice = memberPriceVal ? ` $${memberPriceVal}` : null;

    return <PickTile slot={slot} onClick={onClick} skuNo={skuNo} type={type} isEditable={isEditable} image={image} originalPrice={originalPrice} memberPrice={memberPrice} />;
};
SavedPickTile.propTypes = {
    slot: PropTypes.string,
    savedPick: PropTypes.object,
    onClick: PropTypes.func
};

const SelectedCustomPicks = () => {
    const [showConfirmationModal, setShowConfirmationModal] = useState(false);
    const [overlaySlot, setOverlaySlot] = useState(null);
    const { addedPicks, customPicks, isModifiable, isModified, removedPicks, resetPicks } = useContext(CustomPickContext);
    const router = useRouter();
    const dispatch = useDispatch();

    const analyticsLinkTrack = (href, analyticsLinkName) => {
        dispatch(linkTrack(linkTrackModel(href, analyticsLinkName)));
    };

    return (
        <>
            {
                showConfirmationModal && (
                    <ConfirmCustomPicksModal showModal onClose={() => setShowConfirmationModal(false)} />
                )
            }

            <section id={styles.skus_section}>
                <div className={styles.skus_grid_container}>
                    { SLOT_KEYS.map((slot) => {
                        if (addedPicks[slot]) {
                            // eslint-disable-next-line react/jsx-key
                            return <AddedPickTile addedPick={addedPicks[slot]} onClick={() => setOverlaySlot(slot)} slot={slot} />;
                        }
                        if (!removedPicks[slot] && customPicks[slot]?.skuNo) {
                            // eslint-disable-next-line react/jsx-key
                            return <SavedPickTile onClick={() => setOverlaySlot(slot)} slot={slot} savedPick={customPicks[slot]} />;
                        }
                        // eslint-disable-next-line react/jsx-key
                        return <PickTile slot={slot} />;
                    })}

                    {/* < !--SLOT SUBMIT RESET BUTTONS-- > */}
                    <div className={styles.skus_submit}>
                        <p>
                            Once submitted, you can change your custom picks every 90 days. Questions? Check out our <Link href="#faqs__faqs_sec" className={styles.action}>FAQs</Link>  below.
                        </p>
                        <div className={styles.submit_Btn}>
                            {isModifiable ? (
                                <Button disabled={!isModified} onClickHandler={() => { analyticsLinkTrack('/', 'Submit'); setShowConfirmationModal(true); }}>Submit</Button>
                            ) : (
                                <Button onClickHandler={() => { analyticsLinkTrack('/', 'View all benefits'); router.pushRoute('/gms/plusBenefits'); }}>View all benefits</Button>
                            )}
                        </div>
                        {isModified && (
                            <Link
                                role="presentation"
                                aria-label="Link Reset your unsaved selection"
                                className={styles.action_reset}
                                onClick={resetPicks}
                            >Reset</Link>
                        )}
                    </div>
                </div>
            </section>
            {overlaySlot && (
                <SelectedPickOverlay
                    onClose={() => setOverlaySlot(null)}
                    showOverlay
                    slot={overlaySlot}
                />
            )}
        </>
    );
};

export default SelectedCustomPicks;

SelectedCustomPicks.propTypes = {};
