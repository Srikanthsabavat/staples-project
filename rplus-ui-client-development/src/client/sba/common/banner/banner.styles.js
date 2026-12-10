import styled from 'styled-components';
import { BREAKPOINTS } from 'staples-ui/dist/utility/helpers';


export const AlignCenter = styled.div`
  text-align: center;
`;


export const BannerImage = styled.img`
    cursor: default;
    @media only screen and (max-width: ${BREAKPOINTS.md}px) {
    width : 100%
    }
  
`;

