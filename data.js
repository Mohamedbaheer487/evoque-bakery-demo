/* Évoque Bakery, Heliopolis - demo content. English opens first.
   Photos: Évoque's Google Maps profile (enhanced). Videos: free Pexels stock clips (display only). Reviews: Google. No prices shown. */
const C = {
 key: 'eb', lang: 'en',
 name: { ar: 'إيفوك', en: 'Évoque' }, sub: { ar: 'بيكري وكافيه · مصر الجديدة', en: 'Bakery & café · Heliopolis' },
 title: { ar: 'إيفوك | بيكري وكافيه وفطار في مصر الجديدة', en: 'Évoque Bakery | Bakery, café & breakfast in Heliopolis' },
 phone: '01205000447', phoneShow: '012 0500 0447', wa: '201205000447',
 soc: [['Instagram', 'https://www.instagram.com/evoque.bakery/'], ['Google Maps', 'https://www.google.com/maps/search/?api=1&query=Evoque+Bakery+Heliopolis']],
 rating: '4.8', ratingTxt: { ar: '1,236 تقييمًا على جوجل', en: '1,236 Google reviews' },
 stats: [{ v: '4.8', ar: 'تقييم جوجل', en: 'Google rating' }, { v: '1,236', ar: 'تقييم', en: 'reviews' }, { v: '7:30', ar: 'فطار من الصبح', en: 'breakfast from' }, { v: '12:30', ar: 'مفتوح لحد', en: 'open until' }],
 marquee: { ar: ['كرواسون', 'إيجز بينديكت', 'تيراميسو دانيش', 'قهوة', 'فطار', 'أماكن للشغل', 'بلكونة', 'مصر الجديدة'], en: ['Croissants', 'Eggs Benedict', 'Tiramisu Danish', 'Specialty coffee', 'Breakfast', 'Work stations', 'Balcony', 'Heliopolis'] },
 hero: { mode: 'cine', wide: 'oven-w', v: ['croissant', 'latte', 'pastries'] },
 cats: [{ id: 'eat', ar: 'الأكل', en: 'Food' }, { id: 'stay', ar: 'المكان', en: 'The space' }],
 services: [
  { id: 'breakfast', cat: 'eat', v: 'benedict', ar: 'فطار', en: 'Breakfast', dAr: 'إيجز بينديكت وأطباق فطار فريش وعيش من الفرن.', dEn: 'Eggs Benedict, fresh breakfast plates and bread from the oven.', meta: [{ ar: 'من 7:30', en: 'From 7:30' }], incAr: ['بيض', 'عيش فريش', 'عصير'], incEn: ['Eggs', 'Fresh bread', 'Juice'] },
  { id: 'bakery', cat: 'eat', v: 'pastries', ar: 'بيكري وحلويات', en: 'Bakery & pastries', dAr: 'كرواسون أفوكادو فيتا وتيراميسو دانيش وماتيلدا.', dEn: 'Avocado feta croissant, Tiramisu Danish and the Matilda.', meta: [{ ar: 'يومي', en: 'Baked daily' }], incAr: ['كرواسون', 'دانيش', 'كيك'], incEn: ['Croissants', 'Danish', 'Cakes'] },
  { id: 'coffee', cat: 'eat', v: 'latte', ar: 'قهوة', en: 'Coffee', dAr: 'قهوة مختصة ولاتيه آرت.', dEn: 'Specialty coffee and latte art.', meta: [{ ar: 'مختصة', en: 'Specialty' }], incAr: ['إسبريسو', 'لاتيه', 'كولد برو'], incEn: ['Espresso', 'Latte', 'Cold brew'] },
  { id: 'work', cat: 'stay', v: 'pour', ar: 'مكان للشغل', en: 'Work stations', dAr: 'مكان هادي وكهربا وإضاءة حلوة للمذاكرة والشغل.', dEn: 'A quiet spot with power outlets and good light to work or study.', meta: [{ ar: 'هادي', en: 'Quiet' }], incAr: ['فيشة كهربا', 'واي فاي', 'إضاءة'], incEn: ['Power outlet', 'Wi-Fi', 'Good light'] },
  { id: 'order', cat: 'stay', v: 'display', ar: 'طلبات وتورت', en: 'Orders & cakes', dAr: 'اطلب بوكسات وتورت للمناسبات مسبقًا.', dEn: 'Pre-order boxes and cakes for occasions.', meta: [{ ar: 'بالحجز', en: 'Pre-order' }], incAr: ['بوكسات', 'تورت', 'استلام'], incEn: ['Boxes', 'Cakes', 'Pick-up'] }
 ],
 works: [
  { v: 'oven', ar: 'الفرن', en: 'The oven', sAr: 'كل يوم', sEn: 'Every morning' },
  { v: 'croissant', ar: 'الكرواسون', en: 'Croissant', sAr: 'طبقات', sEn: 'Layers' },
  { v: 'milk', ar: 'اللاتيه', en: 'Latte', sAr: 'آرت', sEn: 'Art' },
  { v: 'bread', ar: 'العيش', en: 'Bread', sAr: 'من الفرن', sEn: 'Fresh baked' },
  { v: 'straw', ar: 'الحلو', en: 'Sweet', sAr: 'فريش', sEn: 'Fresh' },
  { v: 'pour', ar: 'القهوة', en: 'Coffee', sAr: 'مختصة', sEn: 'Specialty' }
 ],
 wall: [{ img: 'media/g0.jpg', ar: 'إيفوك', en: 'Évoque' }, { img: 'media/g3.jpg', ar: 'الفطار', en: 'Breakfast' }, { img: 'media/g6.jpg' }, { img: 'media/g4.jpg', ar: 'إيجز بينديكت', en: 'Eggs Benedict' }, { img: 'media/g2.jpg' }, { img: 'media/g9.jpg' }, { img: 'media/g8.jpg' }, { img: 'media/g1.jpg' }, { img: 'media/g5.jpg' }],
 why: [
  { ar: 'فطار يفتح النفس', en: 'A breakfast worth waking for', dAr: 'زوارنا بيقولوا: من أحسن أماكن الفطار، والأكل فريش.', dEn: 'Guests call it one of the best places for breakfast, and completely fresh.' },
  { ar: 'مكان للشغل', en: 'Made for working', dAr: 'هادي، من غير زحمة ولا صوت عالي، وفيه كهربا وإضاءة حلوة.', dEn: 'Quiet, no crowded tables or loud music, with outlets and good light.' },
  { ar: 'جوه وبره', en: 'Indoor & outdoor', dAr: 'قعدة جوه وبره وبلكونة في الدور التاني.', dEn: 'Indoor and outdoor seating, plus a second-floor balcony.' },
  { ar: 'نضافة', en: 'Spotless', dAr: 'المكان والحمامات نضاف دايمًا.', dEn: 'The space and bathrooms are always clean.' }
 ],
 reviews: [
  { n: 'Mina Louis', native: true, en: 'Service here is top notch, very clean and has a great atmosphere, the food is next level, especially the turkey sandwich and the Benedict, we also liked the avocado feta croissant. The coffee is delicious.', ar: 'الخدمة ممتازة، المكان نضيف جدًا والجو حلو، والأكل مستوى تاني خصوصًا ساندوتش التركي والبينديكت، وعجبنا كرواسون الأفوكادو فيتا. والقهوة تحفة.' },
  { n: 'Assmaa Rady', native: true, en: 'Awesome breakfast, completely fresh, perfect coffee. An actually quiet cafe to work: no crushed tables, no loud music, comfortable seating, working power outlets and extreme cleanliness.', ar: 'فطار رائع وفريش جدًا وقهوة مظبوطة. كافيه هادي فعلًا للشغل: من غير زحمة ولا موسيقى عالية، وقعدة مريحة وكهربا شغالة ونضافة جدًا.' },
  { n: 'Samer Alwakeel', native: true, en: 'One of the best places for breakfast, all kinds of pastries in addition to amazing coffee. They offer indoor and outdoor seating areas with very nice work stations.', ar: 'من أحسن أماكن الفطار، كل أنواع البيكري وقهوة تحفة. فيه قعدة جوه وبره وأماكن شغل حلوة جدًا.' },
  { n: 'Dina Riad', native: true, en: 'Everything is perfect! The staff are incredibly friendly, the food is absolutely amazing and exceeded my expectations.', ar: 'كل حاجة مثالية! الفريق ودود جدًا والأكل رائع وفاق توقعاتي.' }
 ],
 visit: { addr: { ar: '101 شارع عمر بن الخطاب، الماظة، مصر الجديدة', en: '101 Omar Ibn El-Khattab St, Almazah, Heliopolis' }, hours: { ar: 'كل يوم 7:30 الصبح – 12:30 بالليل', en: 'Every day, 7:30 AM – 12:30 AM' }, map: 'https://www.google.com/maps/search/?api=1&query=30.0880737,31.3447786', q: '30.0880737,31.3447786' },
 form: {
  svcLabel: { ar: 'محتاج إيه؟', en: 'What would you like?' },
  fields: [
   { k: 'date', type: 'date', def: 1, ar: 'اليوم', en: 'Day' },
   { k: 'time', type: 'times', opts: ['08:00', '09:30', '11:00', '14:00', '18:00', '21:00'], ar: 'الساعة', en: 'Time' },
   { k: 'guests', type: 'number', min: 1, def: 2, ar: 'عدد الأشخاص', en: 'People' }
  ]
 },
 T: {
  ar: {
   slogan: 'بيكري وكافيه في مصر الجديدة', navFeat: 'احجز فطارك', navBook: 'احجز ترابيزة',
   heroKick: 'بيكري وكافيه · مصر الجديدة', heroTitle: 'الصبح بيبدأ <em>من هنا.</em>', heroSub: 'كرواسون من الفرن وإيجز بينديكت وقهوة مختصة، ومكان هادي للشغل. احجز ترابيزتك واطلب فطارك قبل ما توصل.',
   heroCta: 'احجز فطارك', heroCta2: 'المنيو',
   svKick: 'عندنا', svTitle: 'فطار، بيكري، <em>وقهوة.</em>', svSub: 'الفيديوهات لقطات توضيحية للعرض.',
   wkKick: 'من المطبخ', wkTitle: 'طازة، <em>كل صباح.</em>',
   glKick: 'إيفوك', glTitle: 'صور حقيقية <em>من المكان.</em>',
   whyKick: 'ليه إيفوك', whyTitle: '4.8 من <em>1,236 تقييم.</em>',
   rvKick: 'الآراء', rvTitle: 'من <em>ضيوفنا.</em>',
   bkKick: 'احجز', bkTitle: 'ترابيزتك، <em>مستنياك.</em>', bkSub: 'ابعت الطلب ونأكدلك على واتساب.',
   st1: 'اختار اليوم والساعة', st2: 'نأكدلك على واتساب', st3: 'تعالى افطر',
   fNotesPh: 'جوه ولا بره؟ محتاج فيشة كهربا؟',
   viKick: 'العنوان', viTitle: 'الماظة، <em>مصر الجديدة.</em>',
   demoNote: 'نموذج تجريبي من Nova Digital Foundry. الصور من صفحة إيفوك على خرائط جوجل (محسّنة)، والفيديوهات لقطات مجانية من Pexels للعرض فقط، والتقييمات من جوجل.'
  },
  en: {
   slogan: 'Bakery & café in Heliopolis', navFeat: 'Book breakfast', navBook: 'Book a table',
   heroKick: 'Bakery & café · Heliopolis', heroTitle: 'Mornings <em>start here.</em>', heroSub: 'Croissants from the oven, Eggs Benedict and specialty coffee, plus a quiet spot to work. Book your table and pre-order breakfast before you arrive.',
   heroCta: 'Book breakfast', heroCta2: 'Menu',
   svKick: 'What we do', svTitle: 'Breakfast, bakery, <em>coffee.</em>', svSub: 'Videos are illustrative clips for display.',
   wkKick: 'From the kitchen', wkTitle: 'Fresh, <em>every morning.</em>',
   glKick: 'Évoque', glTitle: 'Real photos <em>of the place.</em>',
   whyKick: 'Why Évoque', whyTitle: '4.8 from <em>1,236 reviews.</em>',
   rvKick: 'Reviews', rvTitle: 'From <em>our guests.</em>',
   bkKick: 'Book', bkTitle: 'Your table, <em>waiting.</em>', bkSub: 'Send your request and we confirm on WhatsApp.',
   st1: 'Pick a day and time', st2: 'We confirm on WhatsApp', st3: 'Come for breakfast',
   fNotesPh: 'Indoor or outdoor? Need a power outlet?',
   viKick: 'Address', viTitle: 'Almazah, <em>Heliopolis.</em>',
   demoNote: 'A demo by Nova Digital Foundry. Photos are from Évoque\'s Google Maps page (enhanced), videos are free Pexels stock clips for display only, and reviews are from Google.'
  }
 },
 crm: {
  prefix: 'EB', start: 3300, money: true,
  item: { ar: 'حجز', en: 'booking' },
  flow: [{ id: 'new', ar: 'طلب جديد', en: 'Request' }, { id: 'conf', ar: 'مؤكد', en: 'Confirmed' }, { id: 'seated', ar: 'وصل', en: 'Seated' }, { id: 'done', ar: 'خلص', en: 'Done' }],
  doneId: 'done', lostId: 'noshow', lost: { ar: 'مجاش', en: 'No-show' },
  kpi: ['new', 'conf', 'seated'],
  kpiExtra: (I, h) => [[h.lang === 'ar' ? 'أشخاص النهارده' : 'Guests today', I.filter(j => j.date === DB.off(0) && j.status !== 'noshow').reduce((a, j) => a + (+j.guests || 1), 0)]],
  sources: ['website', 'instagram', 'facebook', 'tiktok', 'whatsapp', 'google', 'walkin', 'repeat'],
  fields: [
   { k: 'guests', type: 'number', ar: 'الأشخاص', en: 'People', card: true },
   { k: 'seat', type: 'select', ar: 'المكان', en: 'Seating', card: true, opts: [{ v: 'in', ar: 'جوه', en: 'Indoor' }, { v: 'out', ar: 'بره', en: 'Outdoor' }, { v: 'work', ar: 'مكان شغل', en: 'Work station' }, { v: 'balc', ar: 'البلكونة', en: 'Balcony' }] },
   { k: 'pre', ar: 'طلب مسبق', en: 'Pre-order' },
   { k: 'fav', grp: 'cust', ar: 'المفضل', en: 'Usual order' }
  ],
  blank: { guests: 2, seat: 'in', source: 'instagram' },
  custCol: 'fav',
  line: (j, h) => (j.guests || 1) + (h.lang === 'ar' ? ' أشخاص · ' : ' ppl · ') + h.fv(j, 'seat'),
  msgs: (j, h) => h.lang === 'ar' ? [
   { ar: 'تأكيد', en: 'Confirm', text: `صباح الخير ${j.name}، ترابيزتك في إيفوك (${h.fv(j, 'seat')}) ${h.fmtD(j.date)} الساعة ${j.time || ''}${j.pre ? '، وطلبك هيكون جاهز' : ''}. مستنيينك.` },
   { ar: 'شكر', en: 'Thanks', text: `شكرًا يا ${j.name} على زيارتك لإيفوك! مستنيينك تاني.` }
  ] : [
   { ar: 'تأكيد', en: 'Confirm', text: `Good morning ${j.name}, your table at Évoque (${h.fv(j, 'seat')}) is ${h.fmtD(j.date)} at ${j.time || ''}${j.pre ? ', and your order will be ready' : ''}. See you.` },
   { ar: 'شكر', en: 'Thanks', text: `Thank you ${j.name} for visiting Évoque! See you again soon.` }
  ],
  follow: { days: 14, ar: 'دعوة', en: 'Invite back', msg: (j, h) => h.lang === 'en' ? `Hello ${j.name}, the croissants are fresh out of the oven. Shall we save your usual table this week?` : `أهلًا ${j.name}، الكرواسون طالع من الفرن. نحجزلك ترابيزتك المعتادة الأسبوع ده؟` },
  print: { ar: 'تذكرة الحجز', en: 'Booking slip' },
  T: {
   ar: { newItem: '+ حجز جديد', v_board: 'الحجوزات', s_board: 'من الطلب للزيارة', v_agenda: 'جدول اليوم', s_agenda: 'الترابيزات بالساعة', v_cust: 'الضيوف', bySvc: 'الأكثر طلبًا', d_info: 'الحجز' },
   en: { newItem: '+ New booking', v_board: 'Bookings', s_board: 'From request to visit', v_agenda: 'Day plan', s_agenda: 'Tables by time', v_cust: 'Guests', bySvc: 'Most requested', d_info: 'Booking' }
  },
  seed: [
   { name: 'Laila Osman', phone: '01011223344', services: ['breakfast'], d: 0, time: '09:30', status: 'conf', guests: 2, seat: 'balc', pre: 'Eggs Benedict x2, 2 lattes', source: 'instagram', total: 780, paid: 0 },
   { name: 'Ahmed Rashad', phone: '01122334455', services: ['work', 'coffee'], d: 0, time: '11:00', status: 'seated', guests: 1, seat: 'work', source: 'repeat', fav: 'Flat white, avocado feta croissant' },
   { name: 'Nour & friends', phone: '01233445566', services: ['breakfast'], d: 1, time: '11:00', status: 'new', guests: 5, seat: 'out', source: 'website' },
   { name: 'Mostafa Saleh', phone: '01544556677', services: ['order'], d: 2, time: '18:00', status: 'conf', guests: 1, pre: 'Birthday cake + pastry box', source: 'whatsapp', total: 1600, paid: 800 },
   { name: 'Hana Yasser', phone: '01066778899', services: ['breakfast'], d: 0, time: '08:00', status: 'done', guests: 3, seat: 'in', source: 'google', total: 1150, paid: 1150 },
   { name: 'Yehia Farid', phone: '01277889900', services: ['coffee'], d: -1, status: 'noshow', guests: 2, seat: 'out', source: 'tiktok' }
  ]
 }
};
