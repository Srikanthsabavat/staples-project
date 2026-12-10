import React from 'react';
import Head from '@ecuf/common/src/components/head';
import PropTypes from 'prop-types';

const pageNames = {
    'qsr': 'Membership Statement',
    'plus': 'Staples Plus',
    'plusBenefits': 'Staples Plus',
    'sbaBenefits': 'Membership Benefits',
    'customPick': 'Custom Pick',
    'error': 'Error'
};

const RplusHead = ({ pageName, children }) => (
    <Head>
        <title>{pageNames[pageName] || ''}</title>
        {children}
    </Head>
);

RplusHead.propTypes = {
    pageName: PropTypes.string,
    children: PropTypes.node
};

export default RplusHead;
