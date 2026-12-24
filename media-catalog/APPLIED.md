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
Cities and souqs: Pixabay 31956 (RicardoVallejos), Pixabay 48504 (winzerep), Pixabay 137604 and 137528 (Natures_Embrace).
Pexels and Pixabay licences were read on 2026-12-20: free use and modification, no attribution required. Pexels creator names come from their profile handles.

## Changes (2026-12-22)

- Saudi Arabia banner: Commons, Great Mosque of Mecca1.jpg (3891 px), Saudipics.com, CC BY-SA 4.0.
- The archive-film section was removed from the site.
- Country tourism photos: every file, author and licence is recorded in `src/tourism/` and shown on the page.
- Unsplash photos: 68 photos (Unsplash licence) on 36 places in 20 countries, listed with photographer and page in `tools/unsplash.json`. Each was looked at before use. Mauritania and Comoros have none: the searches returned nothing usable.
- Country tourism clips: 36 Pexels clips (Pexels licence), listed with page, creator and file addresses in `tools/reels.json`. Posters were checked by eye. Creator names come from profile handles.
- Tourism texts are written for the site; places link to Wikipedia for further reading.
- One 4K (or higher) YouTube film added as the first film for 21 countries (all but Djibouti), each checked as public and embeddable.
