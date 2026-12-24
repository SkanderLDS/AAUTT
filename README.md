# AAUTT

AAUTT stands for Afro-Arab Union for Tourism and Travel. This repository holds its showcase website: an interactive globe and country pages for 22 Arab nations, with history, places, culture, films and a personal journey builder. The site is bilingual (English and Arabic, with full right-to-left support) and runs from a single static HTML file, with no backend and no database.

## What visitors can do

- Spin the globe and tap a country's flag to open its page
- Read each country's overview, history, places and culture, under a banner photo of what the country is known for
- Watch a silent montage of Giza, Sidi Bou Said, Wadi Rum and Marrakech behind the headline (with a pause button)
- Browse seven tourism types (cultural, religious, archaeological, desert, coastal, nature, cities and souqs), each with a looping clip, featured places and the countries that offer it
- On every country page, open the Tourism tab: an introduction to each type that applies there, several places per type (each with a headline, a description in English and Arabic, a photo gallery, a map link and a link to read more) and hand-picked 4K travel clips where free footage exists
- Watch films for every country
- Build a personal journey
- Search, and switch between English and Arabic at any time

## Build

Python 3 is the only requirement.

```
python build.py
```

This writes `dist/index.html` with the styles, scripts, data, flags and map inlined, and copies `assets/media/` to `dist/media/`. Each country's tourism content is written to `dist/data/` and loaded only when that country's page is opened. The clips and posters stay separate files because video cannot be inlined, so publish the whole `dist/` folder, not just `index.html`.

Films only play when the page is served over http(s); opened from disk, YouTube shows Error 153. Place photos are fetched from Wikipedia at runtime, so they need an internet connection. The local clips in `dist/media/` also work from disk.

Visitors who ask their device for reduced motion, or who have a data saver on, get still posters instead of autoplaying video.

## Layout

| Path | What it holds |
|---|---|
| `src/template.html` | page shell, styles, security policy, nav and footer |
| `src/app.js` | English and Arabic strings, country panel, globe, photo loading, journey builder |
| `src/data_heroes.js` | the 22 banner images (`H`) and their credits (`HC`) |
| `src/data0.js` to `data5.js` | country data, regions and the show reel |
| `src/data_types.js` | the seven tourism types (text, countries, featured places) and clip credits |
| `src/tourism/` | one file per country: tourism introductions, places, descriptions, photos and clips with their credits |
| `tools/` | the site list and the two scripts that collect and write `src/tourism/` |
| `assets/` | circle flags, d3-geo and the world map data |
| `assets/media/` | hero montage and tourism-type loops, with posters |
| `media-catalog/` | licence-checked banner and clip candidates for all 22 countries (links and metadata only), plus `APPLIED.md` listing what is live |
| `dist/` | the built site |

## Media and credits

- **Banners:** every country banner is a Wikimedia Commons photo under CC BY or CC BY-SA. The author and licence appear on each country page and in the footer. If you swap a banner, change `H` and `HC` together.
- **Place photos:** fetched from Wikipedia at runtime.
- **Films:** YouTube videos, loaded only when clicked, through the youtube-nocookie player. The first film for 21 countries is offered in 4K or higher.
- **Hero montage and tourism-type loops:** stock clips from Pexels and Pixabay (both licences allow free use and modification without attribution; the creators are credited anyway) plus one Wikimedia Commons photograph (CC BY-SA 3.0) panned for the Sidi Bou Said shot. All clips were re-encoded silent with one shared warm colour grade: the montage at 1280 px wide (and a 640 px version for phones), the loops at 960 px.
- **Tourism photos:** Wikimedia Commons (free licences only), loaded from Wikimedia at runtime. They are filtered by script and then checked by eye (`tools/overrides.json` `exclude` lists rejected photos). The author and licence are shown on each place and in the full-screen view.
- **Unsplash photos:** hand-picked landmark photos that lead the gallery of their place, loaded from Unsplash with the photographer named and linked. Searches are listed in `tools/unsplash_queries.txt` and the chosen photos in `tools/unsplash.json`. `python tools/fetch_unsplash.py <cache>` searches and `... <cache> track` reports chosen photos as used; both read the access key from the `UNSPLASH_ACCESS_KEY` environment variable. Never put the key in the repository.
- **Tourism clips:** Pexels (free to use), played directly from Pexels and listed in `tools/reels.json` with their creators. Wide screens get the 4K file; phones and data saver get 1080p with a link to the 4K file. Countries without stock footage show their 4K YouTube film instead.
- **Tourism texts:** written for the site (`tools/copy/`, `tools/intros.txt`). Each place links to its Wikipedia article for further reading.
- **Credits:** banners and clips are listed in the footer under "Credits and sources"; tourism photos, clips and texts are credited on each place. `assets/media/` clips are credited in `src/data_types.js`; keep the two together.
- **Licences:** YouTube and Internet Archive licences in `media-catalog/` are the ones the uploaders declared. Check each clip before using it.

## Status

- Figures for the 12 Asian-Arab countries are approximate (marked with ≈) and should be verified before launch.
- Entry to Makkah is for Muslims only; the site says so on the Saudi Arabia page.
