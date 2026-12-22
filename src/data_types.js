/* Tourism types: each one has a looping clip (assets/media/types/<clip>.mp4 + .jpg), a short text in EN/AR,
   the countries it covers and featured places. A place is {c: country id, p: English name of a place in that country's list};
   app.js resolves both, so a rename in the country data shows up here automatically. */
const TYPES = [
  {id:'cultural', clip:'cultural-1',
   s:['Cultural','الثقافية'],
   en:['Cultural tourism','السياحة الثقافية'],
   d:['Museums, medinas, libraries and living crafts: the places where each country keeps its memory.','متاحف ومدن عتيقة ومكتبات وحرف حية: الأماكن التي تحفظ فيها كل دولة ذاكرتها.'],
   list:['egypt','tunisia','morocco','algeria','lebanon','syria','iraq','jordan','palestine','qatar','uae','oman','bahrain','kuwait','yemen','saudi'],
   picks:[{c:'egypt',p:'Grand Egyptian Museum'},{c:'tunisia',p:'Bardo Museum'},{c:'morocco',p:'Fes el-Bali'},{c:'uae',p:'Louvre Abu Dhabi'},{c:'qatar',p:'Museum of Islamic Art'},{c:'iraq',p:'Al-Mutanabbi Street'},{c:'bahrain',p:'Bahrain National Museum'},{c:'kuwait',p:'Sadu House'}]},
  {id:'religious', clip:'religious-1',
   s:['Religious','الدينية'],
   en:['Religious tourism','السياحة الدينية'],
   d:['Mosques, monasteries, churches and shrines, from the Holy Mosques of Makkah and Madinah to Kairouan, Jerusalem and Karbala.','مساجد وأديرة وكنائس ومقامات، من الحرمين الشريفين في مكة المكرمة والمدينة المنورة إلى القيروان والقدس وكربلاء.'],
   list:['saudi','egypt','tunisia','morocco','algeria','lebanon','syria','iraq','jordan','palestine','uae','oman','yemen','somalia','comoros'],
   picks:[{c:'tunisia',p:'Great Mosque of Kairouan'},{c:'egypt',p:'Al-Azhar Mosque'},{c:'egypt',p:'Saint Catherine’s Monastery'},{c:'morocco',p:'Hassan II Mosque'},{c:'syria',p:'Umayyad Mosque'},{c:'palestine',p:'Al-Aqsa and the Dome of the Rock'},{c:'palestine',p:'Church of the Nativity'},{c:'iraq',p:'Najaf and Karbala shrines'},{c:'uae',p:'Sheikh Zayed Grand Mosque'},{c:'oman',p:'Sultan Qaboos Grand Mosque'}]},
  {id:'archaeological', clip:'archaeological-1',
   s:['Archaeological','الأثرية'],
   en:['Archaeological and historical tourism','السياحة الأثرية والتاريخية'],
   d:['Pyramids, ziggurats, Roman cities and rock-cut capitals: five thousand years of history on one map.','أهرامات وزقورات ومدن رومانية وعواصم منحوتة في الصخر: خمسة آلاف عام من التاريخ على خريطة واحدة.'],
   list:['egypt','sudan','iraq','syria','lebanon','jordan','tunisia','libya','algeria','morocco','saudi','yemen','palestine','bahrain','oman'],
   picks:[{c:'egypt',p:'Pyramids of Giza'},{c:'egypt',p:'Karnak Temple'},{c:'jordan',p:'Petra'},{c:'syria',p:'Palmyra'},{c:'iraq',p:'Babylon'},{c:'libya',p:'Leptis Magna'},{c:'tunisia',p:'Carthage'},{c:'sudan',p:'Meroë Pyramids'},{c:'saudi',p:'Hegra (Mada’in Salih)'},{c:'lebanon',p:'Baalbek'}]},
  {id:'desert', clip:'desert-1',
   s:['Desert','الصحراء'],
   en:['Desert and adventure','الصحراء والمغامرة'],
   d:['Dunes, oases, caravan towns and rock art, crossed on foot, by camel or under the stars.','كثبان وواحات ومدن قوافل ونقوش صخرية، تُقطع سيراً أو على الجمال أو تحت النجوم.'],
   list:['jordan','egypt','morocco','tunisia','algeria','libya','mauritania','saudi','oman','uae','sudan'],
   picks:[{c:'jordan',p:'Wadi Rum'},{c:'egypt',p:'White Desert'},{c:'egypt',p:'Siwa Oasis'},{c:'morocco',p:'Erg Chebbi'},{c:'tunisia',p:'Douz and the Sahara'},{c:'algeria',p:'Tassili n’Ajjer'},{c:'libya',p:'Tadrart Acacus'},{c:'saudi',p:'The Empty Quarter'},{c:'oman',p:'Wahiba (Sharqiya) Sands'},{c:'mauritania',p:'Richat Structure'}]},
  {id:'coastal', clip:'coastal-1',
   s:['Coastal','الساحلية'],
   en:['Coastal tourism and diving','السياحة الساحلية والغوص'],
   d:['Red Sea reefs, Atlantic surf, Gulf beaches and Indian Ocean islands.','شعاب البحر الأحمر وأمواج الأطلسي وشواطئ الخليج وجزر المحيط الهندي.'],
   list:['egypt','sudan','djibouti','comoros','yemen','saudi','oman','uae','bahrain','qatar','kuwait','tunisia','morocco','lebanon','somalia'],
   picks:[{c:'egypt',p:'Ras Mohammed'},{c:'sudan',p:'Sanganeb Marine National Park'},{c:'djibouti',p:'Whale sharks, Gulf of Tadjoura'},{c:'oman',p:'Musandam fjords'},{c:'saudi',p:'Farasan Islands'},{c:'comoros',p:'Mohéli Marine Park'},{c:'morocco',p:'Essaouira'},{c:'tunisia',p:'Djerba'},{c:'yemen',p:'Socotra Archipelago'},{c:'lebanon',p:'Raouché Rocks'}]},
  {id:'nature', clip:'nature-1',
   s:['Nature','الطبيعة'],
   en:['Nature and mountains','الطبيعة والجبال'],
   d:['Cedar forests, waterfalls, gorges, volcanoes and salt lakes, from the Atlas to the Horn of Africa.','غابات الأرز والشلالات والأخاديد والبراكين وبحيرات الملح، من الأطلس إلى القرن الأفريقي.'],
   list:['morocco','lebanon','jordan','oman','comoros','djibouti','tunisia','mauritania','iraq','algeria','saudi','yemen','somalia'],
   picks:[{c:'lebanon',p:'Qadisha Valley and the Cedars of God'},{c:'lebanon',p:'Jeita Grotto'},{c:'morocco',p:'Toubkal'},{c:'morocco',p:'Ouzoud Falls'},{c:'jordan',p:'The Dead Sea'},{c:'oman',p:'Wadi Shab'},{c:'comoros',p:'Mount Karthala'},{c:'djibouti',p:'Lake Assal'},{c:'iraq',p:'The Ahwar marshes'},{c:'mauritania',p:'Banc d’Arguin National Park'}]},
  {id:'urban', clip:'urban-1',
   s:['Cities & souqs','المدن والأسواق'],
   en:['Cities, souqs and gastronomy','المدن والأسواق والمطبخ'],
   d:['New skylines and museums beside the oldest shopping streets in the world: spice stalls, copper lanes, perfume and sweets.','أفق المدن ومتاحفها الحديثة إلى جانب أقدم شوارع التسوق في العالم: أكشاك التوابل وأزقة النحاس والعطور والحلويات.'],
   list:['uae','qatar','saudi','kuwait','bahrain','oman','egypt','morocco','tunisia','algeria','syria','lebanon','jordan','iraq','yemen','comoros','libya'],
   picks:[{c:'uae',p:'Burj Khalifa'},{c:'uae',p:'Louvre Abu Dhabi'},{c:'qatar',p:'The Pearl and West Bay'},{c:'kuwait',p:'Kuwait Towers'},{c:'morocco',p:'Jemaa el-Fnaa'},{c:'egypt',p:'Khan el-Khalili'},{c:'tunisia',p:'Medina of Tunis'},{c:'syria',p:'Citadel of Aleppo and the souqs'},{c:'lebanon',p:'Tripoli and its Mamluk souqs'},{c:'qatar',p:'Souq Waqif'}]}
];

