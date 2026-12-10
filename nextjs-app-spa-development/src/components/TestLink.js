import React, { forwardRef, useMemo, useContext } from 'react';
import PropTypes from 'prop-types';
import NextLink from 'next/link';
import { isExternalUrl, isHrefUrl, matchUrl } from '@ecuf/common/lib/utils/url';
import queryString from 'query-string';
import { SiteContext } from '@ecuf/common/lib/components/site-context';

// eslint-disable-next-line react/display-name
const Link = forwardRef(({ href, target, prefetch = false, ...restProps }, ref) => {
  // console.log('render link', href, target, prefetch, restProps)
  const siteContext = useContext(SiteContext);

  // normalize custom target values but avoid setting _self explicitly
  const normalizedTarget =
    target === 'new-page' ? '_blank'
      : target === 'same-page' ? undefined
        : target;

  // Fallback to plain <a> for non-app or external URLs
  if (!href || !isHrefUrl(href) || isExternalUrl(href) || normalizedTarget === '_blank') {
    return (
      <a
        ref={ref}
        href={href}
        target={normalizedTarget}
        rel={normalizedTarget === '_blank' ? 'noopener noreferrer' : undefined}
        {...restProps}
      />
    );
  }

  const { match, route, targetParams } = useMemo(
    () => matchUrl(href, siteContext),
    [href, siteContext]
  );

  if (!match) {
    return (
      <a ref={ref} href={href} target={normalizedTarget} {...restProps} />
    );
  }

  const [, qs = ''] = href.split('?');
  const parsedQs = queryString.parse(qs);

  // Login TARGET/jumpUrl must be in the visible URL so IDM receives it (link-nextjs parity).
  const missingTargetParams = Object.fromEntries(
    Object.entries(targetParams || {}).filter(([key]) => parsedQs[key] === undefined)
  );
  const targetQs = queryString.stringify(missingTargetParams);
  const [hrefNoHash, hash] = href.split('#');
  const asHref = targetQs
    ? `${hrefNoHash}${hrefNoHash.includes('?') ? '&' : '?'}${targetQs}${hash ? `#${hash}` : ''}`
    : href;

  // IMPORTANT: only one href prop (no `as`)
  // Let Next build the real URL and intercept the click
  const hrefObj = {
    pathname: `/${route.name}`,
    query: {
      ...parsedQs,
      ...match.params,
      ...targetParams
    }
  };

  return (
    <NextLink
      ref={ref}
      data-testing="abc"
      href={hrefObj}
      as={asHref}
      // prefetch is still available; defaults vary by version/env
      prefetch={prefetch}
      // omit _self; only set when truly needed
      target={normalizedTarget}
      {...restProps}
    />
  );
});

Link.propTypes = {
  href: PropTypes.string,
  target: PropTypes.oneOf(['_blank', '_self', '_parent', '_top', 'same-page', 'new-page']),
  prefetch: PropTypes.bool
};

export default Link;
