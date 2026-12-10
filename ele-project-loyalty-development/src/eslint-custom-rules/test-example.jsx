/* eslint-disable custom/no-static-image-imports */
import React from 'react';
import Image from 'next/image';
import ImportedImage from '../common-components/imported-image';
// These imports will be tracked by the ESLint rule
import logo from '../../assets/images/logo.png';
import banner from '../../assets/images/banner.jpg';
import icon from '../../assets/images/icon.svg';

const TestComponent = () => {
    // ❌ This will be flagged - object property contains imported image
    const tileData = [
        {
            title: 'Example',
            icon: icon, // Imported image assigned to property
        }
    ];

    return (
        <div>
            {/* ❌ This will trigger an error - statically imported image used directly */}
            <img src={logo} alt="Logo" />

            {/* ❌ This will also trigger an error */}
            <Image src={banner} alt="Banner" />

            {/* ❌ This will trigger an error - indirect usage through object property */}
            {tileData.map((tile, index) => (
                <Image key={index} src={tile.icon} alt={tile.title} />
            ))}

            {/* ✅ This is the correct way - using ImportedImage component */}
            <ImportedImage loadedImage={logo} alt="Logo" />

            {/* ✅ Correct indirect usage with ImportedImage */}
            {tileData.map((tile, index) => (
                <ImportedImage key={index} loadedImage={tile.icon} alt={tile.title} />
            ))}

            {/* ✅ String URLs are allowed */}
            <img src="/images/logo.png" alt="Logo" />
            <Image src="https://example.com/image.png" alt="Remote Image" />
        </div>
    );
};

export default TestComponent;
