import PropTypes from 'prop-types'
import React from 'react'
import renderer from 'react-test-renderer'
import { omitNativeElementProps } from './reactChildren'

const CustomMedia = ({ mediaType, children }) => (
  <div data-custom-media-type={mediaType}>{children}</div>
)

CustomMedia.propTypes = {
  mediaType: PropTypes.string,
  children: PropTypes.node,
}

describe('reactChildren utilities', () => {
  it('omits blocked props from native elements', () => {
    const component = renderer.create(
      <>
        {omitNativeElementProps(
          <img
            src="image.jpg"
            alt=""
            mediaType="video"
          />,
          ['mediaType']
        )}
      </>
    )

    expect(component.toJSON()).toMatchObject({
      type: 'img',
      props: {
        src: 'image.jpg',
        alt: '',
      },
    })
    expect(component.toJSON().props.mediaType).toBeUndefined()
  })

  it('keeps blocked props on custom components while filtering native descendants', () => {
    const component = renderer.create(
      <>
        {omitNativeElementProps(
          <CustomMedia mediaType="video">
            <canvas
              mediaType="video"
              data-testid="canvas"
            />
          </CustomMedia>,
          ['mediaType']
        )}
      </>
    )

    const json = component.toJSON()

    expect(json.props['data-custom-media-type']).toBe('video')
    expect(json.children[0].type).toBe('canvas')
    expect(json.children[0].props.mediaType).toBeUndefined()
    expect(json.children[0].props['data-testid']).toBe('canvas')
  })

  it('returns children unchanged when no blocked props are supplied', () => {
    const child = <img
      src="image.jpg"
      alt=""
      mediaType="video"
    />

    expect(omitNativeElementProps(child)).toBe(child)
  })
})
