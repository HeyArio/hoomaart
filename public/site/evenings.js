// Everything that changes from month to month lives here. Add an evening and it gets its own page (#evening-<id>)
// and its place in the archive, newest first. Nothing below is known by the page itself.
// A work uses the same fields as the admin form: title, artist, medium, category, year, w, h (cm), ratio, story, img.
// Credit: give every work its artist:t('…','…'). Add titled:true only when title is the artist's own title; for a work the
// artist left untitled, write title:t('بدون عنوان','Untitled') with titled:true. from says whose collection a work with no title given comes from. Without them the page never guesses: the work
// goes by its number and the evening it was shown at, and the artists are named together, never next to one work as if it were theirs. The titles below without titled are working names.
// wall: the one colour all of this evening's walls are painted in, here and on the landing page. Deep and dark: the words on it are light.
// The main picture on the landing page (the living room, the pupil, the first on the long wall) changes every day by itself: each artist
// has a day in turn. A work without its artist yet has a day of its own, with the names of all the evening's artists beside it.
// After a work that has its artist, up to two more follow by other artists, again only ones that have theirs.
// facts: the ones called When and Where are also shown on the opening picture, so keep those two names.
// Films, both optional: film:{id,ratio,length,name} is shown right after the opening picture, clips:[the same, …] further down.
//   tools/film.py makes the files from the original and prints the line to put here.
// After adding pictures to i/, run tools/pictures.py once: it makes the light copies phones load.
// Optional extras: cut (a sculpture without its background), words (what is written on it, listed under its story).
// Optional, so one work is not repeated everywhere: show says which works (by id) suit each part of the site:
//   home (the living room until a work has its artist, and the first in turn after that), visit (hung under the lamp first), hosts (up to four, for the hall).
//   curtain is the picture behind the curtain in the archive. Without them: the first works on the wall, and photo.
{
const t=(fa,en)=>({fa,en});
window.EVENINGS=[
 {id:'first',wall:'#17256f',name:t('شب اول','The First Evening'),iso:'2026-12-25',date:t('جمعه ۴ دی ۱۴۰۵','Friday, 25 December 2026'),
  sponsor:t('هنگوین','Hangowin'),
  facts:[[t('زمان','When'),t('جمعه ۴ دی ۱۴۰۵، ساعت ۱۹ تا ۲۱','Friday, 25 December 2026, 19:00 to 21:00')],[t('مکان','Where'),t('آگرا هال، ساختمان آگرا، آجودانیه، تهران','Agra Hall, Agra Building, Ajudanieh, Tehran')],[t('میزبان','Host'),t('Hoomaa Private Club','Hoomaa Private Club')],[t('حامی شب','Sponsor of the evening'),t('هنگوین','Hangowin')],[t('ورود','Entry'),t('فقط با دعوت','By invitation only')]],
  photo:{focus:.58,wide:'/site/i/court.jpg',tall:'/site/i/court-tall.jpg',alt:t('حیاط در شب. از پشت شیشه، نقاشی روشنی از زنان جارو به دست دیده می‌شود.','The courtyard at night. Through the glass, one lit painting of women with brooms.')},
  curtain:{wide:'/site/i/gold-wall.jpg',tall:'/site/i/gold-wall-tall.jpg'},
  show:{home:'gold-field',visit:'white-on-white',hosts:['blue-rhythm','landscape','paper-and-colour','stone']},
  works:[
   {id:'shore',title:t('ساحل','The shore'),category:'painting',ratio:1.433},
   {id:'blue-rhythm',title:t('ریتم آبی','Blue rhythm'),category:'painting',ratio:1.006},
   {id:'red-rhythm',title:t('ریتم قرمز','Red rhythm'),category:'painting',ratio:.99},
   {id:'landscape',title:t('منظره','The landscape'),category:'other',ratio:1.443},
   {id:'paper-and-colour',title:t('کاغذ و رنگ','Paper and colour'),category:'other',year:'2025',ratio:1.371,story:t('امضای روی اثر: ELLY','signed ELLY')},
   {id:'gold-field',title:t('زمین طلایی','The gold field'),artist:t('حمید پازوکی','Hamid Pazouki'),from:t('کالکشن شخصی','Private collection'),category:'painting',ratio:1.238},
   {id:'white-on-white',title:t('سفید روی سفید','White on white'),category:'other',ratio:1.384},
   {id:'stone',title:t('سنگ','Stone'),category:'other',ratio:1.013},
   {id:'lions',title:t('تندیس تاج شیرها','The bust with the lions'),category:'sculpture',ratio:.45,img:'/site/i/bust.webp',thumb:'/site/i/p-bust.webp',cut:true,story:t('نام سلسله‌ها روی سینه حک شده.','The dynasties are engraved on the chest.'),
    words:[t('هخامنشیان','Achaemenid'),t('اشکانیان','Parthian'),t('ساسانیان','Sasanian'),t('عباسیان','Abbasid'),t('سلجوقیان','Seljuk'),t('تیموریان','Timurid'),t('صفویان','Safavid'),t('افشاریان','Afsharid')],alt:t('نیم‌تنه‌ای فلزی به رنگ طلایی و بدون چشم. روی سرش شیرها در نبردند و نام سلسله‌ها بر سینه‌اش حک شده است.','A gold-coloured metal bust without eyes. Lions fight on a plate on its head, and the names of dynasties are engraved on its chest.')},
   {id:'arm',title:t('اثر آویخته','The hanging work'),category:'other',ratio:.818,story:t('آویخته در میان سالن. دستی از قاب بیرون زده است.','Hung in the middle of the room. An arm has left the frame.')},
   {id:'second-sheet',title:t('برگ دوم','The second sheet'),category:'other',year:'2025',ratio:1.384,story:t('امضای روی اثر: ELLY','signed ELLY')},
   {id:'hillside',title:t('باد روی تپه','Wind on the hill'),category:'other',ratio:1.585},
   {id:'white-relief',title:t('قاب سفید','The white frame'),category:'other',ratio:.992},
   {id:'cloth-1',title:t('پارچهٔ بلند','The long cloth'),category:'other',ratio:3,img:'/site/i/scroll-1.jpg',story:t('اثری بلند، گسترده مثل یک نامه.','A long work, laid out like a letter.')},
   {id:'cloth-2',title:t('پارچهٔ بلند دوم','The second long cloth'),category:'other',ratio:3.125,img:'/site/i/scroll-2.jpg'}],
  // what each artist showed, word for word from the evening's page; a Persian title is not translated
  artists:[['مهسا عربزاده','Mahsa Arabzadeh','سرخی من از تو'],['احسان گرمسیری','Ehsan Garmsiri','از مجموعه تبر','From the Tabar series'],['پارمیس خوشنویس','Parmis Khoshnevis','دو اثر بدون عنوان','Two untitled works'],['هیچا','Hicha','بدون عنوان','Untitled'],['محبوبه خان بابایی','Mahboobeh Khanbabaei','بدون عنوان','Untitled'],['شیرین میر جمالی','Shirin Mirjamali','سرخی من از تو'],['بابک سلیمانی','Babak Soleimani','منظومه شمسی','Solar System'],['پیمان مهدی زاده','Peyman Mehdizadeh','بدون عنوان، اکریلیک روی بوم','Untitled, acrylic on canvas'],['قدرت الله عاقلی','Ghodratollah Agheli','کالکشن شخصی','Private collection'],['حمید پازوکی','Hamid Pazouki','کالکشن شخصی','Private collection'],['محمد احصایی','Mohammad Ehsaei','بدون عنوان','Untitled'],['سوده داود','Soudeh Davoud','کالکشن شخصی','Private collection']].map(a=>({...t(a[0],a[1]),work:t(a[2],a[3]||a[2])}))}];
// Who is behind Hooma Art, shown on the landing page just before the invitation. It stays hidden until name, role and words are
// all filled in, in both languages. words is one or two sentences in the person's own voice. photo is optional: a portrait in i/.
window.WHO={name:t('',''),role:t('',''),words:t('',''),photo:''};
// the evening still to come: no date is shown until there is one
window.NEXT={name:t('شب بعدی','The next evening'),photo:{wide:'/site/i/hall-empty.jpg'}};
// the evening the landing page opens on to
window.NOW='first';
}
