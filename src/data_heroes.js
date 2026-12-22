const T='https://thumb.wikimedia.org/wikipedia/commons/thumb/';
const U='https://upload.wikimedia.org/wikipedia/commons/';
/* Hero banners: Wikimedia Commons thumbnails (1280px). Credits for each are in HC below. */
const H={
  egypt:T+'9/96/Pyramids_of_the_Giza_Necropolis.jpg/1280px-Pyramids_of_the_Giza_Necropolis.jpg',
  tunisia:T+'0/05/Sidi_Chebaan.jpg/1280px-Sidi_Chebaan.jpg',
  morocco:T+'7/7c/Chefchaouen-the-blue-city-of-morocco-with-palm-trees-and-the-mountain-view-in-the-backrgound.jpg/1280px-Chefchaouen-the-blue-city-of-morocco-with-palm-trees-and-the-mountain-view-in-the-backrgound.jpg',
  algeria:T+'3/34/Roman_Ruins_of_Djemila_in_S%C3%A9tif%2C_Algeria.jpg/1280px-Roman_Ruins_of_Djemila_in_S%C3%A9tif%2C_Algeria.jpg',
  libya:T+'3/33/Leptis_Magna_%2829%29_%288288918733%29.jpg/1280px-Leptis_Magna_%2829%29_%288288918733%29.jpg',
  sudan:T+'5/51/Sudan%2C_Nubian_pyramids_%2831444835441%29.jpg/1280px-Sudan%2C_Nubian_pyramids_%2831444835441%29.jpg',
  mauritania:T+'c/c3/Chinguetti-Vue_Goblale_Vieille_ville.jpg/1280px-Chinguetti-Vue_Goblale_Vieille_ville.jpg',
  somalia:T+'5/5f/Lido_Beach_2023C.jpg/1280px-Lido_Beach_2023C.jpg',
  djibouti:T+'5/52/Lac_assal_%28cropped%29.JPG/1280px-Lac_assal_%28cropped%29.JPG',
  comoros:T+'b/b4/Friday_Mosk.jpg/1280px-Friday_Mosk.jpg',
  saudi:T+'3/3f/Great_Mosque_of_Mecca1.jpg/1280px-Great_Mosque_of_Mecca1.jpg',
  uae:T+'4/46/Dubai_Skyline_mit_Burj_Khalifa_%28cropped%29.jpg/1280px-Dubai_Skyline_mit_Burj_Khalifa_%28cropped%29.jpg',
  qatar:T+'f/f3/Doha_West_Bay_Skyline_Qatar_Jan_2020.jpg/1280px-Doha_West_Bay_Skyline_Qatar_Jan_2020.jpg',
  bahrain:T+'8/83/Bahrain_Fort_March_2015.JPG/1280px-Bahrain_Fort_March_2015.JPG',
  kuwait:T+'6/6e/Kuwait_City_Grand_Mosque_Exterior_South_Facade_5.jpg/1280px-Kuwait_City_Grand_Mosque_Exterior_South_Facade_5.jpg',
  oman:T+'4/41/Muscat%2C_moschea_del_sultano_qaboos%2C_esterno_01.jpg/1280px-Muscat%2C_moschea_del_sultano_qaboos%2C_esterno_01.jpg',
  yemen:T+'5/5b/Dragon_blood_trees_in_Socotra_Island%2C_Yemen.jpg/1280px-Dragon_blood_trees_in_Socotra_Island%2C_Yemen.jpg',
  iraq:T+'b/b5/%D9%85%D8%A3%D8%B0%D9%86%D8%A9_%D8%A7%D9%84%D9%85%D9%84%D9%88%D9%8A%D8%A9_%D9%81%D9%8A_%D8%B3%D8%A7%D9%85%D8%B1%D8%A7%D8%A1_Malwiya_Minaret_Samarra.jpg/1280px-%D9%85%D8%A3%D8%B0%D9%86%D8%A9_%D8%A7%D9%84%D9%85%D9%84%D9%88%D9%8A%D8%A9_%D9%81%D9%8A_%D8%B3%D8%A7%D9%85%D8%B1%D8%A7%D8%A1_Malwiya_Minaret_Samarra.jpg',
  syria:T+'3/3b/Krak_des_Chevaliers_landscape_%28cropped%29.jpg/1280px-Krak_des_Chevaliers_landscape_%28cropped%29.jpg',
  lebanon:T+'5/53/BeirutPigeonRocksR.jpg/1280px-BeirutPigeonRocksR.jpg',
  jordan:T+'4/40/Al-Khazneh_%28The_Treasury%29_2%2C_Petra%2C_Jordan.jpg/1280px-Al-Khazneh_%28The_Treasury%29_2%2C_Petra%2C_Jordan.jpg',
  palestine:T+'c/c8/Jerusalem-2013%282%29-View_of_the_Dome_of_the_Rock_%26_Temple_Mount_02.jpg/1280px-Jerusalem-2013%282%29-View_of_the_Dome_of_the_Rock_%26_Temple_Mount_02.jpg'
};
/* Banner credits (CC BY / CC BY-SA need author + licence + link). f=Commons file, a=author, l=licence, u=licence deed. Shown in the country drawer and the footer. */
const HC={
  egypt:{f:'Pyramids of the Giza Necropolis.jpg',a:'KennyOMG',l:'CC BY-SA 4.0',u:'https://creativecommons.org/licenses/by-sa/4.0/',w:10104},
  tunisia:{f:'Sidi Chebaan.jpg',a:'Mohamed Moslem Mosbah',l:'CC BY-SA 3.0',u:'https://creativecommons.org/licenses/by-sa/3.0/',w:5132},
  morocco:{f:'Chefchaouen-the-blue-city-of-morocco-with-palm-trees-and-the-mountain-view-in-the-backrgound.jpg',a:'Badr Rachadi',l:'CC BY-SA 4.0',u:'https://creativecommons.org/licenses/by-sa/4.0/',w:6048},
  algeria:{f:'Roman Ruins of Djemila in Sétif, Algeria.jpg',a:'Alioueche Mokhtar',l:'CC BY-SA 4.0',u:'https://creativecommons.org/licenses/by-sa/4.0/',w:4288},
  libya:{f:'Leptis Magna (29) (8288918733).jpg',a:'joepyrek from Richmond, Va, USA',l:'CC BY-SA 2.0',u:'https://creativecommons.org/licenses/by-sa/2.0/',w:5184},
  sudan:{f:'Sudan, Nubian pyramids (31444835441).jpg',a:'Nina R from Africa',l:'CC BY 2.0',u:'https://creativecommons.org/licenses/by/2.0/',w:3725},
  mauritania:{f:'Chinguetti-Vue Goblale Vieille ville.jpg',a:'François COLIN',l:'CC BY-SA 2.5',u:'https://creativecommons.org/licenses/by-sa/2.5/',w:1700},
  somalia:{f:'Lido Beach 2023C.jpg',a:'Dan Sloan',l:'CC BY-SA 2.0',u:'https://creativecommons.org/licenses/by-sa/2.0/',w:8064},
  djibouti:{f:'Lac assal (cropped).JPG',a:'Benlilkon93',l:'CC BY-SA 4.0',u:'https://creativecommons.org/licenses/by-sa/4.0/',w:3026},
  comoros:{f:'Friday Mosk.jpg',a:'GeGki',l:'CC BY-SA 4.0',u:'https://creativecommons.org/licenses/by-sa/4.0/',w:3008},
  saudi:{f:'Great Mosque of Mecca1.jpg',a:'Saudipics.com',l:'CC BY-SA 4.0',u:'https://creativecommons.org/licenses/by-sa/4.0/',w:3891},
  uae:{f:'Dubai Skyline mit Burj Khalifa (cropped).jpg',a:'Tim Reckmann from Hamm, Deutschland',l:'CC BY-SA 3.0',u:'https://creativecommons.org/licenses/by-sa/3.0/',w:5289},
  qatar:{f:'Doha West Bay Skyline Qatar Jan 2020.jpg',a:'Thameur Belghith',l:'CC BY-SA 4.0',u:'https://creativecommons.org/licenses/by-sa/4.0/',w:5722},
  bahrain:{f:'Bahrain Fort March 2015.JPG',a:'Martin Falbisoner',l:'CC BY-SA 4.0',u:'https://creativecommons.org/licenses/by-sa/4.0/',w:4957},
  kuwait:{f:'Kuwait City Grand Mosque Exterior South Facade 5.jpg',a:'Zairon',l:'CC BY 4.0',u:'https://creativecommons.org/licenses/by/4.0/',w:4544},
  oman:{f:'Muscat, moschea del sultano qaboos, esterno 01.jpg',a:'Francesco Bini',l:'CC BY-SA 4.0',u:'https://creativecommons.org/licenses/by-sa/4.0/',w:7108},
  yemen:{f:'Dragon blood trees in Socotra Island, Yemen.jpg',a:'Valerian Guillot',l:'CC BY 2.0',u:'https://creativecommons.org/licenses/by/2.0/',w:5472},
  iraq:{f:'مأذنة الملوية في سامراء Malwiya Minaret Samarra.jpg',a:'حكمت العياشي',l:'CC BY-SA 4.0',u:'https://creativecommons.org/licenses/by-sa/4.0/',w:6016},
  syria:{f:'Krak des Chevaliers landscape (cropped).jpg',a:'Ergo; derivative work: Nev1',l:'CC BY 2.0',u:'https://creativecommons.org/licenses/by/2.0/',w:5184},
  lebanon:{f:'BeirutPigeonRocksR.jpg',a:'Elgaard',l:'CC BY-SA 3.0',u:'https://creativecommons.org/licenses/by-sa/3.0/',w:5127},
  jordan:{f:'Al-Khazneh (The Treasury) 2, Petra, Jordan.jpg',a:'Vyacheslav Argenberg',l:'CC BY 4.0',u:'https://creativecommons.org/licenses/by/4.0/',w:3072},
  palestine:{f:'Jerusalem-2013(2)-View of the Dome of the Rock & Temple Mount 02.jpg',a:'Godot13',l:'CC BY-SA 4.0',u:'https://creativecommons.org/licenses/by-sa/4.0/',w:7500}
};
