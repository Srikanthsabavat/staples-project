import React from 'react';
import { Row, Column } from 'staples-ui';
import './storybook-custom.css';
import MissingPoints from '@euf/ele-loyalty/lib/components/slp-missing-points/missing-points';

export default {
    title: 'SLP/Missing Points',
    component: MissingPoints,
    parameters: {
        layout: 'fullscreen',
        viewMode: 'docs',
    },
    args: {
       
    },
    argTypes: {
        
    }
};


const MissingPointStories = (args) => {

    return (
        <>
            <Row>
                <Column>

                    <MissingPoints apiProxy={'rewards'}>Submit a request</MissingPoints>
                </Column>
            </Row>
        </>
    );
};


export const MissingPointStoriesP = MissingPointStories.bind({});

MissingPointStoriesP.args = {};
MissingPointStoriesP.parameters = {};


