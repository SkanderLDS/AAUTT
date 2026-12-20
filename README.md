# AAUTT

AAUTT stands for Afro-Arab Union for Tourism and Travel. This repository holds its showcase website: an interactive globe and country pages for 22 Arab nations, with history, places, culture, films and a personal journey builder. The site is bilingual (English and Arabic, with full right-to-left support) and runs from a single static HTML file, with no backend and no database.

## What visitors can do

- Spin the globe and tap a country's flag to open its page
- Read each country's overview, history, places and culture, under a banner photo of what the country is known for
- Watch a silent montage of Giza, Sidi Bou Said, Wadi Rum and Marrakech behind the headline (with a pause button)
- Browse eight tourism types (cultural, religious, archaeological, desert, coastal, nature, modern cities, souqs and crafts), each with a looping clip, featured places and the countries that offer it
- Watch rare archive film from 1897 to 1960 in "Memory of civilisations"
- Watch films for every country
- Build a personal journey
- Search, and switch between English and Arabic at any time

## Build

Python 3 is the only requirement.

```
python build.py
```

This writes `dist/index.html` with the styles, scripts, data, flags and map inlined, and copies `assets/media/` to `dist/media/`. The clips and posters stay separate files because video cannot be inlined, so publish the whole `dist/` folder, not just `index.html`.

Films only play when the page is served over http(s); opened from disk, YouTube shows Error 153. Place photos are fetched from Wikipedia at runtime, so they need an internet connection. The local clips in `dist/media/` also work from disk.

Visitors who ask their device for reduced motion, or who have a data saver on, get still posters instead of autoplaying video.

## Layout

| Path | What it holds |
|---|---|
| `src/template.html` | page shell, styles, security policy, nav and footer |
| `src/app.js` | English and Arabic strings, country panel, globe, photo loading, journey builder |
| `src/data_heroes.js` | the 22 banner images (`H`) and their credits (`HC`) |
| `src/data0.js` to `data5.js` | country data, regions and the show reel |
| `src/data_types.js` | the eight tourism types (text, countries, featured places), clip credits and the archive films |
| `assets/` | circle flags, d3-geo and the world map data |
| `assets/media/` | hero montage, tourism-type loops and archive excerpts, with posters |
| `media-catalog/` | licence-checked banner and clip candidates for all 22 countries (links and metadata only), plus `APPLIED.md` listing what is live |
| `dist/` | the built site |

## Media and credits

- **Banners:** every country banner is a Wikimedia Commons photo under CC BY or CC BY-SA. The author and licence appear on each country page and in the footer. If you swap a banner, change `H` and `HC` together.
- **Place photos:** fetched from Wikipedia at runtime.
- **Films:** YouTube videos, loaded only when clicked, through the youtube-nocookie player.
- **Hero montage and tourism-type loops:** stock clips from Pexels and Pixabay (both licences allow free use and modification without attribution; the creators are credited anyway) plus one Wikimedia Commons photograph (CC BY-SA 3.0) panned for the Sidi Bou Said shot. All clips were re-encoded silent with one shared warm colour grade: the montage at 1280 px wide (and a 640 px version for phones), the loops at 960 px.
- **Archive films:** six short excerpts, silent and left as they survive, from Wikimedia Commons and the Internet Archive (public domain or CC0). The source record and licence are shown on each card.
- **Credits:** every clip, photograph and archive film is listed in the footer under "Credits and sources". `assets/media/` clips are credited in `src/data_types.js`; keep the two together.
- **Licences:** YouTube and Internet Archive licences in `media-catalog/` are the ones the uploaders declared. Check each clip before using it.

## Status

- Figures for the 12 Asian-Arab countries are approximate (marked with ≈) and should be verified before launch.
- The Egypt 1927 film is marked public domain in the Internet Archive record only; confirm its status before launch.
