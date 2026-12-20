# What is live on the site (2026-12-20)

Banners chosen after looking at the candidate images (contact sheets), not by metadata alone.
Credits are in `src/data_heroes.js` (`HC`) and shown in the country drawer and the footer.

| Country | Banner (Commons file) | Author | Licence | Status |
|---|---|---|---|---|
| Egypt | Pyramids of the Giza Necropolis.jpg | KennyOMG | CC BY-SA 4.0 | kept |
| Tunisia | Sidi Chebaan.jpg | Mohamed Moslem Mosbah | CC BY-SA 3.0 | kept |
| Morocco | Chefchaouen-the-blue-city-of-morocco-with-palm-trees-and-the-mountain-view-in-the-backrgound.jpg | Badr Rachadi | CC BY-SA 4.0 | kept |
| Algeria | Roman Ruins of Djemila in Sétif, Algeria.jpg | Alioueche Mokhtar | CC BY-SA 4.0 | kept |
| Libya | Leptis Magna (29) (8288918733).jpg | joepyrek | CC BY-SA 2.0 | kept |
| Sudan | Sudan, Nubian pyramids (31444835441).jpg | Nina R from Africa | CC BY 2.0 | **new** (was 796 px) |
| Mauritania | Chinguetti-Vue Goblale Vieille ville.jpg | François COLIN | CC BY-SA 2.5 | kept |
| Somalia | Lido Beach 2023C.jpg | Dan Sloan | CC BY-SA 2.0 | **new** (was 500 px) |
| Djibouti | Lac assal (cropped).JPG | Benlilkon93 | CC BY-SA 4.0 | **new** (was a satellite image) |
| Comoros | Friday Mosk.jpg | GeGki | CC BY-SA 4.0 | **new** (was 1024 px) |
| Saudi Arabia | 27, Hegra (Mada'in Salih), Saudi Arabia.jpg | Following Hadrian | CC BY-SA 2.0 | new |
| UAE | Dubai Skyline mit Burj Khalifa (cropped).jpg | Tim Reckmann | CC BY-SA 3.0 | new |
| Qatar | Doha West Bay Skyline Qatar Jan 2020.jpg | Thameur Belghith | CC BY-SA 4.0 | new |
| Bahrain | Bahrain Fort March 2015.JPG | Martin Falbisoner | CC BY-SA 4.0 | new |
| Kuwait | Kuwait City Grand Mosque Exterior South Facade 5.jpg | Zairon | CC BY 4.0 | new |
| Oman | Muscat, moschea del sultano qaboos, esterno 01.jpg | Francesco Bini | CC BY-SA 4.0 | new |
| Yemen | Dragon blood trees in Socotra Island, Yemen.jpg | Valerian Guillot | CC BY 2.0 | new |
| Iraq | مأذنة الملوية في سامراء Malwiya Minaret Samarra.jpg | حكمت العياشي | CC BY-SA 4.0 | new |
| Syria | Krak des Chevaliers landscape (cropped).jpg | Ergo; derivative work: Nev1 | CC BY 2.0 | new |
| Lebanon | BeirutPigeonRocksR.jpg | Elgaard | CC BY-SA 3.0 | new |
| Jordan | Al-Khazneh (The Treasury) 2, Petra, Jordan.jpg | Vyacheslav Argenberg | CC BY 4.0 | new |
| Palestine | Jerusalem-2013(2)-View of the Dome of the Rock & Temple Mount 02.jpg | Godot13 | CC BY-SA 4.0 | new |

Good alternates seen in the visual check: Mauritania, Richat Structure (ISS, public domain); Libya, Tadrart01 (Acacus); Somalia, Laas Geel 2024;
Saudi Arabia, Riyadh skyline at sunset; Bahrain, Qal'at al-Bahrain wall; Iraq, Ziggurat of Ur; Egypt, Great Sphinx of Giza and Pyramid of Cheops.

## Videos replaced (the two that YouTube reported as unusable)

| Country | Old ID | Problem | New ID | Licence (YouTube) |
|---|---|---|---|---|
| Morocco | u7JpsJJC-jo | embedding disabled by the owner | GN6BzQvd5kg, "Chefchaouen, Morocco's Stunning Blue Pearl" (Explore Tayo!) | CC BY |
| Sudan | 3BTAj3tZsM0 | unavailable | ej-MDKBVZAg, "Sudan - Meroe" (Wycieczkowe etiudy filmowe) | CC BY |

Both were confirmed playing in the site's own player when served over http://localhost. The Sudan clip carries Polish on-screen titles.

## Known caveats

- The Tunisia banner (Sidi Bou Said terrace) has visible café guests; Commons licences cover the photo, not the people in it.
- Banner pictures load from Wikimedia at runtime (CSP already allows `thumb.wikimedia.org`), so they only show when the site is online.

## Footage on the site (2026-12-20)

Local files in `assets/media/` (built into `dist/media/`). Credits are in `src/data_types.js` and in the footer; the clips were chosen after looking at contact sheets.
All modern clips share one warm grade (slight contrast and saturation lift, warmer highlights, light vignette) and are silent.

### Hero montage, 15.3 s (`hero-720.mp4`, `hero-360.mp4`)

| Shot | Source | Creator | Licence |
|---|---|---|---|
| Giza, aerial | Pexels 10717893 | Blanka Og | Pexels licence |
| Sidi Bou Said | Commons, Sidi Chebaan.jpg, panned (no suitable video found) | Mohamed Moslem Mosbah | CC BY-SA 3.0 |
| Wadi Rum, aerial | Pexels 14874855 | Ezmari Nabizadeh | Pexels licence |
| Marrakech street | Pexels 26731547 | So Kenobi | Pexels licence |

### Tourism-type loops (17 clips, 6.5 s each, `types/`)

Cultural: Pixabay 137535 (Natures_Embrace), Pexels 39890022 (Othmane Ettalbi). Religious: Pixabay 198048 (muhammadarhamamin77800), Pexels 31946772 (Earth PhotArt).
Archaeological: Pexels 4361412 (Adrien Jacta), Pexels 20284255 (Matheus de Moraes Gugelmim). Desert: Pexels 38605571 (Irshad Ahmad), Pexels 7518266 (profile 47133254).
Coastal: Pexels 20271099 (Adrien Jacta), Pixabay 117430 (puhoff), Pixabay 31926 (2427999). Nature: Pixabay 136748 (RyanHaddad), Pixabay 35785 (tayseeralfalah1).
Cities: Pixabay 31956 (RicardoVallejos), Pixabay 48504 (winzerep). Souqs: Pixabay 137604 and 137528 (Natures_Embrace).
Pexels and Pixabay licences were read on 2026-12-20: free use and modification, no attribution required. Pexels creator names come from their profile handles.

### Memory of civilisations (6 silent excerpts, 480p, `archive/`)

| Film | Source | Filmmaker | Licence basis |
|---|---|---|---|
| Jaffa Gate, Jerusalem, 1897 | Internet Archive JaffaGateJerusalem1897 | Alexandre Promio | Public Domain Mark |
| Algiers and Tunisia, 1909 | Commons, Scènes de rues, Port d'Alger… 1909.webm | Jules Gervais-Courtellemont | CC0 |
| Beirut, 1919 | Commons, Beirut-in-1919.webm | unknown | public domain (Commons) |
| Egypt, 1927 | Internet Archive old-egypt-1920s-in-hd-agypten-1927-1927 | F. W. Bruegelmann | "public domain by age" per the archive record only |
| Makkah, c. 1941 | Commons, Hajj in1360-1361H.webm | unknown | public domain (Commons) |
| Beirut, 1960 | Commons, Beirut 1960.webm | unknown | public domain (Commons) |

The archive excerpts keep their original look (no grade). Black bars were cropped away.
The Egypt 1927 file carries the uploader's title overlays; the excerpt uses only passages where a bottom crop removes them.

Skipped on purpose: a Baghdad 1912 parade and a Baghdad 1922 film (both carry a third-party watermark), AI-colourised "De Oldify" versions, fiction films, political newsreels.
Not found usable: Yemen (the Hadramawt 1966 film could not be sampled without downloading 233 MB), Mixkit (the Egypt series is under the restricted licence), Coverr (almost nothing relevant), World Digital Library (no usable video).
Paid libraries (Pond5, Artgrid) were not used.