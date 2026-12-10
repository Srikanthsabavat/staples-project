import { addDecorator, addParameters } from '@storybook/react';
import styled, { ThemeProvider } from "styled-components";
import { themes } from "staples-ui";
import { GlobalStyle } from 'staples-ui/dist/styles/global';
import { FontStyles } from './fonts'
import React from 'react';
import { initialize, mswDecorator } from 'msw-storybook-addon';
import { Provider } from 'react-redux';
import store from './store'


// Initialize MSW
initialize();

// Retrieve the previously selected viewport from local storage
const storedViewport = sessionStorage.getItem('storybook-viewport');

// Set the default viewport to the stored value or a fallback value
const defaultViewport = storedViewport || 'desktop1';
const viewports = {
  mobile1: {
    name: 'Mobile 1',
    styles: {
      width: '320px',
      height: '568px',
    },
  },
  mobile2: {
    name: 'Mobile 2',
    styles: {
      width: '375px',
      height: '667px',
    },
  },
  tablet1: {
    name: 'Tablet 1',
    styles: {
      width: '768px',
      height: '1024px',
    },
  },
  tablet2: {
    name: 'Tablet 2',
    styles: {
      width: '834px',
      height: '1112px',
    },
  },
  desktop1: {
    name: 'Desktop 1',
    styles: {
      width: '1280px',
      height: '800px',
    },
  },
  desktop2: {
    name: 'Desktop 2',
    styles: {
      width: '1440px',
      height: '900px',
    },
  },
};

export const parameters = {
  actions: { argTypesRegex: "^on[A-Z].*" },
  controls: {
    matchers: {
      color: /(background|color)$/i,
      date: /Date$/,
    },
  },
  viewport: {
    defaultViewport,
    viewports,
  }
};

const StoryContainer = styled.div`
  // margin: 30px;
`;

const updateViewport = (newViewport) => {
  const { styles } = viewports[newViewport];
  const { width, height } = styles;
  document.querySelector('iframe').style.width = width;
  document.querySelector('iframe').style.height = height;
};

window.onStorybookViewportChanged = (newViewport) => {
  sessionStorage.setItem('storybook-viewport', newViewport);
  updateViewport(newViewport)
};



addDecorator((Story, context) => (
  <Provider store={store}>
    <StoryContainer>
      <FontStyles />
      <GlobalStyle />
      <ThemeProvider theme={themes.default}><Story {...context} /></ThemeProvider>
    </StoryContainer>
  </Provider>
));

addDecorator(mswDecorator);
