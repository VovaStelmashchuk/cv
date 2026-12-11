import type { AnchorHTMLAttributes } from 'react';
import { trackEvent } from '@/lib/analytics';

type TrackedLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  // Every click is sent as the `click_<tag>` analytics event.
  tag: string;
  href: string;
};

export function TrackedLink({ tag, href, onClick, children, ...rest }: TrackedLinkProps) {
  const external = /^https?:\/\//.test(href);
  return (
    <a
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      onClick={(e) => {
        trackEvent(`click_${tag}`, { href });
        onClick?.(e);
      }}
      {...rest}
    >
      {children}
    </a>
  );
}
