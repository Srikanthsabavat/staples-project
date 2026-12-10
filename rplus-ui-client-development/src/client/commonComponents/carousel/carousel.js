import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Carousel } from 'staples-ui/dist/components/OffsetCarousel/Carousel';
import { Column, Row } from 'staples-ui/dist/components/Grid/Grid';
import { fetchCustompickSkus } from '../../plusBenefits/redux/actions';
import { dotcomAnalytics } from '../../common/analytics/dotcomAnalytics';
import UX2DotComProductTile from '@euf/ele-project-lpdcomponents/src/components/product-tile/dotcom-product-tile';
import { BopisOverlay } from '@euf/cc-ui-components/src/cart';
import Link from '@ecuf/common/src/components/link';
import styled from 'styled-components';
import { Spinner } from 'staples-ui/dist/components/Animations/Spinner';
import { typography } from 'staples-ui/dist/styles/fonts';
import { colors } from 'staples-ui/dist/styles/colors';
import { mixinBreakpoint } from 'staples-ui/dist/styles/spacing';

// eslint-disable-next-line react/prop-types
const EmptyTile = ({ key }) => (
    <EmptyTileColumn key={key}>
        <Link
            aria-label="Select another Custom Pick item!"
            href="/gms/custompick">
            You&apos;re missing out. Select another item!
        </Link>
    </EmptyTileColumn>
);

const CustomPickCarousel = () => {
    const [isLoading, setIsLoading] = React.useState(true);
    const dispatch = useDispatch();
    const fetchCustomPickSkusError = useSelector((state) => state.plusBenefitsState?.fetchCustomPickSkusError);
    const customPickSkus = useSelector((state) => state.plusBenefitsState?.customPickSkus);


    useEffect(() => {
        fetchCustompickSkus(dispatch).finally(() => setIsLoading(false));
    }, [dispatch]);

    const emptyCount = 5 - (customPickSkus?.length ?? 0);

    const invokeAnalytics = (item, dataModel) => {
        if (dataModel && dataModel.methodType && dataModel.methodType == 'pfmTrack') {
            dotcomAnalytics.productImageLinkPMF(dataModel.model.sku);
            return;
        }

        if (dataModel && dataModel.model && dataModel.model.type == 'ADD_TO_CART') {
            return analyticsATC(item, dataModel);
        }
    };

    const analyticsATC = async (item, dataModel) => {
        const ATCobj = {
            'skuNumber': item.itemId,
            'qty': dataModel.model.payload.items[0].qty,
            'membershipPrice': dataModel.model.payload.items[0].revenue
        };

        const ctaInitId = dotcomAnalytics.getCtaInitId(ATCobj);
        return await dotcomAnalytics.setCtaSuccessResponse(ctaInitId, ATCobj);
    };

    const renderProductTile = (item) => {
        item.badgeDetails = {
            pricingBadge: 'Custom Pick'
        };

        return (
            <UX2DotComProductTile
                key={item?.itemId}
                type="standardTile"
                pageType="plusBenefits"
                itemData={item}
                showCompareBtn={false}
                primary="CustomPicks"
                cardType="CustomPicks"
                displayType="carousel"
                analyticsCallback={(dataModel) => invokeAnalytics(item, dataModel)}
            />
        );
    };

    const loadTiles = () => {
        const emptyTiles = Array(emptyCount).fill(null).map((_, index) => <EmptyTile key={`empty-tile-${index}`} />);
        const customPickTiles = (customPickSkus ?? []).map((item) => renderProductTile(item));

        return [...emptyTiles, ...customPickTiles];
    };

    return (
        <Row id="carousel" noMargin>
            <Column span={12}>
                <Title>Custom Picks</Title>
                {isLoading ? (
                    <LoadingPanel>
                        <Spinner size={'lg'} />
                    </LoadingPanel>
                ) : fetchCustomPickSkusError ? (
                    <ErrorPanel>
                        There was a problem finding your custom picks. Please try again later.
                    </ErrorPanel>
                ) : (
                    <Carousel
                        size="sm"
                        color="light_gray_1"
                        arrowPosition="in"
                        numTilesByBreakpoint={{
                            xs: 1,
                            sm: 3,
                            md: 4,
                            lg: 5
                        }}
                        tileMargin={6}
                        gap={0}>
                        { loadTiles() }
                    </Carousel>
                )}
            </Column>
            <BopisOverlay />
        </Row >
    );
};

export default CustomPickCarousel;

const LoadingPanel = styled.div`
    display: flex;
    justify-content: center;
    align-items: center;
    width: 100%;
    height: 484px;
`;

const ErrorPanel = styled.div`
    display: flex;
    justify-content: center;
    align-items: center;
    width: 100%;
    height: 484px;
    color: red;
    font-size: 24px;
    font-family: ${typography.type.motiva_bold};
    text-align: center;
    padding: 20px;
    border-radius: 10px;
    background-color: ${colors.white};
`;

const Title = styled.h2`
    text-align: center;
    font-size: 24px;
    margin-bottom: 20px;
`;

const EmptyTileColumn = styled.div`
    font-size: 18px;
    line-height: 24px;
    font-family: ${typography.type.motiva_bold};
    background: ${colors.white};
    min-height: 370px;
    height: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    text-align: center;
    margin: 0 7px;
    padding: 0 12px;
    border-radius: 10px;

    ${mixinBreakpoint('sm', `
        min-height: unset;
    `)}
`;
