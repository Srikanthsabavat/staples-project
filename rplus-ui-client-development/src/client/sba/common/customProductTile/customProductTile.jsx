import React, { useCallback } from 'react';
import UX2SBAProductTile from '@euf/ele-project-lpdcomponents/src/components/product-tile/sba-product-tile';
import analytics from '../../../common/analytics/analytics';
import { useServiceContext } from '../../../common/helpers';
import get from 'lodash/get';
import PropTypes from 'prop-types';

const CustomProductTile = (props) => {
    const { itIndex, type, itemData, siteVariables, userVariables, carouselTitle } = props;

    const analyticsATC = useCallback(async (item, carouselTitle, dataModel) => {
        const ATCobj = {
            'skuNumber': item.itemId,
            'qty': dataModel.model.payload.items[0].qty,
            'membershipPrice': dataModel.model.payload.items[0].revenue,
            'carouselTitle': carouselTitle
        };

        const ctaInitId = analytics.getCtaInitId(ATCobj);
        await analytics.setCtaSuccessResponse(ctaInitId, ATCobj);
    }, []);

    // Define analyticsCallback as a callback to handle analytics logic
    const analyticsCallback = useCallback((item, carouselTitle, dataModel) => {
        if (dataModel && dataModel.methodType === 'pfmTrack') {
            analytics.productImageLinkPMF(dataModel.model.sku, carouselTitle);
            return;
        }

        if (dataModel && dataModel.model && dataModel.model.type === 'ADD_TO_CART') {
            return analyticsATC(item, carouselTitle, dataModel);
        }
    }, [analyticsATC]);

    const serviceContext = useServiceContext();

    const additionalInfo = {
        storeNumber: get(userVariables, 'userContext.user.userInfo.locationId[0]', '0028'),
        zipCode: get(userVariables, 'userContext.user.userInfo.zipCode', '01702'),
        state: get(userVariables, 'userContext.user.userInfo.state', 'MA'),
        taxExempt: get(userVariables, 'userContext.user.userInfo.taxExemptCode', '')
    };

    return (
        <UX2SBAProductTile
            key={itIndex}
            type={type}
            item={itemData}
            analyticsCB={(dataModel) => analyticsCallback(itemData, carouselTitle, dataModel)}
            siteVariables={siteVariables}
            userVariables={userVariables}
            displayType="carousel"
            carouselTitle={carouselTitle}
            primary="Order Management"
            cardType="Order Management"
            serviceContext={serviceContext}
            additionalInfo={additionalInfo}
        />
    );
};

CustomProductTile.propTypes = {
    itIndex: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
    type: PropTypes.string,
    itemData: PropTypes.object,
    siteVariables: PropTypes.object,
    userVariables: PropTypes.object,
    carouselTitle: PropTypes.string
};

export default CustomProductTile;
