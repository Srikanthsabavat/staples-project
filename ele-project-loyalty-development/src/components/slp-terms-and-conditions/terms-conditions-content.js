import React, { useEffect, useState } from 'react';
import { LoadingPanel } from '../common/drawer-comps';
import PropTypes from 'prop-types';
import { parseArticle } from '../common/cms-parsers';

const TermsConditionsContent = ({ contentGetter }) => {
    const [content, setContent] = useState();

    const loadContent = () => {
        const data = contentGetter?.();
        setContent(parseArticle(data));
    };

    useEffect(() => {
        loadContent();
    }, [contentGetter]);

    return (
        <>
            {content ?? <LoadingPanel />}
        </>
    );
};

export default TermsConditionsContent;

TermsConditionsContent.propTypes = {
    contentGetter: PropTypes.func
};
