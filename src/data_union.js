/* The Union itself. Every text is [English, Arabic].
   Source: the Union's institutional profile (Arabic and English) and its January 2027 leaflet.
   The Arabic profile in hand lacks objectives 1-6, so their Arabic wording is translated from the English profile.
   No phone numbers, e-mail or street address on purpose: this is a showcase site. */
const UNION = {
  about:[
    ['The Afro-Arab Union for Tourism and Travel (AAUTT) is an international non-governmental organization, officially published in the Official Gazette of the Republic of Tunisia on 17 November 2026 under Decree-Law No. 88 of 2011. It chose Tunis as its permanent headquarters, in recognition of the city’s historical and cultural standing as a meeting point between Africa and the Arab world.',
     'تأسّس الاتحاد الأفريقي العربي للسياحة والأسفار (AAUTT) رسمياً بالرائد الرسمي للجمهورية التونسية بتاريخ 17 نوفمبر 2026م طبقاً لمقتضيات المرسوم عدد 88 لسنة 2011، واختار تونس العاصمة مقراً رئيسياً دائماً له إيماناً بمكانتها التاريخية والحضارية كمنارة للتلاقي الأفريقي والعربي.'],
    ['The Union works to put tourism and cultural diplomacy into practice, to boost intra-regional tourism between Arab and African countries, and to develop shared tourism, cultural and heritage routes. It also widens cooperation, professional exchange and training among those working in tourism and hospitality, and builds strategic partnerships across borders.',
     'ويعمل الاتحاد على تفعيل الدبلوماسية السياحية والثقافية، وتنشيط السياحة البينية بين الدول العربية والأفريقية، وتطوير مسارات سياحية وثقافية وتراثية مشتركة، إلى جانب توسيع مجالات التعاون والتبادل المهني والتكويني بين الفاعلين في قطاعي السياحة والضيافة وبناء شراكات إستراتيجية عابرة للحدود.'],
    ['Its Board of Directors brings together distinguished ministerial and diplomatic figures with experts and professionals of the travel and tourism sector, who combine their experience and vision to raise the standing of Arab and African tourism.',
     'ويضم مجلس إدارة الاتحاد كوكبة متميزة من شخصيات وزارية ودبلوماسية مرموقة، ونخبة من الخبراء والمهنيين والعاملين في قطاع السياحة والأسفار، الذين يوحّدون خبراتهم ورؤاهم للارتقاء بصناعة السياحة العربية والأفريقية.']
  ],
  identity:[
    [['Official name','الاسم الرسمي'],['Afro-Arab Union for Tourism and Travel (AAUTT)','الاتحاد الأفريقي العربي للسياحة والأسفار (AAUTT)']],
    [['Legal framework','الإطار القانوني'],['International non-governmental organization, published in the Official Gazette of the Republic of Tunisia on 17 November 2026, under Decree-Law No. 88 of 24 September 2011 governing associations','منظمة غير حكومية دولية، مُشهرة رسمياً بالرائد الرسمي للجمهورية التونسية بتاريخ 17 نوفمبر 2026، طبقاً لمقتضيات المرسوم عدد 88 لسنة 2011 المؤرخ في 24 سبتمبر 2011 المتعلق بتنظيم الجمعيات']],
    [['Permanent headquarters','المقر الرئيسي الدائم'],['Tunis, Republic of Tunisia','تونس العاصمة، الجمهورية التونسية']],
    [['Geographic scope','النطاق الجغرافي'],['Arab and African countries, with a network of international branches and representative offices in states that have diplomatic relations with Tunisia','الدول العربية والأفريقية، مع شبكة فروع ومكاتب تمثيلية دولية في الدول التي تربطها علاقات دبلوماسية مع الجمهورية التونسية']]
  ],
  // the symbols on the emblem, clockwise from the centre and top; x, y and r are percentages of the image
  emblem:[
    {x:50.5,y:47.5,r:19,n:['The globe, wings and aircraft','الكرة الأرضية والجناحان والطائرة'],d:['Travel that links peoples and continents.','السفر الذي يصل بين الشعوب والقارات.']},
    {x:49,y:21.5,r:17,n:['The pyramids','الأهرامات'],d:['The great civilisations of Africa and the Arab world.','الحضارات العريقة في أفريقيا والعالم العربي.']},
    {x:71.5,y:29,r:15,n:['The minaret and dome','المئذنة والقبة'],d:['Religious and architectural heritage.','التراث الديني والمعماري.']},
    {x:81,y:45,r:13,n:['The palm tree','النخلة'],d:['The oases and the generosity of the land.','الواحات وخيرات الأرض.']},
    {x:63,y:56.5,r:12,n:['The sailing boat','المركب الشراعي'],d:['The seas, the old trade routes and maritime tourism.','البحار وطرق التجارة القديمة والسياحة البحرية.']},
    {x:80.5,y:61.5,r:13,n:['The gazelles','الغزلان'],d:['Nature and the protection of wildlife.','الطبيعة وحماية الحياة البرية.']},
    {x:65,y:71,r:15,n:['The camel','الجمل'],d:['The desert, its caravans and Arab hospitality.','الصحراء وقوافلها وكرم الضيافة العربية.']},
    {x:23.5,y:66.5,r:13,n:['The ancient amphitheatre','المدرج الأثري'],d:['Archaeological sites and the layers of history, as at El Jem in Tunisia.','المواقع الأثرية وتعاقب الحضارات، كما في مسرح الجم بتونس.']},
    {x:22,y:52.5,r:14,n:['The elephant and acacia','الفيل وشجرة السنط'],d:['Africa’s wildlife and savannah.','الحياة البرية والسافانا في أفريقيا.']},
    {x:29,y:28,r:15,n:['The wind tower','البرجيل'],d:['The traditional architecture of the Gulf and the Arab East.','العمارة التقليدية في الخليج والمشرق العربي.']},
    {x:8.5,y:43,r:15,n:['The olive branches','أغصان الزيتون'],d:['Peace and cooperation between peoples.','السلام والتعاون بين الشعوب.']},
  ],
  vision:['The Union seeks to establish tourism and cultural diplomacy from the Republic of Tunisia, and to build a bridge of tourism and economic integration between Africa and the Arab world, by uniting professional efforts, developing human skills, and linking travel agencies and tourism organizations through sustainable regional and international partnerships.',
    'يسعى الاتحاد إلى ترسيخ مفهوم الدبلوماسية السياحية والثقافية انطلاقاً من الجمهورية التونسية، وبناء جسر للتكامل السياحي والاقتصادي بين الفضاءين الأفريقي والعربي، عبر توحيد الجهود المهنية، وتطوير الكفاءات البشرية، وربط وكالات الأسفار والمنظمات السياحية بشراكات إقليمية ودولية مستدامة.'],
  objectives:[
    {t:['Joint intra-regional tourism','تعزيز السياحة البينية المشتركة'],d:['Designing unified regional itineraries linking destinations across Africa and the Arab world, stimulating air, land and sea transport and exchanges of delegations between member countries.','تصميم مسارات إقليمية موحّدة تربط الوجهات في أفريقيا والعالم العربي، بما ينشّط النقل الجوي والبري والبحري وتبادل الوفود بين الدول الأعضاء.']},
    {t:['Supporting “Tunis 2027”','دعم «تونس 2027»'],d:['Mobilizing the Union, its branch offices and its vice-presidents to make “Tunis, Capital of Arab Tourism 2027” a success and to organize major accompanying events.','تسخير طاقات الاتحاد وفروعه ونواب رئيسه لإنجاح تظاهرة «تونس عاصمة السياحة العربية 2027» وتنظيم كبرى الفعاليات المصاحبة لها.']},
    {t:['Capacity building and skills','بناء القدرات وتنمية المهارات'],d:['Scientific forums, training courses and symposia led by scholars and researchers, raising the skills of young people and professionals in reservations, air and tourist transport and luxury hospitality to international standards.','منتديات علمية ودورات تدريبية وندوات يشرف عليها علماء وباحثون، للارتقاء بقدرات الشباب والمهنيين في إدارة الحجوزات والنقل الجوي والسياحي والضيافة الراقية إلى المعايير الدولية.']},
    {t:['Events and conference tourism','سياحة الفعاليات والمؤتمرات'],d:['Specialized committees to attract and organize regional and international events: economic conferences, exhibitions, youth activities, and sports, medical and cultural tourism.','لجان متخصصة لاستقطاب وتنظيم التظاهرات الإقليمية والدولية: المؤتمرات الاقتصادية والمعارض والأنشطة الشبابية والسياحة الرياضية والعلاجية والثقافية.']},
    {t:['Quality and hospitality standards','الجودة ومعايير الضيافة'],d:['Advancing quality, operational and hospitality standards as a core pillar of the modern tourism economy.','الإسهام في تطوير معايير الجودة والتشغيل والضيافة باعتبارها ركيزة أساسية للاقتصاد السياحي الحديث.']},
    {t:['International cooperation','التعاون الدولي والشراكات'],d:['Concluding cooperation protocols with regional and international organizations, such as the League of Arab States, the African Union Commission and IATA, to strengthen the Union’s standing and establish its branches.','إبرام بروتوكولات تعاون مع المنظمات الإقليمية والدولية، مثل جامعة الدول العربية ومفوضية الاتحاد الأفريقي والاتحاد الدولي للنقل الجوي (إياتا)، لتعزيز مكانة الاتحاد وإحداث فروعه.']},
    {t:['Connecting agencies and expanding abroad','ربط وكالات الأسفار والتوسع الخارجي'],d:['Partnerships among travel and tourism agencies across Africa and the Arab world, and external branches or membership of counterpart unions, in line with the laws of host countries that have diplomatic relations with Tunisia.','مدّ جسور الشراكة بين وكالات الأسفار والسياحة في الفضاءين الأفريقي والعربي، وفتح فروع خارجية أو الانخراط في الاتحادات المماثلة، وفقاً للقوانين الجاري بها العمل في الدول التي تربطها علاقات دبلوماسية مع تونس.']},
    {t:['Growing tourist flows','تنمية التدفقات السياحية'],d:['Encouraging intra-regional tourist movement and making promising destinations in Africa and the Arab world better known.','تشجيع وتنمية الحركة السياحية البينية، والتعريف بالوجهات السياحية الواعدة في المنطقتين الأفريقية والعربية.']},
    {t:['Sustainable tourism segments','الأنماط السياحية المستدامة'],d:['Supporting modern, sustainable forms of tourism such as eco-tourism, medical and wellness tourism, and meetings, incentives, conferences and exhibitions (MICE).','دعم وتطوير أنماط سياحية حديثة ومستدامة مثل السياحة البيئية والعلاجية والاستشفائية وسياحة المؤتمرات والحوافز (MICE).']}
  ],
  president:{
    name:['Dr. Ahmed Samir Soliman','الدكتور أحمد سمير سليمان'],
    role:['Founding President of the Union','الرئيس المؤسس ورئيس الاتحاد'],
    bio:['An Egyptian public figure who has lived in Tunisia for more than two decades. He holds a Master’s degree in Political and Strategic Studies from the Egyptian Military Academy, is the founder and President of the Egyptian Minifootball Federation and President of the Egyptian-Tunisian Brotherhood Association, and a businessman and pioneer of the travel and tourism industry. He has received high presidential, ministerial and international honours for his role in people’s diplomacy and Arab and African rapprochement.',
      'شخصية عامة مصرية مقيمة في الجمهورية التونسية منذ أكثر من عقدين، حاصل على درجة الماجستير في الدراسات السياسية والاستراتيجية من الأكاديمية العسكرية المصرية، ومؤسس ورئيس الاتحاد المصري للميني فوتبول، ورئيس جمعية الأخوّة المصرية التونسية، ورجل أعمال وأحد رواد صناعة الأسفار والسياحة، والحائز على تكريمات رئاسية ووزارية ودولية رفيعة تقديراً لدوره في الدبلوماسية الشعبية والتقارب العربي والأفريقي.']
  },
  board:[
    {r:['Senior Advisor','المستشار الأول'],n:['H.E. Tijani Haddad','معالي الوزير التيجاني الحداد'],b:['Former Minister of Tourism of Tunisia; President of the World Federation of Travel Journalists and Writers (FIJET)','وزير سياحة أسبق بالجمهورية التونسية، ورئيس المنظمة العالمية للصحفيين وكتّاب السياحة']},
    {r:['Vice President','نائب الرئيس'],n:['Mr. Wissam El-Soueifi','الأستاذ وسام السويفي'],b:['Pioneer of the hospitality and tourism industry','أحد رواد صناعة الضيافة والسياحة']},
    {r:['Secretary-General','الكاتب العام'],n:['Mr. Mondher Ben Amor','الأستاذ المنذر بن عمر'],b:['Senior official in the Tunisian administration and government, media and communication expert, former North Africa representative of the Dallah Albaraka investment group','من كبار الكوادر السامية في الإدارة والحكومة التونسية، خبير في الإعلام والاتصال، وممثل مجموعة دلة البركة للاستثمار بشمال أفريقيا سابقاً']},
    {r:['Treasurer','أمين المال'],n:['Mr. Hatem Ben Larbi Tlili','الأستاذ حاتم بن العربي التليلي'],b:['Pioneer of the travel and tourism industry','أحد رواد صناعة الأسفار والسياحة']},
    {r:['Board Member','عضو مجلس الإدارة'],n:['H.E. Ambassador Noureddine Mezni','سعادة السفير نور الدين مازني'],b:['International affairs expert, former official spokesperson at the United Nations and the African Union','خبير في الشؤون الدولية، والمتحدث الرسمي سابقاً لدى كل من الأمم المتحدة والاتحاد الأفريقي']},
    {r:['Board Member','عضو مجلس الإدارة'],n:['H.E. Saber Ben Salem Bouati','معالي الوزير صابر بن سالم بوعطي'],b:['Former Minister of Youth and Sports of Tunisia, professor and lawyer, sports law expert and sports arbitrator','وزير شباب ورياضة أسبق بالجمهورية التونسية، وأستاذ ومحامٍ لدى الدوائر القضائية التونسية، وخبير في القوانين الرياضية ومحكّم رياضي']},
    {r:['Board Member','عضو مجلس الإدارة'],n:['Mr. Lotfi Ben Hédi Mechergui','الأستاذ لطفي بن الهادي مشرقي'],b:['Pioneer of the hospitality and tourism industry','أحد رواد صناعة الضيافة والسياحة']},
    {r:['Board Member','عضو مجلس الإدارة'],n:['Ms. Ahlem Lammouchi','الأستاذة أحلام اللموشي'],b:['Legal counsel before the competent courts and international arbitrator','مستشارة قانونية لدى الدوائر القضائية المختصة ومحكّم دولي']},
    {r:['Board Member','عضو مجلس الإدارة'],n:['Mr. Riadh Ben Boubaker Aziz','الأستاذ رياض بن بوبكر عزيز'],b:['International advisor in economics, tourism and intra-regional trade across North Africa, the Sahel and Sub-Saharan Africa','مستشار وخبير دولي في الاقتصاد والسياحة والتبادل التجاري البيني لدى شمال أفريقيا ودول الساحل وجنوب الصحراء']},
    {r:['Board Member','عضو مجلس الإدارة'],n:['Mr. Yassine Ben Salah Nabli','الأستاذ ياسين بن صالح النابلي'],b:['Specialist in the hospitality and tourism sector','متخصص في قطاع الضيافة والسياحة']},
    {r:['Board Member','عضو مجلس الإدارة'],n:['Mr. Mohamed Ben Ibrahim Missaoui','الأستاذ محمد بن إبراهيم ميساوي'],b:['Specialist in arts and culture, film director','متخصص في الشأن الفني والثقافي ومخرج سينمائي']}
  ],
  news:{
    day:'5', month:['January 2027','جانفي 2027'], date:'2027-01-05',
    theme:['An African, Arab and Asian partnership','شراكة أفريقية عربية آسيوية'],
    title:['Signing of a cooperation protocol between the Afro-Asian People’s Solidarity Organization (AAPSO) and the Union','مراسم توقيع بروتوكول التعاون بين منظمة تضامن الشعوب الأفروآسيوية (AAPSO) والاتحاد الأفريقي العربي للسياحة والأسفار (AAUTT)'],
    place:['Headquarters of the Arab League Educational, Cultural and Scientific Organization (ALECSO), Tunis','مقر المنظمة العربية للتربية والثقافة والعلوم (الألكسو)، تونس'],
    quote:['“Signing this protocol embodies our firm belief that tourism and solidarity are bridges to development and closeness between our peoples.”','«إن توقيع هذا البروتوكول يجسد إيماننا الراسخ بأن السياحة والتضامن جسور للتنمية والتقارب بين شعوبنا»']
  }
};
