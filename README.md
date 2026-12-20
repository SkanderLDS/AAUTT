# AAUTT

AAUTT stands for Afro-Arab Union for Tourism and Travel. This repository holds its showcase website: an interactive globe and country pages for 22 Arab nations, with history, places, culture, films and a personal journey builder. The site is bilingual (English and Arabic, with full right-to-left support) and runs from a single static HTML file, with no backend and no database.

## What visitors can do

- Spin the globe and tap a country's flag to open its page
- Read each country's overview, history, places and culture, under a banner photo of what the country is known for
- Watch films for every country
- Browse travel themes and build a personal journey
- Search, and switch between English and Arabic at any time

## Build

Python 3 is the only requirement.

```
python build.py
```

This writes `dist/index.html` with the styles, scripts, data, flags and map inlined. Open it directly or serve the `dist/` folder.

Films only play when the page is served over http(s); opened from disk, YouTube shows Error 153. Place photos are fetched from Wikipedia at runtime, so they need an internet connection.

## Layout

| Path | What it holds |
|---|---|
| `src/template.html` | page shell, styles, security policy, nav and footer |
| `src/app.js` | English and Arabic strings, country panel, globe, photo loading, journey builder |
| `src/data_heroes.js` | the 22 banner images (`H`) and their credits (`HC`) |
| `src/data0.js` to `data5.js` | country data, regions, themes and the show reel |
| `assets/` | circle flags, d3-geo and the world map data |
| `media-catalog/` | licence-checked banner and clip candidates for all 22 countries (links and metadata only), plus `APPLIED.md` listing what is live |
| `dist/` | the built site |

## Media and credits

- **Banners:** every country banner is a Wikimedia Commons photo under CC BY or CC BY-SA. The author and licence appear on each country page and in the footer. If you swap a banner, change `H` and `HC` together.
- **Place photos:** fetched from Wikipedia at runtime.
- **Films:** YouTube videos, loaded only when clicked, through the youtube-nocookie player.
- **Licences:** YouTube and Internet Archive licences in `media-catalog/` are the ones the uploaders declared. Check each clip before using it.

## Status

- Figures for the 12 Asian-Arab countries are approximate (marked with ≈) and should be verified before launch.
- Not built yet: a hero video and a "Memory of civilisations" archive section.
