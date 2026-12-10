// NOTE - This page is used for all errors not handled by domain pages.
// In development, only 404s will hit this page.
// Other errors in development will throw with a stack trace and not use this page.
// For errors thrown in prod, this page will be shown.
// https://nextjs.org/docs/advanced-features/custom-error-page
import React from 'react';
import PropTypes from 'prop-types';
import get from 'lodash/get';
import { ErrorPage } from 'staples-ui/dist/components/ErrorPage/ErrorPage';
import fetchInitialData from '@ecuf/common/src/utils/fetch-initial-data';

const getErrorPageMessages = (statusCode) => {
  if (statusCode === 500) {
    return {
      mainText: 'Whoops!',
      subMainText: 'Something is broken.',
      errorMessage: 'We\'re unable to display the page you\'re looking for. Try ',
      buttonAndLinkText: 'refreshing the page',
      continueText: 'or continue',
      exploringText: 'exploring the site',
    };
  } else if (statusCode === 404) {
    return {
      mainText: 'Whoops!',
      subMainText: 'Something is broken.',
      errorMessage: 'We\'re unable to display the page you\'re looking for. ',
      continueText: 'Please continue',
      exploringText: 'exploring the site',
    };
  } else {
    return {
      mainText: 'Whoops!',
      subMainText: 'Something went wrong.',
      errorMessage: 'We\'re unable to display the page you\'re looking for. Try ',
      buttonAndLinkText: 'refreshing the page',
      continueText: 'or continue',
      exploringText: 'exploring the site',
    };
  }
};

const NextErrorPage = (errorPageComponentProps) =>
  <ErrorPage {...errorPageComponentProps} />;

NextErrorPage.propTypes = {
  statusCode: PropTypes.oneOfType([PropTypes.string.isRequired, PropTypes.number.isRequired]),
  errorPageMessages: {
    errorMessage: PropTypes.string.isRequired,
    mainText: PropTypes.string.isRequired,
    subMainText: PropTypes.string.isRequired,
    exploringText: PropTypes.string.isRequired,
    continueText: PropTypes.string.isRequired,
    buttonAndLinkText: PropTypes.string,
  },
  exploringUrl: PropTypes.string.isRequired,
  redirectionUrl: PropTypes.string,
  refreshingPage: PropTypes.bool
};

NextErrorPage.getInitialProps = async (context) => {
  // Fetch header/footer/SiteVariables/intl
  await fetchInitialData(context, null, () => {});
  // Generate error page component required props
  const statusCode = get(context, 'res.statusCode') || get(context, 'err.statusCode') || 500;
  const errorPageMessages = getErrorPageMessages(statusCode);
  const redirectionUrl = statusCode !== 404 ? '': undefined;
  return {
    statusCode,
    errorPageMessages,
    exploringUrl: '/',
    redirectionUrl,
    refreshingPage: false
  };
};

export default NextErrorPage;