export interface PeopleOfActionProps {
  /** Azure label above the heading. */
  eyebrow?: string;
  /** Section heading. */
  heading?: string;
  /** Pullquote text. Quote marks are added automatically. */
  quote?: string;
  /** Royal Blue button label. */
  ctaLabel?: string;
}

export declare function PeopleOfAction(props?: PeopleOfActionProps): JSX.Element;
