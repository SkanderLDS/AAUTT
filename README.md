# AAUTT

AAUTT stands for Afro-Arab Union for Tourism and Travel, an international non-governmental organization headquartered in Tunis. This repository holds its institutional website. It presents the Union and its work, and serves as a reference on the 22 Arab countries and on the forms of tourism. It is not a travel agency site: nothing is sold or booked, and there are no visa, embassy or contact details.

The site is bilingual (English and Arabic, with full right-to-left support) and runs from a single static HTML file, with no backend and no database.

## What visitors can do

- Read about the Union: definition, legal framework, vision and its nine objectives
- Follow events and partnerships (Tunis, Capital of Arab Tourism 2027; the protocol with AAPSO)
- See the President and the Board of Directors
- Spin the globe and tap a country's flag to open its page: overview, history, places, culture, tourism and films
- Browse twenty tourism types, grouped by purpose and by nature and activities, each with a photograph, examples and the countries concerned
- Search, and switch between English and Arabic at any time

## Build

Python 3 is the only requirement.

```
python build.py
```

This writes `dist/index.html` with the styles, scripts, data, flags and map inlined, and copies `assets/media/` to `dist/media/`. Each country's tourism content is written to `dist/data/` and loaded only when that country's page is opened. Publish the whole `dist/` folder, not just `index.html`. `dist/` is committed and Netlify publishes it without building, so rebuild before you commit.

The build also writes the Content-Security-Policy hash of each inline script, so only those scripts can run. Do not edit `dist/index.html` by hand.

Films only play when the page is served over http(s); opened from disk, YouTube shows Error 153. Place photos are fetched from Wikipedia at runtime, so they need an internet connection.

## Layout

| Path | What it holds |
|---|---|
| `src/template.html` | page shell, styles, security policy, nav and footer |
| `src/app.js` | English and Arabic interface strings, the Union and tourism-type sections, country panel, globe, photo loading, search |
| `src/data_heroes.js` | the 22 country banners (`H`, `HC`) and the other page photographs (`PC`), with their credits |
| `src/data0.js` to `data5.js` | country data, regions and the show reel |
| `src/data_union.js` | the Union: definition, vision, objectives, President, Board, news (English and Arabic) |
| `src/data_types.js` | the twenty tourism types (text, countries, examples) |
| `src/tourism/` | one file per country: tourism introductions, places, descriptions, photos and clips with their credits |
| `tools/` | the site list and the two scripts that collect and write `src/tourism/` |
| `assets/` | circle flags, d3-geo and the world map data |
| `assets/media/img/` | the page photographs, 1280 px and 640 px WebP |
| `media-catalog/` | licence-checked banner and clip candidates for all 22 countries (links and metadata only), plus `APPLIED.md` listing what is live |
| `dist/` | the built site |

## Media and credits

- **Page photographs:** Wikimedia Commons files (CC0, public domain, CC BY or CC BY-SA), resized and compressed into `assets/media/img/`. The author and licence appear beside each photo or on the country page, and in the footer. If you swap one, change the files and its entry in `HC` or `PC` together. `media-catalog/APPLIED.md` lists them all.
- **Place photos:** fetched from Wikipedia at runtime.
- **Films:** YouTube videos, loaded only when clicked, through the youtube-nocookie player. The first film for 21 countries is offered in 4K or higher.
- **Tourism photos:** Wikimedia Commons (free licences only), loaded from Wikimedia at runtime. They are filtered by script and then checked by eye (`tools/overrides.json` `exclude` lists rejected photos). The author and licence are shown on each place and in the full-screen view.
- **Unsplash photos:** hand-picked landmark photos that lead the gallery of their place, loaded from Unsplash with the photographer named and linked. Searches are listed in `tools/unsplash_queries.txt` and the chosen photos in `tools/unsplash.json`. `python tools/fetch_unsplash.py <cache>` searches and `... <cache> track` reports chosen photos as used; both read the access key from the `UNSPLASH_ACCESS_KEY` environment variable. Never put the key in the repository.
- **Tourism clips:** Pexels (free to use), played directly from Pexels and listed in `tools/reels.json` with their creators. Wide screens get the 4K file; phones and data saver get 1080p with a link to the 4K file. Countries without stock footage show their 4K YouTube film instead.
- **Tourism texts:** written for the site (`tools/copy/`, `tools/intros.txt`). Each place links to its Wikipedia article for further reading.
- **Credits:** page photographs are listed in the footer under "Credits and sources"; tourism-tab photos, clips and texts are credited on each place.
- **Licences:** YouTube and Internet Archive licences in `media-catalog/` are the ones the uploaders declared. Check each clip before using it.

## Status

- Figures for the 12 Asian-Arab countries are approximate (marked with ≈) and should be verified before launch.
- The Arabic wording of objectives 1 to 6 was translated from the English profile (that page is missing from the Arabic PDF). Have it checked against the official text.
- The examples under each tourism type were written for the site and should be reviewed by the Union.
- The President's photo is low resolution.
- The site is marked `noindex` in `netlify.toml`; remove that line at launch.
- Entry to Makkah is for Muslims only; the site says so on the Saudi Arabia page.
