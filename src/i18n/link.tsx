'use client';

import NextLink from 'next/link';
import { forwardRef, type ComponentProps } from 'react';
import { localePath } from './index';
import { useLocale } from './client';

/**
 * next/link that keeps the visitor's language: href="/xeberler" becomes /ru/xeberler on a Russian page.
 * Use it for every internal link instead of importing next/link.
 */
const Link = forwardRef<HTMLAnchorElement, ComponentProps<typeof NextLink>>(function Link({ href, ...rest }, ref) {
  const locale = useLocale();
  return <NextLink ref={ref} href={typeof href === 'string' ? localePath(locale, href) : href} {...rest} />;
});

export default Link;
