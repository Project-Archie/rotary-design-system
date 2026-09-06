export interface FooterColumn {
  /** Gold column heading. */
  heading: string;
  /** Link labels in the column. */
  items: string[];
}

export interface FooterProps {
  /** Short paragraph beside the logo zone. */
  blurb?: string;
  /** Sitemap columns. */
  columns?: FooterColumn[];
  /** Official lockup file from the Brand Center, placed unaltered. Omit to render the reserved zone. */
  logoSrc?: string;
}

export declare function Footer(props?: FooterProps): JSX.Element;
