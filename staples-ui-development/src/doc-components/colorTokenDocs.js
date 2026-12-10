export const colorTokenDocs = `
  Staples UI color usage is moving from legacy named colors to design tokens.

  Use contextual tokens when the color is tied to UI intent, such as text, borders, icons, or backgrounds. Use base palette tokens only when a contextual token does not describe the use case. Do not choose a replacement by token name alone; match the existing color value in the Base Tokens story, then prefer the corresponding token shown in Contextual Tokens.

  JavaScript and SCSS color tokens currently resolve to raw token values, such as hex colors, for runtime compatibility with Edge IE mode. CSS custom properties such as \`var(--sui-color-text-danger)\` are not the supported integration path yet because IE does not support \`var()\`. Once IE mode support is removed, Staples UI will support CSS custom properties as the primary token output instead of raw hex values.

  Legacy imports from \`styles/colors\` and legacy SCSS variables maintained in \`legacy-colors.scss\` and exposed through \`staplesui.scss\` will be removed after teams migrate.

  ### JavaScript and styled-components

  Old approach:

  ~~~js
  import { colors } from 'staples-ui/dist/styles/colors'

  const ErrorText = styled.p\`
    color: \${colors.staples_red};
  \`
  ~~~

  New approach, using a contextual token:

  ~~~js
  import { tokens } from 'staples-ui/dist/styles/tokens'

  const ErrorText = styled.p\`
    color: \${tokens.color_text_danger};
  \`
  ~~~

  If no contextual token fits, use the matching base token:

  ~~~js
  import { tokens } from 'staples-ui/dist/styles/tokens'

  const BrandAccent = styled.span\`
    color: \${tokens.color_red_600};
  \`
  ~~~

  ### SCSS

  Old approach:

  ~~~scss
  @import 'staples-ui/dist/styles/staplesui';

  .error-message {
    color: $staples_red;
  }
  ~~~

  New approach, using a contextual token from the same stylesheet:

  ~~~scss
  @import 'staples-ui/dist/styles/staplesui';

  .error-message {
    color: $color_text_danger;
  }
  ~~~

  If no contextual token fits, use the matching base token:

  ~~~scss
  @import 'staples-ui/dist/styles/staplesui';

  .brand-accent {
    color: $color_red_600;
  }
  ~~~
`
