import React, { forwardRef, useContext, useEffect, useImperativeHandle, useRef, useState } from 'react';
import { Modal } from 'staples-ui/dist/components/Modal/Modal';
import { Button } from 'staples-ui/dist/components/Button/Button';
import { Column, Row } from 'staples-ui/dist/components/Grid/Grid';
import { NotificationBubble } from 'staples-ui/dist/components/NotificationBubble/NotificationBubble';
import { Quantity } from 'staples-ui/dist/components/Quantity/Quantity';
import { colors } from 'staples-ui/dist/styles/colors';
import { ATCButton } from '@euf/cc-ui-components/src/cart';
import styles from './item-overlay.scss';
import PropTypes from 'prop-types';
import { dotcomAnalytics } from '../../common/analytics/dotcomAnalytics';
import Link from '@ecuf/common/src/components/link';
import CustomPickContext from '../custom-pick-context';

const skuItemFromAdded = (addedPick) => {
    const { itemId:skuNo, image:skuImage, title, url:skuUrl, model, originalPrice, price:memberPrice, units } = addedPick;
    const bullets = addedPick.description?.bullets;

    return { skuImage, bullets, title, skuUrl, skuNo, model, originalPrice, units, memberPrice };
};

const skuItemFromSaved = (savedPick) => {
    const { isEditable, skuNo } = savedPick;
    const { bullets, mfrNumber:model, productImage: skuImage, productTitle: title, productLink: skuUrl, basePrice, rMemberPrice, units } = savedPick.productDetails;
    const [originalPrice, memberPrice] = [basePrice, rMemberPrice].map((price) => `$${price}`);

    return { skuImage, bullets, isEditable, title, skuUrl, skuNo, model, originalPrice, units, memberPrice };
};

const ItemOverlay = forwardRef(({ showOverlay, skuImage, bullets, title, skuUrl, skuNo, model, originalPrice, units, memberPrice, onClose, children }, ref) => {
    const onLinkClick = () => {
        dotcomAnalytics.customPickProductImageLinkPMF(skuNo);
    };

    // Temporary since modal has no ref close handle:
    const [shouldClose, setShouldClose] = useState(false);
    useEffect(() => setShouldClose(false), [showOverlay]);
    useImperativeHandle(ref, () => ({ close: () => setShouldClose(true) }));

    return (
        <Modal
            hasCloseButton
            onClose={() => onClose?.()}
            showModal={showOverlay && !shouldClose}
            customCSS={'width: 744px; max-width: 90%;'}
        >
            <Modal.Header />
            <Modal.Body>
                <div className={styles.overlayLayout}>
                    <Row>
                        <Column spanLG={6} spanMD={6} spamSM={12} customCSS={'img {width: 100%; height: auto;}'} >
                            <img src={skuImage} alt={title} />

                            <Link onClick={onLinkClick} href={skuUrl}>{title}</Link>

                            <Row>
                                <Column span={6}>
                                    <label className={styles._itemnumber}>Staples Item #</label>
                                </Column>
                                <Column span={6}>
                                    <label className={styles._itemnumber}>{skuNo}</label>
                                </Column>
                            </Row>

                            <Row>
                                <Column span={6}>
                                    <label className={styles._itemnumber}>MFR Item #</label>
                                </Column>
                                <Column span={6}>
                                    <label className={styles._itemnumber}>{model}</label>
                                </Column>
                            </Row>

                            <Row>
                                <Column span={6}>
                                    <label className={styles._originalPrice}>Regular Price</label>
                                </Column>
                                <Column span={6}>
                                    <label className={styles._originalPrice}>
                                        {originalPrice}
                                        <span className={styles.sku_item_units}>{' '}{units}</span>
                                    </label>
                                </Column>
                            </Row>

                            <Row>
                                <Column span={6}>
                                    <label className={styles._customPickPrice}>Custom pick price</label>
                                </Column>
                                <Column span={6}>
                                    <label className={styles._customPickPrice}>
                                        {memberPrice}
                                        <span className={styles.sku_item_units}>{' '}{units}</span>
                                    </label>
                                </Column>
                            </Row>
                        </Column>

                        <Column spanLG={6} spanMD={6} spamSM={12} customCSS={`background-color: ${colors.light_gray_1}; display: flex; flex-direction: column; justify-content: space-between;`}>
                            {
                                bullets
                                && <ul className={styles._bullets}>
                                    {
                                        bullets.map(function (bullet, index) {
                                            return <li className={styles._bullet} key={index} dangerouslySetInnerHTML={{ __html: bullet }} />;
                                        })
                                    }
                                </ul>
                            }
                            { children }
                        </Column>
                    </Row>
                </div>
            </Modal.Body>
        </Modal>
    );
});

ItemOverlay.propTypes = {
    skuImage: PropTypes.string,
    bullets: PropTypes.arrayOf(PropTypes.string),
    title: PropTypes.string,
    skuUrl: PropTypes.string,
    skuNo: PropTypes.string,
    model: PropTypes.string,
    originalPrice: PropTypes.string,
    units: PropTypes.string,
    memberPrice: PropTypes.string,
    onClose: PropTypes.func,
    showOverlay: PropTypes.bool,
    children: PropTypes.node
};

