import React, { useEffect, useRef, useState } from 'react';
import PropTypes from 'prop-types';
import styled, { keyframes } from 'styled-components';
import { Button } from 'staples-ui';
import { colors } from 'staples-ui/dist/styles/colors';

const CountdownButton = ({ color, bgColor='white', onClick, time=3, children }) => {
    const [started, setStarted] = useState(false);
    const timeoutID = useRef();

    useEffect(() => {
        setStarted(true);
        timeoutID.current = setTimeout(() => {
            onClick?.();
        }, time*1000);

        return () => timeoutID.current && clearTimeout(timeoutID.current);
    }, []);

    return (
        <Container>
            <CustomButton variant={'outlined'} onClickHandler={onClick} textColor={color} bgColor={bgColor}>{children}</CustomButton>
            <Floater time={time} className={`${started ? 'started' : ''}`}>
                <CustomButton variant={'outlined'} onClickHandler={onClick} textColor={bgColor} bgColor={color} float>{children}</CustomButton>
            </Floater>
        </Container>
    );
};

CountdownButton.propTypes = {
    color: PropTypes.string,
    bgColor: PropTypes.string,
    onClick: PropTypes.func,
    time: PropTypes.number,
    children: PropTypes.node
};

export default CountdownButton;

const Container = styled.div`
    position: relative;
`;

// const wink = keyframes`
//     0% { opacity: 1; width: 0; }
//     30% { opacity: 0.2; }
//     50% { opacity: 1; }
//     65% { opacity: 0.2; }
//     75% { opacity: 1; }
//     84% { opacity: 0.2; }
//     90% { opacity: 1; }
//     95% { opacity: 0.2; }
//     100% { opacity: 1; width: 100%; }
// `;

const grow = keyframes`
    0% { width: 0; }
    100% {width: 100%; }
`;

const Floater = styled.div`
    position: absolute;
    top: 0;
    right: 0;
    overflow: hidden;
    height: 100%;
    width: 0;
    opacity: 1;

    &.started {
        animation: ${grow} ${(props) => props.time}s forwards;
    }

    button {
        position: absolute; top: 0; right: 0;
    }
`;

// eslint-disable-next-line react/prop-types
const CustomButton = ({ bgColor, float, ...others }) => (
    <Button {...others} customCSS={`background-color: ${colors[bgColor]}; ${float ? `border-color: ${colors[bgColor]};` : ''} white-space: nowrap;`} />
);