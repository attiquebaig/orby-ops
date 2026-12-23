# ORBY Ops

An operations workspace for Part 135 charter operators: flights, fleet, crew, compliance,
maintenance, money and clients in one calm view. Designed and built as a complete,
clickable product in **HTML, CSS and JavaScript**, with no framework and no build step.

A Flutter version is in progress:
[repository](https://github.com/attiquebaig/orby-ops-flutter-web) ·
[live preview](https://attiquebaig.github.io/orby-ops-flutter-web/)

![Overview](docs/overview.png)

| Schedule | Fleet |
|---|---|
| ![Schedule](docs/schedule.png) | ![Fleet](docs/fleet.png) |
| **Finance** | **Dark mode** |
| ![Finance](docs/finance.png) | ![Overview in dark mode](docs/overview-dark.png) |

<p>
  <img src="docs/phone-overview.png" alt="Overview on a phone" width="240">
  <img src="docs/phone-crew.png" alt="Crew on a phone" width="240">
  <img src="docs/phone-compliance.png" alt="Compliance on a phone" width="240">
</p>

## What it covers

| Area | Pages |
|---|---|
| Operations | Overview, Requests, Messages, Schedule, Fleet, Crew |
| Safety and maintenance | Compliance, Logbooks, Maintenance, Damage |
| Finance | Finance, Wallet, Incidentals |
| Business | Clients, Pricing, Empty legs, ORBY billing |
| Account | Sign-in, password reset, operator setup, Profile, Settings, Team and roles |
| Companion app | ORBY Crew, a phone app for pilots and flight attendants |

## Highlights

- **Problems first.** Blocked flights, duty limits and unanswered items lead every page.
- **Made for phones too.** Phones get their own layouts with sheets and a bottom bar, not a shrunken desktop.
- **Light and Dark.** Both themes are designed throughout, and the choice is remembered.
- **One design system.** Shared colours, type, cards, pills, tables and dialogs across every page.
- **Search everything.** Ctrl K finds flights, aircraft, crew, clients, invoices and settings.

## Run it

It only needs a small local web server. With Python installed:

```
git clone https://github.com/attiquebaig/orby-ops.git
cd orby-ops
python -m http.server 8800 --directory src
```

Then open http://localhost:8800. Sign in with any work email and a made-up password.

To put it online, upload the `src` folder to any static host such as Netlify or Cloudflare Pages.

## Project structure

```
src/          The site. One folder per page, each with its own index.html
  index.html  Sign-in
  assets/     css, js and img
  crew-app/   ORBY Crew
tools/        Scripts and sources that generate some of the pages
tests/        Playwright checks for desktop and phone widths
docs/         Screenshots
```

The scripts in `tools` and `tests` contain folder paths from the original workspace.
Adjust those paths before running them.

## About the data

Everything here is sample data for a fictional operator, "Example Air", on a fixed date of
Friday, November 6, 2026. There is no backend, and nothing you enter is sent anywhere.

## Credits

Product design by [attiquebaig](https://github.com/attiquebaig). Typeface: Manrope, from Google Fonts.
