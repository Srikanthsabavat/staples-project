import React, { useContext, useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import styles from './search.scss';
import { Column, Container, Row } from 'staples-ui/dist/components/Grid/Grid';
import UX2DotComProductTile from '@euf/ele-project-lpdcomponents/src/components/product-tile/dotcom-product-tile';
import { AddCustomPickOverlay } from './item-overlay';
import SearchTitle from './searchTitle';
import isEmpty from 'lodash/isEmpty';
import CustomPickContext from '../custom-pick-context';

const CustomPickOptionsGrid = ({ customPickList, superCategory }) => {
    const [overlayItem, setOverlayItem] = useState();
    const { addPick, memberError, selectedSkus } = useContext(CustomPickContext);

    useEffect(() => {
        (customPickList ?? []).forEach((pickItem) => {
            pickItem.actionLabel = '';
            pickItem.originalPriceLabel = 'Reg';

            if (selectedSkus[pickItem.itemId]) {
                pickItem.notificationText = 'Added to Custom Picks';
                pickItem.ctaText = null;
                pickItem.customPickAdded = true;
            } else {
                pickItem.notificationText = null;
                pickItem.ctaText = 'Add to Picks';
                pickItem.customPickAdded = false;
            }
        });
    }, [customPickList, selectedSkus]);

    const getButtonAction = (skuItem) => (() => !memberError && !selectedSkus[skuItem.itemId] && addPick(skuItem));

    // Induce re-render when selected status changes:
    const getKey = (skuItem) => `${skuItem.itemId}${selectedSkus[skuItem.itemId] ? '_added' : ''}`;

    return (
        <Container>
            <div className={styles.pick_options_header}>
                {!isEmpty(customPickList) && <SearchTitle superCategory={superCategory} />}
            </div>
            <Row>
                { customPickList?.map?.((skuItem) => (
                    <Column spanXS={12} spanSM={6} spanMD={3} spanLG={2} key={getKey(skuItem)}>
                        <UX2DotComProductTile
                            type="standardSlimTile"
                            itemData={skuItem}
                            showQuantityButton={false}
                            analyticsLocation={'custompick'}
                            showFavorite={true}
                            hasRemoveButton={false}
                            buttonType="secondary"
                            additionalInfo={{
                                hasBorderBackground: true,
                                isCustomPickTile: true,
                                hideCTA: !!memberError
                            }}
                            callbackHandler={() => setOverlayItem(skuItem)}
                            controlSKUNavigation={'invokeCallback'}
                            onButtonClick={getButtonAction(skuItem)}
                        />
                    </Column>
                ))}
            </Row>

            {overlayItem && (
                <AddCustomPickOverlay
                    showOverlay
                    onClose={() => setOverlayItem(null)}
                    pickListItem={overlayItem}
                />
            )}
        </Container>
    );
};

export default CustomPickOptionsGrid;

CustomPickOptionsGrid.propTypes = {
    customPickList: PropTypes.array,
    superCategory: PropTypes.string,
};
