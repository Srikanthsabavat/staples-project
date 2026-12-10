import React from 'react';
import Image from 'next/image';
import PropTypes from 'prop-types';

const ImportedImage = ({ loadedImage, alt, ...props }) => {
    if (!loadedImage) {
        return null;
    }

    if (typeof loadedImage === 'string') {
        return <img src={loadedImage} alt={alt} {...props} />;
    }

    if (typeof loadedImage === 'function') {
        // Inline SVGs ignore `alt`, so screen readers get no name (WCAG 1.1.1).
        // Map it to the SVG equivalents; explicit props from the caller still win.
        const ImageComponent = loadedImage;
        let a11yProps = {};
        if (alt) {
            a11yProps = { role: 'img', 'aria-label': alt };
        } else if (alt === '') {
            a11yProps = { 'aria-hidden': 'true', focusable: 'false' };
        }
        return <ImageComponent width={'auto'} height={'auto'} {...a11yProps} {...props} />;
    }

    if (typeof loadedImage === 'object' && loadedImage.src) {
        return <Image {...loadedImage} alt={alt} {...props} />;
    }

    return null;
};

ImportedImage.propTypes = {
    loadedImage: PropTypes.oneOfType([
        PropTypes.string,
        PropTypes.func,
        PropTypes.object
    ]).isRequired,
    alt: PropTypes.string
};

export default ImportedImage;