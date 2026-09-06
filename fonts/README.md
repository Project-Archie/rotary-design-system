# fonts/

Drop licensed webfont files here. None ship with this system.

## Current state: no licensed fonts

The Brand Center publishes five fonts and **no weights**. Primary, for
headlines and navigation labels: Frutiger (licensed), Open Sans, Arial.
Secondary, for body text, secondary headlines, and captions: Sentinel
(licensed), Georgia. The free options may be used whenever the licensed
options are unavailable or cost-prohibitive.

This system holds no license for Frutiger or Sentinel, so it runs entirely
on free faces:

| Role | Licensed target | What renders now |
| --- | --- | --- |
| Display / headline | Frutiger | Open Sans ExtraBold (800), full width |
| Sub-heads, body, UI | Frutiger | Open Sans |
| Secondary serif | Sentinel | Georgia |

`--font-serif` points at **Georgia** directly. There is no Sentinel license
for this project, so the token does not name a font that will never load.

The Open Sans 800 display treatment is this system's house style. No weight,
condensed face, or casing rule is published on the Brand Center.

## If a license is acquired later

Licensing inquiries and purchase of the licensed faces route through
graphics@rotary.org.

### Sentinel (Hoefler & Co.)

Add the files here, then prepend the family to `--font-serif` in
`colors_and_type.css` and add:

```css
@font-face { font-family:'Sentinel'; src:url('fonts/Sentinel-Book.woff2') format('woff2'); font-weight:400; font-style:normal; font-display:swap }
@font-face { font-family:'Sentinel'; src:url('fonts/Sentinel-BookItalic.woff2') format('woff2'); font-weight:400; font-style:italic; font-display:swap }
@font-face { font-family:'Sentinel'; src:url('fonts/Sentinel-Semibold.woff2') format('woff2'); font-weight:600; font-style:normal; font-display:swap }
```

Italic is the weight this system leans on most: pullquotes and captions are
both set in serif italic.

### Frutiger (Adobe)

`--font-headline` and `--font-sans` already list `'Frutiger LT Std'` behind
Open Sans. Move it to the front of both tokens and add matching `@font-face`
rules.
