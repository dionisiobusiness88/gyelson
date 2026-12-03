# Gyelson Hair Studio — Margao, Goa

One-page website for **Gyelson Hair Studio** (Instagram: [@gyelson_hair_studio](https://www.instagram.com/gyelson_hair_studio/)).

Built by **Dionisio Marc Ribeiro (Roll No. 26120426)**, Web Development final project, IIM Bangalore BBA DBE.

**Live:** https://dionisobusiness88.github.io/gyelson/

## Built with
- HTML5 (semantic sections + schema.org `HairSalon` data)
- Bootstrap 5.3 (navbar, tabs, modal + carousel, accordion, toast, form validation)
- Custom CSS theme (`css/styles.css`), with the dark and amber colours taken from the storefront
- Vanilla JavaScript (`js/app.js`)
- Hosted on GitHub Pages

## Sections
Hero · Studio · Services (tabs) · Lookbook (filter + full-screen carousel) · First visit steps · Reviews/Instagram · Booking form · Visit (map) · FAQ

## Booking form
The form checks the details and builds a ready-to-send booking message.
- **Now:** it copies the message and opens the studio's Instagram chat.
- **Later:** put the studio's WhatsApp number in `js/app.js`, e.g. `whatsapp: "919876543210"`. The form will then open WhatsApp with the message filled in, and a "Call / WhatsApp" line appears under Visit.

## Photos
`assets/img/` holds the studio's photos (storefront, lounge and four client looks), compressed to WebP.
