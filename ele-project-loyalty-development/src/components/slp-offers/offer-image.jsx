import React, { useCallback, useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import { Image } from 'staples-ui';
import OfferImageFallback from './offer-image-fallback';
import { colors } from 'staples-ui/dist/styles/colors';

const OfferImage = ({
    image,
    altText,
    fullSize,
    size,
    iconColor
}) => {
    const imageSrc =
        typeof image === 'string' && image.trim()
            ? image.trim()
            : null;

    const [imageState, setImageState] = useState({
        src: null,
        status: 'loading'
    });

    const [imageNode, setImageNode] = useState(null);

    const currentStatus =
        imageState.src === imageSrc
            ? imageState.status
            : 'loading';

    const markFailed = useCallback(() => {
        if (!imageSrc) return;

        setImageState({
            src: imageSrc,
            status: 'error'
        });
    }, [imageSrc]);

    const handleImageRef = useCallback((node) => {
        setImageNode(node);
    }, []);

    useEffect(() => {
        if (!imageSrc || !imageNode || imageNode.tagName !== 'IMG') {
            return undefined;
        }

        imageNode.addEventListener('error', markFailed);

        if (imageNode.complete && imageNode.naturalWidth === 0) {
            markFailed();
        }

        // Images blocked by CSP don't fire 'error'; they just end up
        // complete with naturalWidth 0 after mount. decode() rejects for them.
        let active = true;
        if (typeof imageNode.decode === 'function') {
            imageNode.decode().catch(() => {
                if (active) markFailed();
            });
        }

        return () => {
            active = false;
            imageNode.removeEventListener('error', markFailed);
        };
    }, [imageSrc, imageNode, markFailed]);

    const handleImageLoad = useCallback((event, loaded) => {
        if (loaded === false || event?.type === 'error') {
            markFailed();
            return;
        }

        if (loaded === true || event?.type === 'load') {
            setImageState({
                src: imageSrc,
                status: 'loaded'
            });
        }
    }, [imageSrc, markFailed]);

    if (!imageSrc || currentStatus === 'error') {
        return (
            <OfferImageFallback
                fullSize={fullSize}
                size={size}
                iconColor={iconColor}
            />
        );
    }

    return (
        <Image
            key={imageSrc}
            ref={handleImageRef}
            images={[imageSrc]}
            altText={altText || ''}
            lazyload={false}
            onImgLoad={handleImageLoad}
        />
    );
};

OfferImage.propTypes = {
    image: PropTypes.string,
    altText: PropTypes.string,
    fullSize: PropTypes.bool,
    size: PropTypes.string,
    iconColor: PropTypes.string
};

OfferImage.defaultProps = {
    image: null,
    altText: '',
    fullSize: false,
    size: '128px',
    iconColor: colors.staples_red
};

export default OfferImage;
