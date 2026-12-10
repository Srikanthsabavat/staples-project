import React from 'react';
import { PanelLayout, HeaderInfo, Title } from './slp-featured-offers.styles';
import SLPOffersList from './slp-offers-list';

// eslint-disable-next-line react/prop-types
const SLPFeaturedOffers = ({ apiProxy = 'rewards', simulate_xs }) => (<>
    <PanelLayout>
        <HeaderInfo>
            <Title>
                Activate Easy Rewards offers
            </Title>
            <div>Earn even more points by activating the latest offers and ones picked just for you.**</div>
        </HeaderInfo>

        <SLPOffersList offerType={'MASS/TARGETED/RECYCLING'}
            columnCount={3}
            showViewAll={false}
            apiProxy={apiProxy}
            isCarousel={true}
            isFeaturedOffers={true}
            simulate_xs={simulate_xs}
        />
    </PanelLayout>
</>);

export default SLPFeaturedOffers;
