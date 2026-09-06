export interface HeroProps {
  /** Small azure/gold label above the headline. */
  eyebrow?: string;
  /** Display headline. Accepts line breaks as nodes. */
  headline?: React.ReactNode;
  /** Supporting paragraph beneath the headline. */
  body?: string;
  /** Gold primary button label. */
  primaryLabel?: string;
  /** Outlined secondary button label. */
  secondaryLabel?: string;
}

export declare function Hero(props?: HeroProps): JSX.Element;
