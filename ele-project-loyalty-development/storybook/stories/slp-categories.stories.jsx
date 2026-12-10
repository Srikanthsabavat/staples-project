import React, { useState, useCallback } from 'react';
import './storybook-custom.css';
import { FavoritesContext } from '@euf/ele-loyalty/lib/components/slp-favorites/favorites-panel';
import FavoritesDrawer from '@euf/ele-loyalty/lib/components/slp-favorites/favorites-drawer';
import { Button } from 'staples-ui';

export default {
    title: 'SLP/Favourite Categories',
    component: FavoritesDrawer,
    parameters: {
        layout: 'fullscreen',
        viewMode: 'docs',
    },
    args: {
        columnCount: 3,
    },
    argTypes: {
        columnCount: {
            options: [1, 2, 3, 4],
            control: {
                type: 'select',
            },
        },
        showViewAll: false
    }
};


const CategoriesListTemplate = (args) => {
    const [selectionChanged, setSelectionChanged] = useState(false);
    const [showDetails, setShowDetails] = useState(false);
    const open = useCallback(() => setShowDetails(true), []);
    const close = useCallback(() => setShowDetails(false), []);
    
    return (
        <>
            <FavoritesContext.Provider value={{ setSelectionChanged, showDetails, setShowDetails }}>
                {/* <FavoritesPanel apiProxy="rewards" rewardsNumber="2742118181" /> */}
                <Button onClickHandler={open}>Favourite Category</Button>
                {showDetails && <FavoritesDrawer showDrawer={showDetails} onClose={() => setShowDetails(false)} onSuccess={()=>{}} />}

            </FavoritesContext.Provider>

        </>
    );
};


export const CategoriesList = CategoriesListTemplate.bind({});

CategoriesList.args = {};
CategoriesList.parameters = {};


