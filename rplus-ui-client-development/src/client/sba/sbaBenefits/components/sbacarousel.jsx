import React from 'react';
import PropTypes from 'prop-types';
import { useSelector } from 'react-redux';
import { Carousel } from 'staples-ui/dist/components/OffsetCarousel/Carousel';
import { CarouselTitle } from 'staples-ui/dist/components/OffsetCarousel/CarouselTitle';
import CustomProductTile from '../../common/customProductTile/customProductTile';
import { ATCOverlay, BopisOverlay } from '@euf/cc-ui-components/src/cart';

const SbaCarousel = ({ itemInfo=[], title='', userVariables, siteVariables }) => {
    const atcState = useSelector((state) => state.atcState);
    const cartState = useSelector((state) => state.headerState?.cartState);

    return (
        <>
            {itemInfo.length > 0 &&
                <Carousel
                    id="sbacarousel"
                    color="light_gray_1"
                    size="lg"
                    arrowPosition={'in'}
                    hoverArrow={true}
                    numTilesByBreakpoint={{
                        xs: 1,
                        sm: 2,
                        md: 3,
                        lg: 5
                    }}
                    title={<CarouselTitle align="center" text="Premium member favorites" />}
                    tileMargin={6}
                    gap={0}>
                    {itemInfo.map((item, index) => (
                        <CustomProductTile
                            key={index}
                            itIndex={index}
                            type="standardTile"
                            itemData={item}
                            carouselTitle={title}
                            userVariables={userVariables}
                            siteVariables={siteVariables}
                        />
                    ))}
                </Carousel>}
            <ATCOverlay cartState={cartState} atcState={atcState} />
            <BopisOverlay />
        </>
    );
};

SbaCarousel.propTypes = {
    itemInfo: PropTypes.array,
    title: PropTypes.string,
    userVariables: PropTypes.object,
    siteVariables: PropTypes.object
};

export default SbaCarousel;
