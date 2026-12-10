import React from 'react'
import { Page } from '../doc-components'
import { storybookRoutePaths } from './storybookRoutes'

export const SASS_Styles = () => (
  <Page>
    <h2>
      Styles and CSS preprocessors
    </h2>
    <p>
      We recommend teams use
      {' '}
      <a
        href="https://styled-components.com/"
      >
        Styled Components
      </a>
      {' '}
      CSS-in-JS in their React web application pages, as that is the CSS preprocessor used by Staples UI.
      {' '}
    </p>
    <h3>
      Using Sass
    </h3>
    <p>
      To use the the Sass mixins include the following: &nbsp;
      <kbd>
        @import 'staples-ui/dist/styles/staplesui';
      </kbd>
      {' '}
      at the top of your
      <kbd>
        .scss
      </kbd>
      {' '}
      files. This will give you access to the following Sass variables and mixins.
    </p>
    <ul>
      <li>
        <b>
          Color variables:
        </b>
        {' '}
        Sass color names are identical to the ones given in the
        <a
          href={storybookRoutePaths.utilitiesColorsContextualTokens}
        >
          Colors
        </a>
        {' '}
        documentation with the
        <kbd>
          $
        </kbd>
        {' '}
        prefix e.g.
        <kbd>
          $color_red_600
        </kbd>
        .
      </li>
      <li>
        <b>
          Breakpoint variables:
        </b>
        <ul>
          <li>
            <kbd>
              $breakpoint_xxs
            </kbd>
            : 359;
          </li>
          <li>
            <kbd>
              $breakpoint_xs
            </kbd>
            : 600;
          </li>
          <li>
            <kbd>
              $breakpoint_sm
            </kbd>
            : 820;
          </li>
          <li>
            <kbd>
              $breakpoint_md
            </kbd>
            : 1024;
          </li>
          <li>
            <kbd>
              $breakpoint_lg
            </kbd>
            : 1440;
          </li>
          <li>
            <kbd>
              $max_container_width
            </kbd>
            : 1440px;
          </li>
          <li>
            <kbd>
              $grid_spacing
            </kbd>
            : 12px;
          </li>
          <li>
            <kbd>
              $half_spacing
            </kbd>
            : 6px;
          </li>
        </ul>
      </li>
      <li>
        <b>
          Breakpoint mixin:
        </b>
        {' '}
        <kbd>
          @mixin breakpoint($size)
        </kbd>
        . The size parameter should be:
        {' '}
        <kbd>
          xxs, xs, sm, md,
        </kbd>
        {' '}
        or
        {' '}
        <kbd>
          lg
        </kbd>
        .
      </li>
      <li>
        <b>
          Fontsize mixin:
        </b>
        {' '}
        <kbd>
          @mixin fontsize($size)
        </kbd>
        . The size parameter should be:
        {' '}
        <kbd>
          sm, md,
        </kbd>
        {' '}
        or
        {' '}
        <kbd>
          lg
        </kbd>
        .
      </li>
      <li>
        <b>
          Font mixin:
        </b>
        {' '}
        <kbd>
          @mixin font($name)
        </kbd>
        . The name parameter should be one of:
        <ul>
          <li>
            <kbd>
              motiva
            </kbd>
          </li>
          <li>
            <kbd>
              motiva_black
            </kbd>
          </li>
          <li>
            <kbd>
              motiva_bold
            </kbd>
          </li>
          <li>
            <kbd>
              motiva_medium
            </kbd>
          </li>
          <li>
            <kbd>
              motiva_extra_bold
            </kbd>
          </li>
          <li>
            <kbd>
              motiva_light
            </kbd>
          </li>
        </ul>
      </li>
      <li>
        <b>
          Other mixins:
        </b>
        <ul>
          <li>
            <kbd>
              box-shadow
            </kbd>
            : adds a standard box shadow to element.
          </li>
          <li>
            <kbd>
              border-radius
            </kbd>
            : the border radius commonly applied to cards.
          </li>
        </ul>
      </li>
      <li>
        <b>
          Animations variables:
        </b>
        <ul>
          <li>
            <kbd>
              $rubber_easing
            </kbd>
            : replace your easing value in the animation rule.
          </li>
          <li>
            <kbd>
              $standard_easing
            </kbd>
            : replace your easing value in the animation rule.
          </li>
        </ul>
      </li>
      <li>
        <b>
          Animations mixins:
        </b>
        {' '}
        To use the follwing keyframes,
        <kbd>
          @include
        </kbd>
        {' '}
        by keyframe name in the file (outside of the rule), and then use the keyframe name in your animation rule. e.g.
        <p>
          <kbd>
            //example.scss
          </kbd>
          <br />
          <br />
          <kbd>
            animation: shake 1s $standard_easing;
          </kbd>
          <br />
          <kbd>
            @include shake();
          </kbd>
          <br />
        </p>
        <ul>
          <li>
            <kbd>
              slide ($start, $end)
            </kbd>
            : start and end points on the X axis.
          </li>
          <li>
            <kbd>
              rotate($degrees)
            </kbd>
            : send degrees as
            <kbd>
              360deg
            </kbd>
            .
          </li>
          <li>
            <kbd>
              glow
            </kbd>
            : lightens opacity.
          </li>
          <li>
            <kbd>
              float
            </kbd>
            : moves up and down subtly.
          </li>
          <li>
            <kbd>
              ripple
            </kbd>
            : moves slightly.
          </li>
          <li>
            <kbd>
              jiggle
            </kbd>
            : moves on 3d axis.
          </li>
          <li>
            <kbd>
              shake
            </kbd>
            : rotates quickly.
          </li>
          <li>
            <kbd>
              spin
            </kbd>
            : turns in circle.
          </li>
        </ul>
      </li>
    </ul>
  </Page>
)

export default {
  component: SASS_Styles,
  title: 'Utilities/Styles',
  tags: ['autodocs', 'stable'],
}
