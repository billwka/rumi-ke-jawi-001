# Design Brief

## Direction

Focused Clarity — A minimal, purposeful interface for Rumi-to-Jawi text transliteration that prioritizes content legibility and efficient rule management.

## Tone

Efficient and trustworthy. The interface should feel fast and clear without decoration, emphasizing the transliteration tool's functionality over aesthetics.

## Differentiation

Side-by-side input/output comparison with a distinct rule editor section below, letting users see transliteration results in real-time while managing custom conversion rules.

## Color Palette

| Token      | OKLCH          | Role                                    |
| ---------- | -------------- | --------------------------------------- |
| background | 0.98 0.008 230 | Cool off-white, reduces eye strain      |
| foreground | 0.18 0.015 230 | Deep blue-grey, high contrast           |
| card       | 1.0 0.004 230  | Pure white for input/output areas       |
| primary    | 0.42 0.14 240  | Deep ocean blue, main actions & focus   |
| accent     | 0.6 0.15 170   | Teal, highlights, success states, rules |
| muted      | 0.94 0.01 230  | Light grey, secondary backgrounds       |

## Typography

- Display: Space Grotesk — geometric, tech-forward, hierarchy & headings
- Body: DM Sans — neutral, highly readable, all UI labels and body text
- Scale: title-lg (text-2xl bold), title-md (text-xl bold), label-sm (xs uppercase), body (base/lg)

## Elevation & Depth

No shadows; elevation through color layers and subtle 1px borders. Light backgrounds for input/output cards create visual hierarchy without depth effects.

## Structural Zones

| Zone      | Background           | Border                | Notes                                      |
| --------- | -------------------- | --------------------- | ------------------------------------------ |
| Header    | bg-background        | border-b (subtle)     | Title and description, minimal treatment   |
| Content   | bg-background        | —                     | Two-column layout: textarea + output       |
| Rules     | bg-muted/30          | border-t (subtle)     | Card-based rule list with add/edit actions |
| Footer    | bg-background        | border-t (subtle)     | Optional footer or empty space             |

## Spacing & Rhythm

Spacious layout with consistent 16/24px gaps between sections. Input/output textareas use 12px internal padding. Rules list uses 8px compact spacing for items.

## Component Patterns

- Buttons: primary (ocean blue) for actions, accent (teal) for copy/success, secondary (grey) for cancel
- Cards: 8px rounded corners, 1px border on input/output, no shadow
- Badges/Pills: teal accent background with small text, 6px padding
- Textareas: light border, focused state uses primary ring (no shadow)

## Motion

- Entrance: fade-in on load (200ms)
- Hover: subtle text-opacity change on buttons, no color shift
- Copy feedback: brief teal highlight pulse, 300ms total

## Constraints

- Avoid gradients or decorative backgrounds
- No drop shadows or blurs (elevation via color only)
- Consistent 8px border-radius across all rounded elements
- Use semantic OKLCH tokens for all colors, never raw hex
- All text input surfaces must use card background color for clarity

## Signature Detail

Real-time character counter under input (grey text) + instant copy-to-clipboard button with teal feedback, making the transliteration workflow fast and satisfying.
