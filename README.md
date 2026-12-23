# OrchidByte Solutions & General Services

The company website of OrchidByte Solutions & General Services, a registered software company in Kano, Nigeria (CAC BN 9343571).

- Live site: https://www.orchidbyte.com.ng
- Email: info@orchidbyte.com.ng
- WhatsApp: +234 815 666 1246

The site shows OrchidByte's four live apps and turns visits into project requests:

- **SchoolSync**: school management
- **Fimrash Logistics**: same-day courier booking in Kano
- **DonSet**: airtime, data and bill payments
- **DocEase**: private PDF tools that run in the browser

## How it's built

It's a static site: plain HTML, CSS and JavaScript, with no build step and no dependencies.

| Path | What it is |
|---|---|
| `index.html` | Home: hero rail of live apps, work rows, services, the fine print, how it works, the project request form, questions |
| `projects.html` | The four apps in depth, with filters by problem |
| `privacy-policy.html`, `terms.html` | Legal pages |
| `assets/css/main.css` | The only stylesheet: tokens, light and dark themes, components |
| `assets/js/main.js` | Theme switch, menu, hero rail, filters, copy buttons, request form |
| `assets/fonts/` | Self-hosted fonts (Big Shoulders Display, Archivo, Martian Mono) with their OFL licences |
| `assets/brand/` | Logo, mark, favicons, app icons and the social share card |
| `assets/img/work/` | Screenshots of the live apps |
| `DESIGN.md` | The design system: colours, type, components, do's and don'ts |
| `PRODUCT.md` | Product facts, audience and the owner's decisions |
| `.impeccable/` | Design tooling: the DESIGN.md sidecar, surface briefs and detector config |

The look is called "Quoted Labels": cotton and black nylon, hazard stripes, riveted label plates and an orange zip-tie tag that marks the live app and the request. Read `DESIGN.md` before changing styles, so new work stays consistent.

## Run it locally

Serve the folder with any static server, then open http://localhost:8000:

```bash
python -m http.server 8000
```

The Vercel Analytics and Speed Insights scripts (`/_vercel/...`) return 404 locally. That's expected; they only load on Vercel.

## Deploy

The site is hosted on Vercel. Every push to `main` deploys to production automatically, and other branches get a preview link.

## The project request form

The form posts to [Web3Forms](https://web3forms.com). To turn email delivery on, put the access key in the hidden `access_key` input of the form in `index.html`.

While that value is empty, the form opens WhatsApp with the request written out and offers an email link instead.

`contact.php` is left over from the old PHP hosting. The site no longer uses it, because Vercel doesn't run PHP.

## Good to know

- **Theme:** light is the default. Dark follows the visitor's device until they pick one with the switch, and the choice is saved in `localStorage` under `ob_theme_v2`.
- **Screenshots:** the app screenshots are real captures, and each image carries a note on where it came from. The SchoolSync screens show its sign-in page, because the demo school has almost no data yet.
- **Honest content:** don't add testimonials, client logos or figures that can't be confirmed.
