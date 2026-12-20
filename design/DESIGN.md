# Sulaf design

One design for Sulaf. Light and dark both come from [Fabrickit](https://fabrickit.org/), and
the component rules from the Sulaf UI blueprint. See it in [preview.html](preview.html).

**In short: one woven material, white or charcoal. Round corners, quiet text, hairlines only
around site cards, and motion that answers the user.**

## Two layers

| Layer | Covers                         | May change                                     |
| ----- | ------------------------------ | ---------------------------------------------- |
| Item  | Registry items and their demos | Nothing. Semantic tokens and shadcn as shipped |
| Site  | The docs site and landing page | Fonts, card outlines, hero dots, CTA shape     |

Items install into other people's apps, so they must look right in any theme. The Fabrickit
character lives in the tokens and in the site layer.

## Character

|         | Light                      | Dark                                  |
| ------- | -------------------------- | ------------------------------------- |
| Canvas  | Pure white                 | Deep charcoal `#0C0C0C`               |
| Ink     | Near black `#222222`       | Soft grey `#E0E0E0`, never pure white |
| Depth   | Hairline around site cards | 1px inner highlight on site cards     |
| Primary | Near black with white text | Light grey with near black text       |
| Accent  | Sulaf green, rare          | Sulaf green, rare                     |

## Color

Neutrals are achromatic. The one hue is the green of the logo (`--brand`). Use it for links
and highlights only, never a status and never a large fill.

| Token                     | Light                      | Dark      | Use                                 |
| ------------------------- | -------------------------- | --------- | ----------------------------------- |
| `--background`            | `#FFFFFF`                  | `#0C0C0C` | Page                                |
| `--foreground`            | `#222222`                  | `#E0E0E0` | Text                                |
| `--card`                  | `#FFFFFF`                  | `#111111` | Card                                |
| `--popover`               | `#FFFFFF`                  | `#151515` | Popover, menu, dialog, floating bar |
| `--primary`               | `#222222`                  | `#E0E0E0` | Main action                         |
| `--primary-foreground`    | `#FFFFFF`                  | `#111111` |                                     |
| `--secondary`, `--accent` | `#EFEFEF`                  | `#222222` | Hover, secondary button             |
| `--muted`                 | `#EFEFEF`                  | `#222222` | Surfaces                            |
| `--muted-foreground`      | `#696969`                  | `#919191` | Meta, hints                         |
| `--border`, `--input`     | `#EBEBEB`                  | `#252525` | Fields, tables, floating things     |
| `--ring`                  | `#8E8E8E`                  | `#8E8E8E` | Focus                               |
| `--destructive`           | `#C8161D`                  | `#FF7A7A` | Problems                            |
| `--success`               | `#157A4A`                  | `#5FD39A` | With an icon and a word             |
| `--warning`               | `#8F5B00`                  | `#E8B04A` | With an icon and a word             |
| `--brand`                 | `oklch(0.702 0.132 160.5)` | same      | Accent fill, dark text on it        |
| `--brand-text`            | `#0F7A55`                  | `#45BE8B` | Green text and links                |

Every text color above is at least 4.5:1 on the page and on `bg-muted`.

`bg-muted/40` resolves to `#F9F9F9` and `#151515`. `bg-muted/60` resolves to `#F5F5F5` and
`#191919`.

## Type

| Role    | Font       | Size                                | Weight | Tracking | Layer |
| ------- | ---------- | ----------------------------------- | ------ | -------- | ----- |
| Display | Geist      | `clamp(2.25rem, 6vw, 3.5rem)`, 1.02 | 500    | -0.03em  | Site  |
| Title   | Geist      | 36px, 1.08                          | 500    | -0.03em  | Site  |
| Heading | Geist      | 18px                                | 500    | -0.01em  | Site  |
| Lead    | Geist      | 18px, 1.55                          | 400    | 0        | Site  |
| Body    | Geist      | 14px, 1.55                          | 400    | 0        | Both  |
| Meta    | Geist      | 12px                                | 400    | 0        | Both  |
| Code    | Geist Mono | 13px, 1.7                           | 400    | 0        | Both  |

The lead is `muted-foreground`, with its key words in `foreground`.

Items set no font family. They inherit the app's font. Numbers that change are `tabular-nums`.

## Shape

`--radius` is `0.625rem`.

| Thing                       | Radius              |
| --------------------------- | ------------------- |
| shadcn control, field       | As shipped          |
| Row, group, drop area, tile | `rounded-xl` (14px) |
| Chip                        | `rounded-full`      |
| Site card, showcase frame   | 28px                |
| Site CTA and nav button     | 14px                |
| Site badge                  | 10px                |

A shape inside a rounded shape uses the outer radius minus the padding.

## Depth

- In-flow content has no border and no drop shadow. A fill and space separate it. Site cards
  are the one exception: they are outlined, not filled.
- Site cards: in light, `border` in `--border`. In dark, no border, `bg-card`, and
  `box-shadow: var(--edge)`, which is `inset 0 0 1.5px rgb(255 255 255 / 0.08)`.
- Floating things use `border bg-popover shadow-lg`.
- A raised tile on a filled area uses `bg-background shadow-xs dark:bg-accent`.

## Space

A 4px grid. In items: `gap-1` between rows, `gap-2` between parts, `gap-3` inside a row, `p-2`
around rows and panels, `px-6 py-10` in a large empty area. On the site: 24px page padding,
96px between sections (64px on a phone), 1152px container.

## Components

Item rules (which surface, which button variant, states, parts) stay in the
[UI blueprint](../skills/3-ui/references/ui-blueprint.md), and item motion in
[motion craft](../skills/4-animation/references/motion-craft.md#sulaf-lists-and-dragging).
They already use these tokens, so they need no change.

Site layer only:

- **Primary CTA**: 42px, 14px radius, `bg-primary`, 14px medium. One in the hero.
- **Secondary CTA**: the same shape, `bg-muted/60 hover:bg-muted`, no border.
- **Card**: 28px radius, `bg-card`, outline as in Depth, 12px padding. Two in a row, 16px gap.
- **Badge**: 10px radius, `bg-muted`, 12px. Grey text, with the key words in `foreground`.
- **Statement**: 36px at 1.2 (24px on a phone), 500. One large paragraph on a page.
- **Landing footer**: page background, the wordmark as a 1px outline at 15% `foreground` behind
  the content. Never a green fill.
- **Tour highlight**: the panel in use gets a 2px outline in `foreground` at 35%.
- **Showcase frame**: may run to the inline-end edge of the window, square there, no end border.
- **Nav**: 64px, transparent, links in `muted-foreground` that turn `foreground` on hover. On the
  landing page it spans the window while the content keeps its container, and the layout button
  can line it up with the container.
- **Green on the landing page**: links, the install command's item name, the name of the card or
  link under the pointer, the beam of the badge and the crest of a hero wave. Nowhere larger.
- **Badge beam**: the hero badge may carry a `BorderBeam` in `--brand`, 1px, 6s a turn.
- **Hero dots**: a 5px grid of 1px dots behind the hero, from one edge of the window to the
  other, faded out at the top and bottom. Both themes.

## Derived tokens

For the docs site, where the table above says nothing. `apps/docs/app/assets/css/main.css` holds them.

| Token                 | Light                      | Dark                     |
| --------------------- | -------------------------- | ------------------------ |
| `--sidebar`           | `#FFFFFF`                  | `#111111`                |
| `--sidebar-*`         | As the matching main token | The same                 |
| `--chart-1` to `-5`   | `#222222` to `#D1D1D1`     | `#E0E0E0` to `#3D3D3D`   |
| `--surface`, `--code` | `#F9F9F9`                  | `#151515`                |
| `--code-highlight`    | `#EFEFEF`                  | `#222222`                |
| `--code-number`       | `--muted-foreground`       | The same                 |
| `--selection`         | `--primary` pair           | The same                 |
| `--dot` (hero dots)   | `rgb(0 0 0 / 0.09)`        | `rgb(255 255 255 / 0.1)` |

Charts are a grey ramp, so green stays rare.

## Motion

- Press: `scale(0.97)`, 120ms.
- Hover: color only, 150ms.
- Enter: `translate-y-2` and fade, 200ms ease out. Leave: 140ms.
- Reduced motion removes movement and keeps the fades.

The blueprint and `motion-craft.md` hold the full table.

### Site layer

The rules above are for answering the user. Landing pages may also do this. Under reduced motion
none of it moves.

- **Entrances** may run longer than 200ms: headline 900ms with a 45ms stagger between words.
- **Hero dots** may give under a mouse pointer on a spring (ω 7, ζ 0.75, at most 22px). The loop
  stops when the dots are flat.
- **Hero waves**: a click or tap on the bare hero sends one ring out through the dots, 520px/s,
  pushing them at most 9px and fading over 1.4s, its crest tinted `--brand`. Holding the button presses into the dots and widens the drag, up to
  2.6 times after about 1s. The release sends a ring that much wider, taller and further, with
  larger dots on its crest, at the same speed.
- **Self-playing demos** start when visible, pause off screen or in a hidden tab, never move
  focus, and replay from the start when they end. The first pointer or key input inside one stops
  it until it has left the screen. They have no play button.
- **Long moves in a demo**: 520ms, `cubic-bezier(0.22, 1, 0.36, 1)`.
- **Scroll-led explanations**: a sticky figure may change as sections pass, with transforms and
  opacity over at most 700ms. The page never takes over scrolling. Small screens get the same
  content laid flat.

## Do and don't

Do:

- Let space and fill do the separating inside items.
- Keep one primary action in a view.
- Keep green rare.

Don't:

- Use pure white text in dark mode.
- Add a color gradient. The hero dots are the only texture.
- Restyle a shadcn control inside a registry item.
- Show state with color alone.

## Theme CSS

```css
:root {
  --radius: 0.625rem;
  --edge: none;
  --background: #ffffff;
  --foreground: #222222;
  --card: #ffffff;
  --card-foreground: #222222;
  --popover: #ffffff;
  --popover-foreground: #222222;
  --primary: #222222;
  --primary-foreground: #ffffff;
  --secondary: #efefef;
  --secondary-foreground: #222222;
  --muted: #efefef;
  --muted-foreground: #696969;
  --accent: #efefef;
  --accent-foreground: #222222;
  --destructive: #c8161d;
  --success: #157a4a;
  --warning: #8f5b00;
  --border: #ebebeb;
  --input: #ebebeb;
  --ring: #8e8e8e;
  --brand: oklch(0.702 0.132 160.5);
  --brand-foreground: oklch(0.145 0 0);
  --brand-text: #0f7a55;
}

.dark {
  --edge: inset 0 0 1.5px rgb(255 255 255 / 0.08);
  --background: #0c0c0c;
  --foreground: #e0e0e0;
  --card: #111111;
  --card-foreground: #e0e0e0;
  --popover: #151515;
  --popover-foreground: #e0e0e0;
  --primary: #e0e0e0;
  --primary-foreground: #111111;
  --secondary: #222222;
  --secondary-foreground: #e0e0e0;
  --muted: #222222;
  --muted-foreground: #919191;
  --accent: #222222;
  --accent-foreground: #e0e0e0;
  --destructive: #ff7a7a;
  --success: #5fd39a;
  --warning: #e8b04a;
  --border: #252525;
  --input: #252525;
  --ring: #8e8e8e;
  --brand-text: #45be8b;
}
```
