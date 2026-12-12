# Mohammed Iqbal Plumbing & Sanitary Repairs

<span lang="ar" dir="rtl">محمد اقبال لاصلاح التمديدات و التركيبات الصحية</span>

## Brand idea

The site helps people in Al Rawda 3, Ajman describe a problem with a fitting, find the right service and arrange a visit. It uses the details people see at home, from a tap above a basin to the joints and valves below it. Plain instructions sit beside close views of the fittings.

The square frames and speckled bands draw on terrazzo floors. A small pressure gauge appears in the header, favicon and image frames. A dashed blue line connects the stages of a repair.

## Palette

| CSS token | Colour | Hex | Use |
|---|---|---|---|
| `--stone` | Terrazzo white | #F5F2EB | Page background and text over olive |
| `--sand` | Sandstone | #ECE3D2 | Image frames, service cards and menu contact strip |
| `--pale` | Pale olive | #E6E8D8 | Services, included details and footer |
| `--olive` | Deep olive | #2F3B1F | Menu, closing section, floating WhatsApp action and browser theme |
| `--blue` | Water blue | #3E8EC7 | Decorative line, chips and gauge needles |
| `--chip` | Chip grey | #B9B2A2 | Decorative chips and hairlines |
| `--ink` | Olive ink | #2B361C | Headings, body text and links |
| `--deep` | Deep water | #1E5A8A | Secondary accent |
| `--soft` | Soft ink | #4D4A3E | Image captions |

### Contrast

| Text colour | terrazzo white #F5F2EB | sandstone #ECE3D2 | pale olive #E6E8D8 |
|---|---:|---:|---:|
| olive ink #2B361C | 11.40 | 10.01 | 10.26 |
| deep water #1E5A8A | 6.51 | 5.71 | 5.86 |
| soft ink #4D4A3E | 7.94 | 6.97 | 7.15 |

Terrazzo white on deep olive has a contrast ratio of 10.63:1. The lowest pair in the table is deep water on sandstone at 5.71:1. The decorative blue and grey are reserved for detail. Run `python3 qa/contrast.py` to check the palette against `site.css`.

## Typography and names

- Bitter at weight 600 sets the headings, menu links and step numbers. Overpass at weight 400 sets the body text and controls.
- Use the full name **Mohammed Iqbal Plumbing & Sanitary Repairs**. The header and existing short references use **Mohammed Iqbal**.
- The Arabic name uses the self-hosted Noto Naskh Arabic subset in `fonts/arabic.woff2`. Keep the spelling, joined letters, `lang="ar"` and `dir="rtl"` in the Home hero, menu, footer and Contact details.
- The Home hero uses all three fonts. Contact also shows the Arabic name in the first viewport on taller phones. All other pages use Bitter and Overpass above the fold.

## Layout and interaction

- **Hero** — Full-bleed photography fills 100svh on Home and desktop. Inner pages use 76svh on phones with a 520px minimum. A tight bottom gradient backs the text and a short fade sits behind the fixed header. The central photograph keeps its original brightness. Only Home includes the quiet “Our story” link. The header becomes solid after the hero.
- **Menu** — The upper deep olive section contains a two-column grid of links. The sandstone strip below carries the Arabic name, Call and WhatsApp. The dialog contains keyboard focus and returns it to Menu when closed. Escape closes the dialog. Reduced motion replaces the sliding panels with a brief fade.
- **Section edges** — A 14px speckled strip sits between two fine rules. Small sandstone, blue and grey chips repeat every 120px.
- **Image frames** — Square photographs sit in a 10px sandstone border. A small circular gauge overlaps the top right corner.
- **Services** — The largest card introduces plumbing and sanitary repairs. The other two show electrical work and water pumps. Cards stack on phones and each whole card is a link.
- **Process** — The repair steps use 4:5 photographs, alternating sides on desktop and leading the text on mobile. Each number sits on a 52×44px olive rectangle with a blue chip. The gauge needle moves as the step enters view, unless reduced motion is enabled.
- **Contact and footer** — A deep olive band groups WhatsApp, the phone number, the address, Maps and a reviews link. The floating action appears after the hero and hides while the primary WhatsApp link is visible. The pale olive footer carries the English and Arabic names, navigation, area and phone.
- **Missing pages** — The error page uses the same header, menu, contact band and footer. Its text sits directly on the stone background, with links to Home, Services and Contact.

Use `qa/hero-contrast.mjs` and `qa/hero-brightness.mjs` to verify the photographs and overlays at widths from 360px to 1920px.

## Service pages

| # | Page label | File | Image slot | Source |
|---|---|---|---|---|
| 1 | Plumbing & sanitary repairs | services/plumbing-sanitary.html | svc-plumbing | trade name + category plumber |
| 2 | Electrical work | services/electrical-work.html | svc-electrical | category electrician |
| 3 | Water pumps | services/water-pumps.html | svc-pumps | category pump supplier |

