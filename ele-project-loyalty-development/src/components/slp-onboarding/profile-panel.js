import { Radio } from 'staples-ui';
import React from 'react';
import PropTypes from 'prop-types';
import * as constants from './profile-panel-constants';
import styled from 'styled-components';
import { typography } from 'staples-ui/dist/styles/fonts';
import { mixinBreakpoint } from 'staples-ui/dist/styles/spacing';

export const DEFAULT_ACCOUNT_TYPE = constants.TYPE_CONSUMER;

const ProfilePanel = ({ selectedValue, onSelect=() => {} }) => {
    const onChange = (accountType) => {
        onSelect(accountType, constants.companyInfoRequired(accountType));
    };

    const loadOptions = () =>
        constants.OPTIONS.map((option) => ({
            id: option.labelId,
            text: (
                <Content>
                    <Title>{option.label}</Title>
                    {/* <Details>{option.description}</Details> */}
                </Content>
            ),
            size: 'lg',
            value: option.labelId
        }));

    return (
        <Container>
            <Header>{constants.HEADER}</Header>
            <Radio id="profile_radio" selectedValue={selectedValue} onChange={onChange} options={loadOptions()} />
        </Container>
    );
};

ProfilePanel.propTypes = {
    onSelect: PropTypes.func,
    selectedValue: PropTypes.string,
};

export default ProfilePanel;

const Container = styled.div`
    --font-size-large: 16px;
    --line-eight-large: 24px;
    --font-size-small: 14px;
    --line-height-small: 20px;
    margin: 24px 0;

    ${mixinBreakpoint('xs', `
        --font-size-large: 14px;
        --line-eight-large: 20px;
        --font-size-small: 12px;
        --line-height-small: 16px;        
    `)}
`;

const Header = styled.h2`
    font-size: var(--font-size-large);
    line-height: var(--line-height-large);
    font-family: ${typography.type.motiva_light};
    margin: 24px 0 10px 0;
`;

const Content = styled.div`
    display: flex;
    flex-direction: column;
`;

const Title = styled.div`
    font-size: var(--font-size-large);
    line-height: var(--line-height-large);
    font-family: ${typography.type.motiva_medium};
    margin-top: 0;
`;

