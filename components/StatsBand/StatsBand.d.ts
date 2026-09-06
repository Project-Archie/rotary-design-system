export interface Stat {
  /** The numeral, e.g. "99.9%". */
  n: string;
  /** Supporting sentence beneath the numeral. */
  t: string;
}

export interface StatsBandProps {
  /** Proof points to display. Three reads best. */
  items?: Stat[];
}

export declare function StatsBand(props?: StatsBandProps): JSX.Element;
