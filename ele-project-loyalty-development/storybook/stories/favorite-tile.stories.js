import React, { useCallback, useState } from 'react';
import { rest } from 'msw';
import FavoriteTile from '@euf/ele-loyalty/lib/components/slp-favorites/favorite-tile';

export default {
    title: 'SLP/Favorite Tile',
    component: FavoriteTile,
    parameters: {
        layout: 'fullscreen',
    }
};


const Template = (args) => {

    return (
        <React.Fragment>
            <FavoriteTile isAvailable={false} displayName={'Ink & Toner'} offerText={'15 points per $1'} imageUrl={'https://www.staples-3p.com/s7/is/image/Staples/s1043000_sc7?wid=132&hei=132'} />
            <FavoriteTile isAvailable={true} isSubscribed={false} displayName={'Ink & Toner'} offerText={'15 points per $1'} imageUrl={'https://www.staples-3p.com/s7/is/image/Staples/s1043000_sc7?wid=132&hei=132'} />
            <FavoriteTile isAvailable={true} isSubscribed={true} displayName={'Ink & Toner'} offerText={'15 points per $1'} imageUrl={'https://www.staples-3p.com/s7/is/image/Staples/s1043000_sc7?wid=132&hei=132'} />
        </React.Fragment>
    );
};


export const Favorite = Template.bind({});
Favorite.args = {
    apiProxy: 'rewards',
};
Favorite.parameters = { msw: { } };