export const SelectedPickOverlay = ({ showOverlay, onClose, slot }) => {
    const { addedPicks, customPicks, removeAddedPick, removeSavedPick } = useContext(CustomPickContext);
    const modalRef = useRef();
    const [qty, setQty] = useState(1);
    const [addedToCart, setAddedToCart] = useState(false);
    const [addFailed, setAddFailed] = useState(false);

    if (addedPicks[slot]) {
        return (
            <ItemOverlay ref={modalRef} {...skuItemFromAdded(addedPicks[slot])} showOverlay={showOverlay} onClose={onClose}>
                <div className={styles.savedControls}>
                    <Link className={styles._changeLink} onClick={() => { modalRef.current?.close?.(); removeAddedPick(slot); }}>Remove</Link>
                </div>
            </ItemOverlay>
        );
    }

    if (!customPicks[slot]?.skuNo) {
        return null;
    }

    const skuItem = skuItemFromSaved(customPicks[slot]);

    const loadAddedNotification = () => (
        addedToCart ? (
            <NotificationBubble variant="success" maxWidth>Added to Cart</NotificationBubble>
        ) : addFailed ? (
            <NotificationBubble variant="failure" maxWidth>There was a problem adding to cart. Please try again later.</NotificationBubble>
        ) : null
    );

    const loadInnerATCButton = () => (
        <Button disabled={qty === 0} onClickHandler={() => setAddedToCart(true)}>
            Add to Cart
        </Button>
    );

    const items = [
        {
            itemId: skuItem.skuNo,
            'qty': qty,
            'shippingInfo': { 'deliveryType': 'STA' },
            'custompick': true
        }
    ];

    return (
        <ItemOverlay ref={modalRef} showOverlay={showOverlay} {...skuItem} onClose={() => { setQty(1); onClose?.(); }}>
            {loadAddedNotification()}

            <div className={styles.savedControls}>
                <div className={styles._atcbutton}>
                    <span>
                        <Quantity
                            onQuantitySelect={setQty}
                            dropdownHeight={'250px'}
                            customCSS={`
                                label {
                                    background: linear-gradient( transparent 80%, ${colors.light_gray_1} 80%,${colors.light_gray_1} 100% );
                                }
                                [role="combobox"] { background-color: ${colors.white}; }
                            `}
                        />
                    </span>
                    <ATCButton
                        onClickHandler={() => { setAddFailed(false); setAddedToCart(false); }}
                        args={{
                            items: items,
                            redirect: false,
                            overlay: false,
                            successCallBack: () => setAddedToCart(true),
                            failureCallBack: () => setAddFailed(true)
                        }}
                    >
                        {loadInnerATCButton()}
                    </ATCButton>
                </div>
                {skuItem.isEditable && (
                    <Link className={styles._changeLink} onClick={() => { modalRef.current?.close?.(); removeSavedPick(slot); }}>Change</Link>
                )}
            </div>
        </ItemOverlay>
    );
};

SelectedPickOverlay.propTypes = {
    showOverlay: PropTypes.bool,
    slot: PropTypes.string,
    atcState: PropTypes.object,
    onClose: PropTypes.func,
    removePick: PropTypes.func,
    changePick: PropTypes.func,
};

export const AddCustomPickOverlay = ({ showOverlay, pickListItem, onClose }) => {
    const { addPick, nextAvailableSlot, selectedSkus } = useContext(CustomPickContext);
    const [isAddedSuccess, setAddedSuccess] = useState(false);
    const [pickInSelected, setPickInSelected] = useState();
    const [initiallySelected] = useState(selectedSkus[pickListItem.itemId]);
    const skuItem = skuItemFromAdded(pickListItem);

    useEffect(() => {
        setAddedSuccess(!initiallySelected && selectedSkus[skuItem?.skuNo]);
        setPickInSelected(selectedSkus[skuItem?.skuNo]);
    }, [selectedSkus]);


    return (
        <ItemOverlay showOverlay={showOverlay} {...skuItem} onClose={onClose}>
            {isAddedSuccess && (
                <NotificationBubble variant="success" maxWidth>Added to Picks</NotificationBubble>
            )}

            {!nextAvailableSlot && !pickInSelected && (
                <NotificationBubble variant="warning" maxWidth>You have selected the maximum number of items.
                    If you want to select this item, you must remove a different item first.
                </NotificationBubble>
            )}

            {
                <div className={styles._atpbutton}>
                    <Button
                        disabled={!nextAvailableSlot || pickInSelected}
                        customCSS={`&[disabled] { background-color: ${colors.white}; }`}
                        onClickHandler={() => addPick?.(pickListItem)}>
                        {pickInSelected ? 'Added to Custom Picks' : 'Add to Picks'}
                    </Button>
                </div>
            }
        </ItemOverlay>
    );
};

AddCustomPickOverlay.propTypes = {
    addPick: PropTypes.func,
    addedPicks: PropTypes.object,
    showOverlay: PropTypes.bool,
    pickListItem: PropTypes.object,
    onClose: PropTypes.func,
    selectedCustomPicks: PropTypes.object,
};
