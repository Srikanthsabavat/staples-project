import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useSelector } from 'react-redux';
import PropTypes from 'prop-types';
import Header from '@euf/ele-hf/lib/components/header/header';
import Footer from '@euf/ele-hf/lib/components/Footer/footer';
import { HeaderPropsContext } from '@ecuf/common/src/components/header-props';
import PageSpinner from '@ecuf/common/src/components/page-spinner';

const SPINNER_DELAY = 500;

const BlankPage = () => <div style={{ height: '100vh', width: '100%' }} />;

const Layout = ({ children, showFooter, showHeader, defaultHeaderProps, isRouteChanging }) => {
  // Always call hooks at the top level, regardless of conditions
  const [headerProps, setHeaderProps] = useState(defaultHeaderProps);
  const [loadingDelayOver, setLoadingDelay] = useState(false);
  const isSpaLoading = useSelector((state) => state.spaLoading || false);
  // `isRouteChanging` (see _app.js) can't be cleared early by a page's getInitialProps like `spaLoading` can.
  const isLoading = isSpaLoading || isRouteChanging;
  const timer = useRef(null);
  const isMounted = useRef(false);

  // Memoize the value passed into `HeaderPropsContext.Provider` to prevent re-renders since raw
  // objects will always cause re-renders.
  const headerPropsValue = useMemo(
    () => ({ headerProps, setHeaderProps }),
    [headerProps, setHeaderProps]
  );

  // Only show the loading spinner if the delay is longer than 500ms.
  useEffect(() => {
    // Don't run effects on server-side
    if (typeof window === 'undefined') return;

    // Don't worry about loading state on initial render
    if (!isMounted.current) {
      isMounted.current = true;
      return;
    }

    if (timer.current || !isLoading) {
      clearTimeout(timer.current);
      timer.current = null;
      setLoadingDelay(false);
    }

    if (isLoading) {
      timer.current = setTimeout(() => setLoadingDelay(true), SPINNER_DELAY);
    }

    return () => {
      clearTimeout(timer.current);
      timer.current = null;
    };
  }, [isLoading]);

  // Handle server-side rendering case
  if (typeof window === 'undefined') {
    return (
      <HeaderPropsContext.Provider value={defaultHeaderProps}>
        {showHeader && <Header {...defaultHeaderProps} />}
        {children}
        {showFooter && <Footer />}
      </HeaderPropsContext.Provider>
    );
  }

  const content = isLoading
    ? (loadingDelayOver ? <PageSpinner /> : <BlankPage />)
    : children;

  return (
    <HeaderPropsContext.Provider value={headerPropsValue}>
      {showHeader && <Header {...headerProps} />}
      {content}
      {showFooter && <Footer />}
    </HeaderPropsContext.Provider>
  );
};

Layout.propTypes = {
  children: PropTypes.element,
  showFooter: PropTypes.bool,
  showHeader: PropTypes.bool,
  defaultHeaderProps: PropTypes.object,
  isRouteChanging: PropTypes.bool
};

export default Layout;