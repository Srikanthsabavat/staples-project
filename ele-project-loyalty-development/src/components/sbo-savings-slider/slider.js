import React from 'react';
import PropTypes from 'prop-types';
import styled from 'styled-components';
import { colors } from 'staples-ui/dist/styles/colors';
import { tokens } from 'staples-ui/dist/styles/tokens';

const SpendSlider = ({ value, min, max, step, onChange, ariaLabel }) => {
    const clamped = Math.min(Math.max(value, min), max);
    const percent = ((clamped - min) / (max - min)) * 100;

    return (
        <Range
            type="range"
            min={min}
            max={max}
            step={step}
            value={clamped}
            onChange={(e) => onChange(Number(e.target.value))}
            aria-label={ariaLabel}
            aria-valuemin={min}
            aria-valuemax={max}
            aria-valuenow={clamped}
            style={{
                background: `linear-gradient(to right, ${tokens.color_border_EasyRewardsPlus} 0%, ${tokens.color_border_EasyRewardsPlus} ${percent}%, ${colors.light_gray_1} ${percent}%, ${colors.light_gray_1} 100%)`,
            }}
        />
    );
};

SpendSlider.propTypes = {
    value: PropTypes.number.isRequired,
    min: PropTypes.number.isRequired,
    max: PropTypes.number.isRequired,
    step: PropTypes.number,
    onChange: PropTypes.func.isRequired,
    ariaLabel: PropTypes.string,
};

SpendSlider.defaultProps = {
    step: 1,
    ariaLabel: 'Annual business spend',
};

export default SpendSlider;

const THUMB_SIZE = 20;

const Range = styled.input`
    -webkit-appearance: none;
    appearance: none;
    width: 100%;
    height: 6px;
    border-radius: 999px;
    outline: none;
    cursor: pointer;
    margin: 0;
    padding: 0;

    &::-webkit-slider-runnable-track {
        height: 6px;
        border-radius: 999px;
        background: transparent;
    }

    &::-moz-range-track {
        height: 6px;
        border-radius: 999px;
        background: ${colors.light_gray_1};
    }

    &::-moz-range-progress {
        height: 6px;
        border-radius: 999px;
        background: ${tokens.color_border_EasyRewardsPlus};
    }

    &::-webkit-slider-thumb {
        -webkit-appearance: none;
        appearance: none;
        width: ${THUMB_SIZE}px;
        height: ${THUMB_SIZE}px;
        border-radius: 50%;
        background: ${tokens.color_border_EasyRewardsPlus};
        border: 3px solid ${tokens.color_icon_EasyRewardsPlus};
        box-shadow: 0 0 0 2px ${colors.white};
        cursor: pointer;
        margin-top: -7px;
    }

    &::-moz-range-thumb {
        width: ${THUMB_SIZE}px;
        height: ${THUMB_SIZE}px;
        border-radius: 50%;
        background: ${tokens.color_border_EasyRewardsPlus};
        border: 3px solid ${tokens.color_icon_EasyRewardsPlus};
        box-shadow: 0 0 0 2px ${colors.white};
        cursor: pointer;
    }

    &:focus-visible::-webkit-slider-thumb {
        outline: 2px solid ${colors.easy_rewards_primary_blue};
        outline-offset: 2px;
    }

    &:focus-visible::-moz-range-thumb {
        outline: 2px solid ${colors.easy_rewards_primary_blue};
        outline-offset: 2px;
    }
`;
