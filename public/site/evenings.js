// Everything that changes from evening to evening lives here. The page itself knows none of it.
// Add an evening and it gets its own page (#evening-<id>) and its place in the archive, newest first.
//
// Credit: give every work its artist:t('…','…'). Until then a work goes by its number and the evening it was shown at, and the
// artists are named together, never next to one work as if it were theirs. The page never guesses. The moment an artist is filled
// in here, the name is written large beside the work everywhere.
//   titled:true   only when title is the artist's own title. Titles without it are working names and are never shown.
//                 For a work the artist left untitled: title:t('بدون عنوان','Untitled') with titled:true.
//   from          whose collection a work comes from.
//   Also known to the label: year, medium, w and h (cm), edition, frame, story. With w and h a work hangs at its true size in the rooms.
//   room:false    for a photograph that shows more than the work itself: it is not offered in a room.
//   home          the room a work opens in: 'old', 'modern' or 'night' (without it: night). The guest can change it.
//   ratio, px     the photograph's shape, its width divided by its height, and its width in pixels; tools/pictures.py prints both. So its
//                 place is held before it arrives, and a work is never drawn larger than its photograph.
//   alt           what one sees in the picture, in a sentence, for guests who cannot see it. It names nobody.
//
// wall    the one deep colour of this evening's walls. The words on it are light. glow: the same colour under a lamp, as red,green,blue.
//         plaster: a picture of the bare wall behind the names. Without it the page paints the wall itself.
// photo   the way in, on the first page: work is the painting seen from outside. tall is for phones, wide for computers:
//         lit and dark are the same photograph with the light on and off; near is the painting alone, laid exactly over itself.
//         box: where near lies in the photograph (left, top, width in per cent, angle); at: the painting's middle (left, top).
//         With only lit, the photograph is simply shown. An evening without photo is fine too.
// letters the wall of names and the evening's own name, drawn by tools/names.py. Without them the names are written out.
// works   in the order they hang; the first is number 1. A work on a plinth gets a screen of its own between the others.
// lines   what stands under the names.
// scenes  a work alone under its own light, filling a screen: tall and wide for a work on a plinth, tall and framed for one on a wall.
//         tall is 390 by 844 in shape, wide 1280 by 844; framed is the work in its frame, ratio its shape.
// show    home: the works that get a screen of their own on the first page. room: the work that hangs in a room there. visit: the work chosen first on the visit page.
// artists in order of family name, and what each one showed; titles are written as the owner gave them.
// views   photographs of the room itself, after the works: name is the line above them, list the pictures. They are shown whole, on a
//         computer in pairs of one height, so an even number looks best. alt says what one sees and names nobody.
//
// Films, both optional: film:{id,ratio,length,name} is shown right after the evening's name, clips:[the same, …] further down.
//   tools/film.py makes the files from the original and prints the line to put here.
//   silent:true when a film has no sound: the page then says so. one:true when phones and computers share one file (there is no -m).
// After adding pictures to i/, run python3 tools/pictures.py public/site/i once: it makes the light copies.
{
const t=(fa,en)=>({fa,en}),s='/site/i/scene/';
window.EVENINGS=[
 {id:'first',wall:'#17256f',glow:'112,136,248',plaster:s+'wall.webp',name:t('شب نخست','The First Evening'),iso:'2026-12-25',date:t('جمعه ۴ دی ۱۴۰۵','Friday, 25 December 2026'),
  sponsor:t('هنگوین','Hangowin'),
  facts:[[t('زمان','When'),t('جمعه ۴ دی ۱۴۰۵، ساعت ۱۹ تا ۲۱','Friday, 25 December 2026, 19:00 to 21:00')],[t('مکان','Where'),t('آگرا هال، ساختمان\u00a0آگرا، آجودانیه، تهران','Agra Hall, Agra\u00a0Building, Ajudanieh,\u00a0Tehran')],[t('حامی شب','Sponsor of the evening'),t('هنگوین','Hangowin')],[t('ورود','Entry'),t('فقط با دعوت','By invitation only')]],
  photo:{work:'shore',alt:t('باغی در شب. پشت شیشه، نقاشی روشنی از زنان جارو به دست دیده می‌شود.','A garden at night. Behind the glass, one lit painting of women with brooms.'),
   tall:{lit:s+'court-tall.webp',dark:s+'court-tall-dark.webp',near:s+'shore-near.webp',box:[35.286,45.297,38.157,0],at:[54.364,54.851]},
   wide:{lit:s+'court-wide.webp',dark:s+'court-wide-dark.webp',near:s+'shore-near.webp',box:[35.278,27.192,38.167,0],at:[54.19,45.89]}},
  letters:{names:'/site/i/names-first.svg',sign:'/site/i/sign-first.svg'},
  lines:[t('آثار دوازده هنرمند، به ترتیب نام خانوادگی.','Works by twelve artists, in order of family name.'),t('حدود پنجاه مهمان هم بودند؛ نامشان نزد ما می‌ماند.','About fifty guests came. Their names stay with us.'),t('جمعه، چهارم دی‌ماه ۱۴۰۵، تهران','Friday, 25 December 2026, Tehran')],
  film:{id:'first-hall',ratio:.5625,length:'1:48',silent:true,one:true,name:t('سالن، پیش از آمدن مهمانان','The hall, before the guests came')},
  views:{name:t('نماهایی از سالن','Views of the hall'),list:[
   {img:'/site/i/view-mirror.jpg',ratio:1.3333,alt:t('دیواری روشن با یک اثر آینه‌ای در قاب سیاه. بازتاب نورش روی کف خاکستری افتاده است.','A lit wall with one work of mirror glass in a black frame. Its reflections lie across the grey floor.')},
   {img:'/site/i/view-corner.jpg',ratio:.75,alt:t('گوشه‌ای سفید از سالن. نیم‌تنهٔ طلایی‌رنگ با شیرهای روی سرش، روی پایه‌ای سیاه.','A white corner of the hall. The gold-coloured bust, with lions on its head, on a black plinth.')},
   {img:'/site/i/view-three.jpg',ratio:1.3333,alt:t('سه قاب سیاه و باریک کنار هم روی دیوار، زیر یک نور. در هر کدام، پیکره‌ای کوچک به رنگ طلا.','Three narrow black frames side by side under one light. In each, a small figure the colour of gold.')},
   {img:'/site/i/view-window.jpg',ratio:1.3333,alt:t('پارچه‌ای بلند در جعبه‌ای شیشه‌ای، کنار پنجره. پشت شیشه، دیوارهای آجری باغ.','A long cloth in a glass case beside the window. Behind the glass, the brick walls of the garden.')}]},
  scenes:{lions:{tall:s+'lions.webp',wide:s+'lions-wide.webp'},'gold-field':{tall:s+'gold-field-wall.webp',framed:s+'gold-field-framed.webp',ratio:1.22}},
  show:{home:['lions','gold-field'],room:'landscape',visit:'white-on-white'},
  works:[
   {id:'shore',title:t('ساحل','The shore'),category:'painting',ratio:1.425,px:1284,img:'/site/i/shore-whole.jpg',
    alt:t('شش زن پابرهنه با پیراهن‌های صورتی و بنفش، جارو به دست روی تکه‌ای سبز در میان آب. پشت سرشان کوه‌های تیره.','Six barefoot women in pink and violet dresses, with long brooms, on a patch of green in the middle of water. Dark mountains behind them.')},
   {id:'blue-rhythm',title:t('ریتم آبی','Blue rhythm'),category:'painting',ratio:1.006,px:994,home:'modern',
    alt:t('شکل‌های فیروزه‌ای، چفت در هم، روی زمینهٔ سیاه، با نقطه‌های سفید و زرد میانشان.','Turquoise shapes fitted closely together on black, with white and yellow dots between them.')},
   {id:'red-rhythm',title:t('ریتم قرمز','Red rhythm'),category:'painting',ratio:.99,px:1012,home:'old',
    alt:t('نوارهای پهن سرخ با نقطه‌های ریز، که سطح سفید را به شکل‌هایی با لکه‌های آبی روشن بخش می‌کنند.','Broad red bands set with tiny dots, dividing a white ground into shapes with pale blue centres.')},
   {id:'landscape',title:t('منظره','The landscape'),category:'other',ratio:1.443,px:1297,home:'modern',
    alt:t('سیاه و سفید: زمینی چین‌خورده مثل پارچه یا مو، از خط‌های نازک بی‌شمار.','Black and white: land folded like cloth or hair, made of countless fine lines.')},
   {id:'paper-and-colour',title:t('کاغذ و رنگ','Paper and colour'),category:'other',year:'2025',ratio:1.386,px:672,home:'old',img:'/site/i/first-sheet.jpg',
    alt:t('روی کاغذ سفید: سوسن‌های صورتی و نارنجی، گل‌های آبی، دو طوطی سبز، یک خرگوش قهوه‌ای، چند پرنده و پروانه.','On white paper: pink and orange lilies, blue flowers, two green parrots, a brown rabbit, a few birds and butterflies.')},
   {id:'gold-field',title:t('زمین طلایی','The gold field'),artist:t('حمید پازوکی','Hamid Pazouki'),from:t('از یک مجموعهٔ خصوصی','from a private collection'),category:'painting',ratio:1.238,px:921,
    alt:t('سطحی زبر به رنگ خاک و طلا: شکلی بزرگ با گوشه‌های گرد و در میانه‌اش یک بیضی با لکه‌های کوچک رنگ.','A rough surface the colour of earth and gold: one large shape with rounded corners, and at its centre an oval with small spots of colour.')},
   {id:'white-on-white',title:t('سفید روی سفید','White on white'),category:'other',ratio:1.397,px:788,img:'/site/i/white-in-frame.jpg',
    alt:t('نوارهای باریک سفید، روی هم و در هم، در قابی سفید و گود. فقط سایه‌ها آن‌ها را از هم جدا می‌کنند.','Narrow white strips, over and across one another, in a deep white frame. Only their shadows tell them apart.')},
   {id:'stone',title:t('سنگ','Stone'),category:'other',ratio:1.013,px:762,home:'old',
    alt:t('سیاه و سفید: شکلی مثل صخره یا تنهٔ درختی کهن با لبه‌های شکافته، از خط‌های نازک.','Black and white: a form like rock or the trunk of an old tree, its edges splintered, made of fine lines.')},
   {id:'lions',title:t('تندیس تاج شیرها','The bust with the lions'),category:'sculpture',ratio:.6516,px:460,img:'/site/i/bust-alone.webp',thumb:'/site/i/p-bust.webp',cut:true,
    alt:t('نیم‌تنه‌ای فلزی به رنگ طلایی و بدون چشم. نام سلسله‌های تاریخ ایران روی سینه‌اش نوشته شده است و روی سرش، بر صفحه‌ای گرد، شیرها در نبردند.','A gold-coloured metal bust without eyes. The names of dynasties from Iran’s history are written across its chest, and lions fight on a round plate on its head.')},
   {id:'arm',title:t('اثر آویخته','The hanging work'),category:'other',ratio:.818,px:965,room:false,
    alt:t('برگی بلند، بالا صورتی و پایین زرد، آویخته در قابی سرخ و باز. پیکرهایی در هم پیچیده‌اند و بازویی سرخ با نخ‌های رنگی از قاب بیرون آمده است.','A tall sheet, pink above and yellow below, hanging in an open red frame. Figures are wound together, and a red arm with coloured threads reaches out of the frame.')},
   {id:'second-sheet',title:t('برگ دوم','The second sheet'),category:'other',year:'2025',ratio:1.384,px:696,home:'old',
    alt:t('روی کاغذ سفید: سوسن‌های نارنجی و گل‌های گرد صورتی، چند پرندهٔ کوچک قهوه‌ای، پروانه‌ها و یک پرندهٔ بزرگ‌تر آبی.','On white paper: orange lilies and round pink flowers, small brown birds, butterflies and one larger blue bird.')},
   {id:'hillside',title:t('باد روی تپه','Wind on the hill'),category:'other',ratio:1.585,px:1192,home:'modern',
    alt:t('سیاه و سفید: دامنه‌ای ناهموار زیر آسمانی تیره، از خط‌های نازک بی‌شمار.','Black and white: a rough slope under a dark sky, made of countless fine lines.')},
   {id:'white-relief',title:t('قاب سفید','The white frame'),category:'other',ratio:.992,px:1015,
    alt:t('سطحی سفید در قابی سفید، با ردیف‌هایی از برش‌های کوتاه عمودی که فقط از سایه‌شان پیداست.','A white surface in a white frame, with rows of short vertical slits that show only by their shadows.')},
   {id:'cloth-1',title:t('پارچهٔ بلند','The long cloth'),category:'other',ratio:3,px:1500,img:'/site/i/scroll-1.jpg',
    alt:t('پارچه‌ای بلند و سفید با پیکرهایی از نخ رنگی. یکی دستهٔ چیزی مثل یک مگس‌کش بزرگ سبز را گرفته که گروهی روی آن لمیده‌اند؛ دیگران کنارش نشسته‌اند.','A long white cloth with figures in coloured thread. One holds the handle of something like a huge green fly swatter, on which a crowd is lying; others sit beside it.')},
   {id:'cloth-2',title:t('پارچهٔ بلند دوم','The second long cloth'),category:'other',ratio:3.125,px:1500,img:'/site/i/scroll-2.jpg',
    alt:t('پارچه‌ای بلند و سفید با ردیفی از پیکرها از نخ رنگی، بیشترشان نشسته، روی تکه‌های پارچهٔ سرخ، خاکستری و سبز.','A long white cloth with a row of figures in coloured thread, most of them seated, over pieces of red, grey and green fabric.')}],
  // a Persian title is not translated
  artists:[['محمد احصایی','Mohammad Ehsaei','بدون عنوان','Untitled'],['حمید پازوکی','Hamid Pazouki','از یک مجموعهٔ خصوصی','From a private collection'],['محبوبه خان‌بابایی','Mahboobeh Khanbabaei','بدون عنوان','Untitled'],['پارمیس خوشنویس','Parmis Khoshnevis','دو اثر بدون عنوان','Two untitled works'],['سوده داود','Soudeh Davoud','از یک مجموعهٔ خصوصی','From a private collection'],['بابک سلیمانی','Babak Soleimani','منظومه شمسی','Solar System'],['قدرت‌الله عاقلی','Ghodratollah Agheli','از یک مجموعهٔ خصوصی','From a private collection'],['مهسا عرب‌زاده','Mahsa Arabzadeh','سرخی من از تو'],['احسان گرمسیری','Ehsan Garmsiri','از مجموعهٔ «تبر»','From the Tabar series'],['پیمان مهدی‌زاده','Peyman Mehdizadeh','بدون عنوان، اکریلیک روی بوم','Untitled, acrylic on canvas'],['شیرین میرجمالی','Shirin Mirjamali','سرخی من از تو'],['هیچا','Hicha','بدون عنوان','Untitled']].map(a=>({...t(a[0],a[1]),work:t(a[2],a[3]||a[2])}))}];
// Who is behind Hooma Art: a page of its own on the first page, just before the artists. people are named with their role, in both
// languages; without a name the page is hidden. line is the one sentence above the names, in the voice of the house: never words put into somebody's mouth.
window.WHO={line:t('نام شما نزد ما می‌ماند. این هم نام ما.','Your name stays with us. Here are ours.'),
 people:[{name:t('نیوشا نیکزاد','Niusha Nikzad'),role:t('بنیان‌گذار','Founder')},{name:t('سامان سالور','Saman Salour'),role:t('هم‌بنیان‌گذار','Co-founder')}]};
// the evening still to come: no date is shown until there is one
window.NEXT={name:t('شب بعدی','the next evening')};
// the evening the first page opens on to
window.NOW='first';
}
