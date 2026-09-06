# Changelog

All notable changes to the Rotary Design System.

## [0.2.0] - 2026-09-06

Grounding pass against the Rotary Brand Center as captured 2026-09-05. The
system was originally built from the 2014 and 2019 guidelines; this release
replaces those with the current published standard and removes everything
that could not be redistributed.

### Changed

- **Colors.** All 26 tokens now carry Brand Center values. Sixteen hexes
  changed: Azure to `#0067c8`, Sky Blue to `#00a2e0`, Cranberry to
  `#d41367`, Violet to `#901f93`, Turquoise to `#00adbb`, and all ten
  grays. The focus ring derives from the new Azure.
- **Palette structure.** The palette is documented as one flat list of 26
  colors, which is what the Brand Center publishes. The leadership,
  secondary, pastel, and neutral tiers are relabeled throughout as this
  system's house structure, not a Rotary rule.
- **Typography.** The five published fonts (Frutiger, Open Sans, Arial;
  Sentinel, Georgia) replace the earlier condensed-face account. No weight
  list, condensed face, or all-caps rule is published by Rotary, so the
  Open Sans 800 caps display treatment is now labeled house style
  everywhere it appears, including in the stylesheet comments and the UI
  kit notes.
- **Logo handling.** Header and Footer reserve a labeled logo zone instead
  of embedding a mark, with a new optional `logoSrc` prop that places an
  official Brand Center file unaltered. The three brand logo preview cards,
  the header preview card, and the thumbnail were rebuilt the same way.
- **Logo rules.** Clear space is the height of the capital "R" (capital "I"
  for Interact). The signature cannot be altered in any way, and colors are
  used in their pure forms, never altered nor screened. Club, district, and
  zone material uses the customized logo, never the bare Masterbrand
  Signature. Simplified is recommended below 1.25 cm (0.5 in). A lockup
  carries exactly one entity.
- **Areas of focus.** Seven areas, with the seventh named "Environment".
  Each medallion now takes its official color in the fixed published order,
  replacing the uniform gold treatment. Lucide icons are labeled as
  placeholders for the official Brand Center icons, which cannot be
  altered.
- **Voice.** House-style rules (Oxford comma, number style, no emoji) are
  labeled as house style rather than presented as Rotary rules.

### Added

- `design-system-spec.json`, the import manifest.
- `tokens.json`, the palette and scales in W3C Design Tokens format.
- `CHANGELOG.md` and `LICENSE-NOTE.md`.
- Areas of focus aliases `--aof-1` through `--aof-7` in the fixed order.
- Cardinal `#e02927`, Grass `#009739`, and Stone `#9ba4b4` tokens and
  swatches.
- The presidential message section: "Create Lasting Impact" for 2026-27,
  which replaces club and district themes and rolls over 1 July 2027.
- A photo release note: every visible person, including anyone in the
  background, needs a signed written release.

### Removed

- All bundled Rotary logo files and the two directories that held them and
  the bundled Rotary PDFs. Rotary marks are trademarks, and the RI AI
  Guidelines for Members (February 2026), Section 7, bar uploading Rotary
  logos into AI tools. The RI publications were never ours to redistribute.
- The claim that this system ships Rotary's logos.
- The transparent-wheel-over-photography permission, which contradicts the
  published rule.
- The `--rotary-mist` token, retired in favor of `--rotary-stone`.
- Em dashes throughout, per the house rule shared with the other Rotary
  skills in this family.
- The duplicate legacy `@dsCard` marker carried on line 3 of most preview
  cards.

## [0.1.0] - 2026-08-31

Original build. Tokens, six React components with prop contracts and
preview cards, a marketing UI kit, and preview cards for colors, type,
spacing, and brand. Built from the 2014 and 2019 Rotary guidelines.
