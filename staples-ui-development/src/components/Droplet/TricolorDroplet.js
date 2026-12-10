import PropTypes from 'prop-types'
import React from 'react'
import { TricolorContainer, Svg } from './Droplet.styles'

/** Component **/

export function TricolorDroplet({
  ariaLabel = '',
  size = 32,
  badge = false,
  id = '',
  customCSS = null,
}) {
  const accessibleName = typeof ariaLabel === 'string' ? ariaLabel.trim() : ''
  const accessibilityProps = accessibleName
    ? { role: 'img', 'aria-label': accessibleName }
    : { 'aria-hidden': true }

  return (
    <TricolorContainer
      data-sui
      id={id}
      customCSS={customCSS}
    >
      {badge ? (
        <Svg
          {...accessibilityProps}
          xmlns="http://www.w3.org/2000/svg"
          xmlnsXlink="http://www.w3.org/1999/xlink"
          width={size}
          height={size}
          viewBox="0 0 40 40"
          version="1.1"
        >
          <defs>
            <path
              d="M23.120863,6.36376885 C27.5623278,11.2875117 32.5019612,18.1051729 32.5019612,23.2156866 C32.5019612,32.1908553 25.2261494,39.4666672 16.2509806,39.4666672 C12.2887662,39.4666672 8.6577404,38.0486805 5.83768541,35.6924895 C3.75669225,27.0598185 8.69584956,21.9572928 14.1601201,16.7057137 L14.6980994,16.1894698 L14.6980994,16.1894698 L15.2380876,15.6714942 C18.1209526,12.9029643 21.0312407,10.0275386 23.0363511,6.51704098 Z"
              id="path-1"
            />
          </defs>
          <g
            id="Utility-(sparq)-/-Droplet-/-tricolor-/-source"
            stroke="none"
            strokeWidth="1"
            fill="none"
            fillRule="evenodd"
          >
            <g
              id="Fill-5"
              transform="translate(3.583252, 0.533333)"
            >
              <path
                d="M16.2509806,39.4666672 C25.2261494,39.4666672 32.5019612,32.1908553 32.5019612,23.2156866 C32.5019612,14.2405178 17.2666669,0 16.2509806,0 C14.8000002,0 0,14.2405178 0,23.2156866 C0,32.1908553 7.27581185,39.4666672 16.2509806,39.4666672 Z"
                id="Oval-Copy-3"
                fill="#42CAFF"
              />
              <mask
                id="mask-2"
                fill="white"
              >
                <use xlinkHref="#path-1" />
              </mask>
              <use
                id="CombinedShape"
                fill="#FFBE43"
                xlinkHref="#path-1"
              />
              <path
                d="M30.1378098,15.859948 C31.5639071,18.437381 32.5019612,20.9886305 32.5019612,23.2156866 C32.5019612,32.1908553 25.2261494,39.4666672 16.2509806,39.4666672 C15.4955243,39.4666672 14.7521077,39.4151188 14.0240564,39.3153476 C14.2739175,33.1225433 17.9695344,29.3027603 21.881464,25.6537989 L22.8028548,24.7986973 C22.9053293,24.7038004 23.0077789,24.6089024 23.1101464,24.5139642 L23.7229048,23.9435402 C26.2681269,21.5621562 28.6902041,19.1067502 30.092256,15.9658301 Z"
                id="Combined-Shape"
                fill="#E21380"
              />
              <circle
                id="Oval"
                fill="#FFFFFF"
                cx="16.2509806"
                cy="21.4666672"
                r="10"
              />
            </g>
          </g>
        </Svg>) :
        (<Svg
          {...accessibilityProps}
          xmlns="http://www.w3.org/2000/svg"
          xmlnsXlink="http://www.w3.org/1999/xlink"
          viewBox="0 0 40 40"
          width={size}
          height={size}
        >
          <defs xmlns="http://www.w3.org/2000/svg">
            <path
              d="M23.120863,6.36376885 C27.5623278,11.2875117 32.5019612,18.1051729 32.5019612,23.2156866 C32.5019612,32.1908553 25.2261494,39.4666672 16.2509806,39.4666672 C12.2887662,39.4666672 8.6577404,38.0486805 5.83768541,35.6924895 C3.75669225,27.0598185 8.69584956,21.9572928 14.1601201,16.7057137 L14.6980994,16.1894698 L14.6980994,16.1894698 L15.2380876,15.6714942 C18.1209526,12.9029643 21.0312407,10.0275386 23.0363511,6.51704098 Z"
              id="path-1"
            />
          </defs>
          <g
            xmlns="http://www.w3.org/2000/svg"
            id="Utility-(sparq)-/-Droplet-/-tricolor-/-source"
            stroke="none"
            strokeWidth="1"
            fill="none"
            fillRule="evenodd"
          >
            <g id="Fill-5">
              <path
                d="M16.2509806,39.4666672 C25.2261494,39.4666672 32.5019612,32.1908553 32.5019612,23.2156866 C32.5019612,14.2405178 17.2666669,0 16.2509806,0 C14.8000002,0 0,14.2405178 0,23.2156866 C0,32.1908553 7.27581185,39.4666672 16.2509806,39.4666672 Z"
                id="Oval-Copy-3"
                fill="#42CAFF"
              />
              <mask
                id="mask-2"
                fill="white"
              >
                <use
                  xmlnsXlink="http://www.w3.org/1999/xlink"
                  xlinkHref="#path-1"
                />
              </mask>
              <use
                id="CombinedShape"
                fill="#FFBE43"
                xmlnsXlink="http://www.w3.org/1999/xlink"
                xlinkHref="#path-1"
              />
              <path
                d="M30.1378098,15.859948 C31.5639071,18.437381 32.5019612,20.9886305 32.5019612,23.2156866 C32.5019612,32.1908553 25.2261494,39.4666672 16.2509806,39.4666672 C15.4955243,39.4666672 14.7521077,39.4151188 14.0240564,39.3153476 C14.2739175,33.1225433 17.9695344,29.3027603 21.881464,25.6537989 L22.8028548,24.7986973 C22.9053293,24.7038004 23.0077789,24.6089024 23.1101464,24.5139642 L23.7229048,23.9435402 C26.2681269,21.5621562 28.6902041,19.1067502 30.092256,15.9658301 Z"
                id="Combined-Shape"
                fill="#E21380"
              />
            </g>
          </g>
        </Svg>
        )
      }
    </TricolorContainer>)
}


TricolorDroplet.propTypes = {
  ariaLabel: PropTypes.string,
  size: PropTypes.number,
  badge: PropTypes.bool,
  id: PropTypes.string,
  customCSS: PropTypes.string,
}

