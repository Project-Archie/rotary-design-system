export interface HeaderProps {
  /** Primary nav labels, left to right. */
  links?: string[];
  /** Label on the gold call-to-action button. */
  ctaLabel?: string;
  /** Official lockup file from the Brand Center, placed unaltered. Omit to render the reserved zone. */
  logoSrc?: string;
}

export declare function Header(props?: HeaderProps): JSX.Element;
