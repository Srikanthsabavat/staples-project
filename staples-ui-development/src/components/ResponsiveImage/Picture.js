
import PropTypes from 'prop-types'
import React, { useEffect, useRef } from 'react'
import { Image } from '../Image/Image'

const requiredImages = (props, componentName) => {
  if (!props.images && !props.srcConfig) {
    return new Error(
      `One of srcConfig or images is required by '${componentName}' component.`
    )
  }
  if (props.image) {
    PropTypes.checkPropTypes(
      {
        images: PropTypes.array,
      },
      props,
      'images',
      'Picture'
    )
  }
  if (props.srcConfig) {
    PropTypes.checkPropTypes(
      {
        srcConfig: PropTypes.arrayOf(PropTypes.object),
      },
      props,
      'srcConfig',
      'Picture'
    )
  }
  return null
}

const Source = ({
  item = '',
  srcMedia = '',
  config = {},
}) => {
  if (item) {
    return (
      <source
        media={srcMedia}
        {...{
          srcSet: item,
          ...config.width && { width: config.width },
          ...config.height && { height: config.height },
        }}
        data-sui
      />
    )
  }
  return (
    <source
      media={config.media}
      {...{
        srcSet: config.srcset.join(', '),
        ...config.width && { width: config.width },
        ...config.height && { height: config.height },
      }}
      data-sui
    />
  )
}

const Picture = ({
  altText = '',
  defaultImageStyle = {
    aspectRatio: '',
    display: 'block',
    width: '100%',
    height: 'auto',
  },
  srcMedia = ['(max-width: 500px)', '(max-width: 800px)', ''],
  images = [],
  lazyload = true,
  srcConfig = [],
  imageClass = '',
  onImgLoad = null,
}) => {

  const imgRef = useRef(null)

  useEffect(() => {
    if (typeof window !== 'undefined' && window.picturefill && imgRef.current) {
      window.picturefill({
        reevaluate: true,
        elements: [imgRef.current],
      })
    }
  }, [images, srcConfig])

  return (
    <picture data-sui>
      {images.map((item, index) => (
        <Source
          key={`picA${index}`}
          srcMedia={srcMedia[index]}
          item={item}
        />
      ))}
      {srcConfig.map((config, index) => (
        <Source
          key={`picB${index}`}
          config={config}
        />
      ))}
      <Image
        onImgLoad={onImgLoad}
        ref={imgRef}
        lazyload={lazyload}
        src={images[images.length - 1]}
        imageClass={imageClass}
        style={defaultImageStyle}
        altText={altText}
        isInPictureTag
      />
    </picture>
  )
}

Source.propTypes = {
  item: PropTypes.string,
  srcMedia: PropTypes.string,
  config: PropTypes.object,
}

Picture.propTypes = {
  srcConfig: PropTypes.array,
  images: requiredImages,
  lazyload: PropTypes.bool,
  srcMedia: PropTypes.array,
  imageClass: PropTypes.string,
  altText: PropTypes.string,
  defaultImageStyle: PropTypes.shape({
    aspectRatio: PropTypes.string,
    display: PropTypes.string,
    width: PropTypes.string,
    height: PropTypes.string,
  }),
  onImgLoad: PropTypes.func,
}

export default Picture