/* Clip credits (loops + hero). s = source site, a = creator, u = creator or source page, k = file name stem, w = what it shows. */
const MEDIA_CREDITS = {
  hero:[
    {w:['Giza, aerial','الجيزة، منظر جوي'],s:'Pexels',a:'Blanka Og',u:'https://www.pexels.com/@blanka-og-42372555/'},
    {w:['Sidi Bou Said, photograph panned','سيدي بو سعيد، صورة بحركة بطيئة'],s:'Wikimedia Commons',a:'Mohamed Moslem Mosbah',l:'CC BY-SA 3.0',lu:'https://creativecommons.org/licenses/by-sa/3.0/',u:'https://commons.wikimedia.org/wiki/File:Sidi_Chebaan.jpg'},
    {w:['Wadi Rum, aerial','وادي رم، منظر جوي'],s:'Pexels',a:'Ezmari Nabizadeh',u:'https://www.pexels.com/@ezmari-nabizadeh-13388480/'},
    {w:['Marrakech street','شارع في مراكش'],s:'Pexels',a:'So Kenobi',u:'https://www.pexels.com/@so-kenobi-323520146/'}
  ],
  loops:{
    'cultural-1':{w:['Essaouira medina, Morocco','مدينة الصويرة العتيقة، المغرب'],s:'Pixabay',a:'Natures_Embrace',u:'https://pixabay.com/videos/essaouira-morocco-medina-alley-137535/'},
    'cultural-2':{w:['Saadian tombs, Marrakech','المقابر السعدية، مراكش'],s:'Pexels',a:'Othmane Ettalbi',u:'https://www.pexels.com/@othmane-ettalbi-2148497459/'},
    'religious-1':{w:['Makkah, aerial','مكة المكرمة، منظر جوي'],s:'Pixabay',a:'muhammadarhamamin77800',u:'https://pixabay.com/videos/mecca-saudi-arabia-masjid-al-haram-198048/'},
    'religious-2':{w:['Hassan II Mosque from the sea, Casablanca','مسجد الحسن الثاني من البحر، الدار البيضاء'],s:'Pexels',a:'Earth PhotArt',u:'https://www.pexels.com/@earth-photart-2149767641/'},
    'archaeological-1':{w:['Petra, Jordan','البتراء، الأردن'],s:'Pexels',a:'Adrien Jacta',u:'https://www.pexels.com/@adrien-jacta-2550885/'},
    'archaeological-2':{w:['Giza at sunset, time-lapse','الجيزة عند الغروب، تصوير مُسرَّع'],s:'Pexels',a:'Matheus de Moraes Gugelmim',u:'https://www.pexels.com/@matheus-de-moraes-gugelmim-38060312/'},
    'desert-1':{w:['Wadi Rum dunes, aerial','كثبان وادي رم، منظر جوي'],s:'Pexels',a:'Irshad Ahmad',u:'https://www.pexels.com/@irshad-ahmad-501841091/'},
    'desert-2':{w:['Wadi Rum cliffs and camels','جبال وادي رم والجمال'],s:'Pexels',a:'Pexels creator 47133254',u:'https://www.pexels.com/@47133254/'},
    'coastal-1':{w:['Red Sea coral, Egypt','مرجان البحر الأحمر، مصر'],s:'Pexels',a:'Adrien Jacta',u:'https://www.pexels.com/@adrien-jacta-2550885/'},
    'coastal-2':{w:['Dubai beach at sunset','شاطئ دبي عند الغروب'],s:'Pixabay',a:'puhoff',u:'https://pixabay.com/videos/beach-sea-sunset-dubai-117430/'},
    'coastal-3':{w:['Atlantic coast waves, Morocco','أمواج الساحل الأطلسي، المغرب'],s:'Pixabay',a:'2427999',u:'https://pixabay.com/videos/morocco-coast-rock-wave-surf-sea-31926/'},
    'nature-1':{w:['Cedar forest, Lebanon, aerial','غابة الأرز في لبنان، منظر جوي'],s:'Pixabay',a:'RyanHaddad',u:'https://pixabay.com/videos/forest-cedar-conifer-tree-mountain-136748/'},
    'nature-2':{w:['Dead Sea, Jordan','البحر الميت، الأردن'],s:'Pixabay',a:'tayseeralfalah1',u:'https://pixabay.com/videos/dead-sea-jordan-vacation-water-35785/'},
    'urban-1':{w:['Dubai skyline at dusk','أفق دبي عند الغسق'],s:'Pixabay',a:'RicardoVallejos',u:'https://pixabay.com/videos/dubai-skyline-cityscape-skyscraper-31956/'},
    'urban-2':{w:['Sheikh Zayed Road, Dubai','شارع الشيخ زايد، دبي'],s:'Pixabay',a:'winzerep',u:'https://pixabay.com/videos/dubai-sheikh-zayed-road-highway-48504/'},
    'urban-3':{w:['Essaouira souk, Morocco','سوق الصويرة، المغرب'],s:'Pixabay',a:'Natures_Embrace',u:'https://pixabay.com/videos/morocco-essaouira-souk-medina-137604/'},
    'urban-4':{w:['Spice market, Marrakech','سوق التوابل، مراكش'],s:'Pixabay',a:'Natures_Embrace',u:'https://pixabay.com/videos/spice-spice-market-morocco-137528/'}
  }
};

