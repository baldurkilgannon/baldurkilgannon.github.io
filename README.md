# Randall Newsom: portfolio

Static site for GitHub Pages. No build step.

## Files
- `index.html`: main portfolio (structure and content only)
- `observatory.html`: homelab page, linked from the lab map
- `css/base.css`: layout and the default Modern theme
- `css/fonts.css`: `@font-face` rules for the self-hosted fonts
- `css/themes/`: one file per retro theme (`system7`, `linux-tty`, `ms-dos`, `ibm-green`, `dec-amber`, `win95`, `gnome2`), plus `terminal.css` (shared by IBM Green and DEC Amber) and `shared.css`
- `css/observatory.css`: Observatory page styles
- `js/core.js`: clock, reduced-motion flag, Star motion and Scanlines toggles (load first)
- `js/content.js`: case-study data and cards
- `js/starmap.js`: the lab map
- `js/terminal.js`: hero terminal and identity switch
- `js/themes.js`: color wheel, style presets, System 7 card navigator
- `js/effects.js`: card tilt and code rain, degauss, waveform, hover boxes, name glitch, page transitions
- `js/observatory.js`: astrolabe, rotating sky, Observatory transitions
- `fonts/`: self-hosted fonts: IBM VGA 8x16 (Linux tty and MS-DOS), IBM MDA and IBM 3270 (IBM Green), Glass TTY VT220 (DEC Amber), ChiKareGo2 and FindersKeepers (System 7), W95FA (Windows 95), DejaVu Sans and Sans Mono (GNOME 2, subset to Latin characters)

The scripts share variables, so keep them in the order `index.html` lists them.

## Publish on GitHub Pages
1. Create a repo (for a user site name it `baldurkilgannon.github.io`).
2. Commit these files to the default branch.
3. Settings → Pages → Build and deployment → Deploy from a branch → `main` / root.

## Credits
IBM VGA 8x16 and IBM MDA fonts from The Ultimate Oldschool PC Font Pack by VileR, https://int10h.org/oldschool-pc-fonts/ (CC BY-SA 4.0).
Other fonts load from Google Fonts.

ChiKareGo2 (https://www.pentacom.jp/pentacom/bitfontmaker2/gallery/?id=3780) and FindersKeepers (https://www.pentacom.jp/pentacom/bitfontmaker2/gallery/?id=3809) fonts by Giles Booth, Creative Commons Attribution.
Glass TTY VT220 by Viacheslav Slavinsky, https://github.com/svofski/glasstty (Unlicense).
IBM 3270 font by Ricardo Banffy and the 3270font authors, https://github.com/rbanffy/3270font (BSD 3-Clause).
W95FA font from FontsArena.com (SIL Open Font License 1.1).
DejaVu Sans and DejaVu Sans Mono (Bitstream Vera Fonts license; DejaVu changes are public domain), https://dejavu-fonts.github.io/
