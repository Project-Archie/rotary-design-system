export interface AreaOfFocus {
  /** Area name, rendered as the card heading. */
  name: string;
  /** Lucide icon id shown inside the medallion, a labeled stand-in for the official Brand Center icon, which cannot be altered. */
  icon: string;
  /** The area's official color, as published by the Brand Center. */
  color?: string;
}

export interface AreasOfFocusProps {
  /** Azure label above the section heading. */
  eyebrow?: string;
  /** Section heading. */
  heading?: string;
  /** Intro paragraph beneath the heading. */
  intro?: string;
  /** The areas to render. Defaults to Rotary's seven, in the fixed published order. */
  areas?: AreaOfFocus[];
}

export declare function AreasOfFocus(props?: AreasOfFocusProps): JSX.Element;
