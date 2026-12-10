import React from 'react';
import styled from 'styled-components';
import { Icon } from 'staples-ui';
import { useEasyRewardsTheme } from '../common/themes';

// eslint-disable-next-line react/prop-types
const ActivatedIcon = ({ large }) => {
    const { themeTokens } = useEasyRewardsTheme();

    return (
        <CheckContainer large={large} backgroundColor={themeTokens.color_icon}><Icon name={'check'} color={'white'} size={large ? 20 : 17} /></CheckContainer>
    );
};

export default ActivatedIcon;

const CheckContainer = styled.div`
    background-color: ${({ backgroundColor }) => backgroundColor};
    --size: ${({ large }) => (large ? '24px' : '20px')};
    height: var(--size);
    width: var(--size);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
`;
