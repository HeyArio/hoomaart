'use strict';
// One header and one footer for every public page. Pages carry empty <header id="top"> and <footer id="foot">.
(() => {
  const t = (fa, en) => '<span class="fa">' + fa + '</span><span class="en">' + en + '</span>';
  const here = location.pathname;
  const links = [['/for/collectors', 'مجموعه‌دار', 'Collectors'], ['/for/artists', 'هنرمند', 'Artists'], ['/for/investors', 'سرمایه‌گذار', 'Investors'], ['/gallery', 'مجموعه', 'Collection']];
  const mark = '<svg class="mark" viewBox="169 54 261 116" aria-hidden="true"><path fill-rule="evenodd" d="M170.4 108.3 L171.7 109.6 L174.2 110.4 L178.8 113.3 L187.5 120 L196.7 130 L202.1 137.5 L207.5 146.2 L218.8 167.5 L220 167.5 L238.3 157.9 L252.5 152.5 L253.8 152.5 L264.2 149.2 L266.2 149.2 L277.5 146.7 L285.4 146.2 L285.8 145.8 L306.2 145.8 L306.7 146.2 L315 146.7 L317.5 147.5 L322.5 147.9 L330.8 150 L332.5 150 L344.2 153.8 L345.4 153.8 L346.7 154.6 L347.9 154.6 L352.5 156.7 L357.1 157.9 L366.7 162.5 L369.6 163.3 L373.8 165.8 L377.5 167.1 L378.8 165.8 L383.8 155 L390.8 142.5 L394.6 136.7 L401.7 127.5 L409.2 119.6 L415.4 114.6 L423.3 109.6 L424.2 109.6 L427.9 107.5 L425.8 106.7 L414.6 107.1 L407.5 109.2 L403.3 111.2 L399.2 114.2 L393.8 115.8 L387.9 115 L380 111.2 L376.2 110 L372.1 109.6 L371.7 110.8 L375 114.2 L377.9 119.2 L379.2 125 L378.8 128.3 L377.9 130.8 L372.9 136.7 L370 138.3 L366.2 139.6 L360.4 139.6 L360 139.2 L355.8 139.2 L355.4 138.8 L345.8 137.9 L333.3 135.4 L322.5 132.1 L317.5 129.6 L312.9 125.4 L312.9 124.6 L310.8 121.7 L309.2 115 L309.2 111.2 L309.6 110.8 L309.6 107.5 L310.4 103.8 L313.3 97.9 L318.3 93.3 L324.2 90.4 L336.7 87.1 L336.7 86.2 L334.6 84.6 L331.2 83.8 L328.8 83.8 L328.3 83.3 L316.2 83.3 L314.2 82.5 L311.2 79.6 L309.6 77.1 L306.2 70 L305.4 67.1 L304.6 66.2 L304.6 65.4 L303.8 64.6 L301.2 58.8 L300 57.5 L297.5 56.7 L295.8 57.5 L293.8 60.4 L288.8 71.2 L287.9 74.2 L286.2 77.5 L283.8 80.8 L280.4 82.9 L265.8 83.8 L260.8 85 L259.6 86.2 L259.6 87.1 L270 90 L277.1 93.3 L280.4 95.8 L283.3 99.2 L286.7 105.4 L287.5 108.8 L287.5 116.2 L286.7 118.3 L286.7 120 L284.2 124.6 L279.6 129.2 L272.5 132.9 L265 135 L255.8 136.2 L241.7 139.6 L238.8 139.6 L238.3 140 L230 139.6 L226.7 138.8 L223.3 136.7 L219.6 132.9 L217.5 127.9 L217.5 122.9 L218.3 119.2 L219.2 118.3 L220.4 115 L222.9 112.1 L223.8 109.6 L218.3 110.4 L212.5 113.8 L207.5 115.8 L202.9 115.8 L201.2 115 L200 115 L197.1 113.3 L195.8 113.3 L192.9 111.2 L190 110.4 L187.9 109.2 L183.8 107.9 L181.7 107.9 L179.6 107.1 L172.5 107.1 L170.4 107.9 Z"/></svg>';
  const top = document.getElementById('top');
  if (top) {
    top.className = 'top';
    top.innerHTML = '<a class="brand" href="/" aria-label="Hoomaa Private Club">' + mark + t('هوما کلاب', 'Hoomaa Private Club') + '</a>' +
      '<nav class="nav" id="nav" aria-label="Main">' + links.map(([h, fa, en]) => '<a href="' + h + '"' + (here === h ? ' aria-current="page"' : '') + '>' + t(fa, en) + '</a>').join('') + '<a class="btn primary cta-m" href="/join">' + t('تماس با ما', 'Get in touch') + '</a></nav>' +
      '<a class="btn primary sm cta-d" href="/join">' + t('تماس با ما', 'Get in touch') + '</a>' +
      '<div class="seg" id="langBtn" role="group" aria-label="Language"><button type="button" data-lang="fa" aria-label="فارسی">FA</button><button type="button" data-lang="en" aria-label="English">EN</button></div>' +
      '<button class="menu" id="menuBtn" type="button" aria-label="Menu" aria-expanded="false" aria-controls="nav"><i></i><i></i></button>';
    const btn = top.querySelector('#menuBtn');
    const setMenu = (o) => { top.classList.toggle('open', o); btn.setAttribute('aria-expanded', String(o)); };
    btn.addEventListener('click', () => setMenu(!top.classList.contains('open')));
    top.querySelector('#nav').addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
    const onScroll = () => top.classList.toggle('solid', scrollY > 24);
    addEventListener('scroll', onScroll, { passive: true }); onScroll();
  }
  const foot = document.getElementById('foot');
  if (foot) {
    foot.className = 'foot';
    foot.innerHTML = '<div class="wrap"><div class="fcols">' +
      '<div><a class="brand" href="/">' + mark + t('هوما کلاب', 'Hoomaa Private Club') + '</a><p>' + t('خریدار منتخب، اثر گزیده و فضای خاص، در یک شب.', 'Selected buyers, selected works and a remarkable space, in one evening.') + '</p></div>' +
      '<div><b>' + t('برای شما', 'For you') + '</b>' + links.slice(0, 3).map(([h, fa, en]) => '<a href="' + h + '">' + t(fa, en) + '</a>').join('') + '</div>' +
      '<div><b>' + t('هوما کلاب', 'Hoomaa Private Club') + '</b><a href="/gallery">' + t('مجموعه', 'Collection') + '</a><a href="/wall">' + t('اثر روی دیوار شما', 'A work on your wall') + '</a><a href="/join">' + t('همکاری', 'Work with us') + '</a></div>' +
      '<div><b>' + t('تماس', 'Contact') + '</b><a href="https://wa.me/989123800864" target="_blank" rel="noopener">' + t('واتس‌اپ', 'WhatsApp') + '</a><a href="mailto:info@nazarbanai.com" dir="ltr">info@nazarbanai.com</a></div>' +
      '</div><div class="fend"><span>' + t('تهران', 'Tehran') + '</span><span dir="ltr">hoomaart.ir</span></div></div>';
  }
})();
