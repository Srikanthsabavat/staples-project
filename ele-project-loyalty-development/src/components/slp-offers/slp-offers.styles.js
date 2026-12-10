import styled from 'styled-components';
import { Button } from 'staples-ui';
import { colors } from 'staples-ui/dist/styles/colors';
import { typography } from 'staples-ui/dist/styles/fonts';
import { mixinBreakpoint as mixinBreakpoint_sui } from 'staples-ui/dist/styles/spacing';

export const mixinBreakpoint = (current, content) => `
    ${mixinBreakpoint_sui(current, content)}\n
    .simulate_xs &, &.simulate_xs { ${content} }
  `;

export const OfferListContainer = styled.div`
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      --gap: 12px;
      --card-width: 456px;
      --columns: 3;
      width: calc(min(100%, var(--columns) * var(--card-width) + (var(--columns) - 1) * var(--gap)));
      gap: var(--gap);
      margin: auto;
      padding: 0 18px;
      position: relative;

      ${mixinBreakpoint('md', `
        --columns: 2;
        --template-columns: 1fr 1fr;
      `)}

    ${mixinBreakpoint('sm', `
        padding: 0 8px;
      `)}

    ${mixinBreakpoint('xs', `
        --columns: 1;
        --template-columns: 1fr;
      `)}
`;

export const FeaturedOfferListContainer = styled(OfferListContainer)`
  ${mixinBreakpoint('sm', `
        --columns: 3;
        --template-columns: 1fr 1fr 1fr;
      `)}

  ${mixinBreakpoint('xs', `
        --columns: 3;
        --template-columns: 1fr 1fr 1fr;
        --card-width: 156px;
        overflow-x: auto;
        flex-wrap: nowrap;
        justify-content: safe center;
      `)}

`;

export const CenteredContainer = styled.div`
    display: grid;
    place-items: center;
    padding: 10px 0;
`;

export const OfferCard = styled.div`
    position: relative;
    display: flex;
    flex-direction: column;
    --max-card-width: calc((100% - (var(--columns) - 1) * var(--gap)) / var(--columns));
    max-width: min(var(--card-width), var(--max-card-width));
    flex: 0 1 var(--max-card-width);
    padding: 16px;
    cursor: pointer;
    border-radius: 12px;
    border: 1px solid ${colors.light_gray_1};
`;

export const ImageSkeleton = styled.div`
    --image-size: 120px;
    width: var(--image-size);
    height: var(--image-size);
    overflow: hidden;
    background-color: transparent; 
    grid-area: image;
  
    ${mixinBreakpoint('sm', `
      --image-size: 100px;
    `)} 

    img {
      max-width: 100%;
      max-height: 100%;
    }
`;

export const CardTitle = styled.div`
    font-family: ${typography.type.motiva_bold};
    font-size: 20px;
    line-height: 28px;
    color: ${colors.black};
    overflow: hidden;
    white-space: nowrap;
    max-width: 100%;
    text-overflow: ellipsis;
    grid-area: title;
    align-self: flex-end;
    

    ${mixinBreakpoint('sm', `
        font-size: 18px;
        line-height: 24px;
    `)}
`;

export const CardDetails = styled.div`
    font-family: ${typography.type.motiva_light};
    font-size: 16px;
    --line-height: 24px;
    --max-lines: 2;
    line-height: var(--line-height);
    color: ${colors.black};
    overflow: hidden;
    height: calc(var(--max-lines) * var(--line-height));
    grid-area: details;
    align-self: flex-start;

    text-overflow: ellipsis;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    display: -webkit-box;

    ${mixinBreakpoint('sm', `
        font-size: 14px;
        --line-height: 20px;
        -webkit-line-clamp: 4;  
    `)}
`;