Electrical work and water pumps reflect listing categories and still need owner confirmation. The site describes what visitors can report and how to arrange a visit. Images are style inspiration and do not represent completed client jobs.

## Contact details

The Contact page gives Munah Street, Al Rawda 3, Ajman. Other pages use Al Rawda 3, Ajman. The phone is **055 838 6461**. The owner still needs to confirm WhatsApp on this number. The Google rating was not read live, so the closing link says “Read our reviews on Google” without a number.

Use the [existing Maps listing](https://www.google.com/maps/search/?api=1&query=Mohammed%20Iqbal%20Plumbing%20Ajman&query_place_id=ChIJb6ajuEhZXz4Re7y2zHXByag) for the location and reviews. The place ID distinguishes this listing from other results for the same personal name.

## Awwwards design references

These notes describe the ideas drawn from the Awwwards listings.

| Reference | Application |
|---|---|
| [Allgood Plumbing & Electric](https://www.awwwards.com/sites/allgood-plumbing-electric) | Present plumbing and electrical services side by side. |
| [Big Blue Plumbing](https://www.awwwards.com/sites/big-blue-plumbing) | Keep the route from a problem to a call or message short. |
| [Veolia - Water](https://www.awwwards.com/sites/veolia-water) | Carry a single line through the sequence of repair steps. |

## 21st.dev design references

The components informed the design. All implementation code was written for this site. [SECTIONS.md](SECTIONS.md) maps these references to individual sections.

| Section | Awwwards reference | 21st.dev component | URL | Implementation |
|---|---|---|---|---|
| Header + floor-plan menu | Allgood Plumbing & Electric | @ishamsu curved-menu (Curved Menu, redrawn as a split full-screen tile grid with square grout lines, no curves) | https://21st.dev/@ishamsu/components/curved-menu | design followed, coded fresh |
| Home hero (full-bleed photo, no box) | Big Blue Plumbing | @felipemenezes098 hero-02 (Hero 02, with the title directly over the photograph) | https://21st.dev/@felipemenezes098/components/hero-02 | design followed, coded fresh |
| Section edges (terrazzo strip) | Veolia - Water | @shadcnspace separator-03 (Separator 03, as a chip band between hairlines, no text) | https://21st.dev/@shadcnspace/components/separator-03 | design followed, coded fresh |
| Brand story / About | Allgood Plumbing & Electric | @clevision shadcn-studio-about-us-page-29 (About Us Page 29, text and images) | https://21st.dev/@clevision/components/shadcn-studio-about-us-page-29 | design followed, coded fresh |
| Services grid (home + index) | Allgood Plumbing & Electric | @designali-in bento-grid (Bento Grid, one tall + two stacked cards) | https://21st.dev/@designali-in/components/bento-grid | design followed, coded fresh |
| How a job works / service steps (flow line) | Veolia - Water | @floodesign process-stepper-line-art (Process Stepper Line Art, as a static dashed flow line) | https://21st.dev/@floodesign/components/process-stepper-line-art | design followed, coded fresh |
| What’s included | Big Blue Plumbing | @lavikatiyar feature-grid (Feature Grid, no icons) | https://21st.dev/@lavikatiyar/components/feature-grid | design followed, coded fresh |
| Parts-in-place row | Veolia - Water | @bundui carousel4 (Carousel 4, adapted as a static image grid) | https://21st.dev/@bundui/components/carousel4 | design followed, coded fresh |
| Describe the problem / who it's for | Big Blue Plumbing | @shadcnspace item-02 (Item 02, as a static list) | https://21st.dev/@shadcnspace/components/item-02 | design followed, coded fresh |
| Job notes gallery | Allgood Plumbing & Electric | @ayushmxxn masonry-lightbox (Masonry Lightbox, static, no lightbox) | https://21st.dev/@ayushmxxn/components/masonry-lightbox | design followed, coded fresh |
| FAQ & booking | Big Blue Plumbing | @keshon accordion (Accordion, calm version) | https://21st.dev/@keshon/components/accordion | design followed, coded fresh |
| Closing + contact | Big Blue Plumbing | @shadcnblockscom cta-4 (CTA 4) | https://21st.dev/@shadcnblockscom/components/cta-4 | design followed, coded fresh |
| Footer | Allgood Plumbing & Electric | @meschacirung footer-2 (Footer 2) | https://21st.dev/@meschacirung/components/footer-2 | design followed, coded fresh |
| Floating WhatsApp | Veolia - Water | @ln-dev7 floating-button (Floating Button, single action, a plain link) | https://21st.dev/@ln-dev7/components/floating-button | design followed, coded fresh |
