


import styled from 'styled-components';
import { colors } from 'staples-ui/dist/styles/colors';
import { typography } from 'staples-ui/dist/styles/fonts';
import { Row, Column } from 'staples-ui/dist/components/Grid/Grid';
import { mixinBreakpoint } from "staples-ui/dist/styles/spacing";

const PGLayout = styled.div`
     margin-top: 36px;
     text-align: center;

     ${mixinBreakpoint('sm', `
        margin-top:14px;
    `)}
`;

const PGLink = styled.div`
     padding-top: 24px;
     text-align: center;
`;

const PGTitle = styled.div`
     font-size: 18px;
`;

const PGValue = styled.div`
     font-size: 16px;
    font-family: ${typography.type.motiva_bold};
     margin: 20px;
`;

const PGRow = styled(Row)`
       ${mixinBreakpoint('sm', `
        grid-template-columns: none
    `)}
`;

const PGColumn = styled(Column)`
    margin-top: 36px;
    border-right: ${(props) => props.border ? `3px solid ${ colors.light_gray_1}` : 'none'};

    ${mixinBreakpoint('sm', `
        grid-template-columns: none;
        margin-top:0
    `)}
`;


export {
    PGLayout,
    PGTitle,
    PGValue,
    PGLink,
    PGRow,
    PGColumn
};