export const ActivateBtn = styled(Button)`
    margin: ${(props) => (props.margin ? '10px' : 0)};
    height: 36px;
    grid-column: 2;
    grid-row: 1 / span 2;
    background-color:${(props) => (props.selected ? colors.easy_rewards : colors.white)} !important;
    border: 1px solid ${colors.easy_rewards};
      span {
          font-size : ${typography.size.md}; 
          color: ${(props) => (props.selected ? colors.white : colors.easy_rewards)}; 
          svg {
            color: ${(props) => (props.selected ? colors.white : colors.easy_rewards)};
            fill: ${colors.white} !important;
            margin: 0 !important;
          }
      }
      &:hover {
        text-decoration: none !important;
      }
      justify-self: ${(props) => (props.isDetailedDrawer ? 'center' : 'end')} ;

      ${(props) =>
        props.isFeaturedOffers && mixinBreakpoint('sm', `
          grid-column: 1;
          justify-self: center;
      `)}
`;

export const CardGrid = styled.div`
  display: grid;
  grid-template-areas: 
    'image title'
    'image details';
  column-gap: 20px;
  &:hover {
    text-decoration: underline;
  }
  ${(props) =>
        props.isFeaturedOffers && mixinBreakpoint('sm', `
      grid-template-columns: 1fr;
  `)}
`;

export const CardSpinner = styled.div`
  position: absolute;
  top: 16px;
  right: 16px;
  opacity: 50%;
`;

export const CardBottom = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
`;

export const ActivatedStatus = styled.div`
    display: flex;
    gap: 6px;
    font-family: ${typography.type.motiva_medium};
    color: ${colors.easy_rewards};
    font-size: 14px;
    line-height: 20px;
    align-items: center;
    height: 38px;
`;

export const ExpiryDateLayout = styled.div`
    font-size: 12px;
    color: ${colors.dark_gray_1};
    font-family: ${typography.type.motiva_light};

    strong {
        font-family: ${typography.type.motiva_medium};
    }
`;
export const CardOfferOnly = styled.span``;

export const FeaturedOfferCard = styled(OfferCard)`
  ${mixinBreakpoint('sm', `
    padding: 16px 12px 12px 12px;
  `)}

  ${mixinBreakpoint('xs', `
      flex: 0 0 var(--card-width);
  `)}

    ::before {
        content: 'FEATURED';
        width: 100%;
        font-family: ${typography.type.motiva_bold};
        font-size: 10px;
        line-height: 14px;
        margin-bottom: 4px;

        ${mixinBreakpoint('sm', `
          text-align: center;
        `)}
    }

    ${ImageSkeleton} {
      ${mixinBreakpoint('sm', `
        margin-top: 2px;
        margin-bottom: 8px;  
      `)}
    }

    ${CardTitle} {
      ${mixinBreakpoint('sm', `
        margin-bottom: 4px;
        align-self: unset;
        text-align: center;
      `)}
    }

    ${CardGrid} {
      ${mixinBreakpoint('sm', `
        display: flex;
        flex-direction: column;
        align-items: center;
      `)}
    }

    ${CardDetails} {
      ${mixinBreakpoint('sm', `
        --max-lines: 4;
        margin-bottom: 12px;
        align-self: unset;
        text-align: center;
      `)}
    }

    ${CardBottom} {
      ${mixinBreakpoint('sm', `
        flex-flow: column-reverse;
        gap: 8px;
      `)}
    }

    ${CardOfferOnly} {
      ${mixinBreakpoint('xs', `
        display: none;
      `)}
    }
`;

export const LeftAlignedContainer = styled.div`
    font-size: 12px;
    font-family: ${typography.type.motiva_light};

    ${mixinBreakpoint('xs', `
      font-size: 11px;
      text-align: center;
    `)}
`;

export const ProgressBarLayout = styled.div`
    width: 160px;

    ${mixinBreakpoint('sm', `
      padding: 5px 0;
  `)}

    ${mixinBreakpoint('sm', `
      width: auto;
      padding: 0;
  `)}
`;

export const NoticeContainer = styled.div`
    display: flex;
    justify-content: center;
    padding-bottom: 24px;
`;

export const ActivateCheckLayout=styled.div`
position:relative;
`;
export const CheckMarkElement=styled.div`
position:absolute;
top:0;
left:25%;
`;
