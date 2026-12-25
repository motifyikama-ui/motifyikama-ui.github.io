// Ortak üst menü, alt bilgi ve reklam alanları
{
  const TEL = '+905366066588', TEL_TXT = '0 536 606 65 88';
  const IG = 'https://www.instagram.com/motif.koltuk.yikama/';
  const FB = 'https://www.facebook.com/p/motif-koltuk-y%C4%B1kama-van-61590445898466/';
  const WA = 'https://wa.me/905366066588';
  const ico = {
    tel: '<path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2"/>',
    ig: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8" fill="currentColor"/>',
    fb: '<path d="M15 3h-2.5A3.5 3.5 0 0 0 9 6.5V10H6.5v3.5H9V21h3.5v-7.5H15l.5-3.5h-3V7a1 1 0 0 1 1-1H15z"/>',
    wa: '<path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 .8a4 4 0 0 1-1.8-1.8l.8-1-1-2z"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>'
  };
  const svg = (k, s = 20) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ico[k]}</svg>`;
  const pages = [
    ['index.html', 'Ana Sayfa'],
    ['galeri.html', 'Yaptığımız İşler'],
    ['van.html', 'Van Tanıtımı'],
    ['yerler.html', 'Önemli Yerler & Eski Van'],
    ['numaralar.html', 'Önemli Numaralar'],
    ['hava.html', 'Hava Durumu'],
    ['namaz.html', 'Takvim & Namaz & Pusula'],
    ['kuran.html', "Kur'an-ı Kerim"],
    ['esnaf.html', 'Esnaf Rehberi'],
    ['esnaf.html#reklam', 'Reklam Ver'],
    ['uygulama.html', 'Uygulamayı İndir']
  ];
  const here = (location.pathname.split('/').pop() || 'index.html');
  const h = document.getElementById('site-header');
  if (h) {
    h.outerHTML = `<header class="sh">
      <div class="wrap sh-top">
        <a class="sh-logo" href="index.html" aria-label="Motif Koltuk Yıkama ana sayfa"><img src="img/logo.jpg" alt="" width="44" height="44"><span><b>MOTİF</b><small>KOLTUK YIKAMA · VAN</small></span></a>
        <div class="sh-act">
          <a class="btn b1 sh-call" href="tel:${TEL}" aria-label="Ara: ${TEL_TXT}">${svg('tel')}<span>${TEL_TXT}</span></a>
          <button class="sh-menu" type="button" aria-expanded="false" aria-controls="sh-nav" aria-label="Menüyü aç">${svg('menu', 24)}</button>
        </div>
      </div>
      <nav id="sh-nav" aria-label="Site menüsü"><ul>${pages.map(([u, t]) => `<li><a href="${u}"${u === here ? ' aria-current="page"' : ''}>${t}</a></li>`).join('')}</ul></nav>
    </header>`;
    const b = document.querySelector('.sh-menu'), n = document.getElementById('sh-nav');
    b.addEventListener('click', () => { const o = n.classList.toggle('open'); b.setAttribute('aria-expanded', o); b.setAttribute('aria-label', o ? 'Menüyü kapat' : 'Menüyü aç'); });
  }

  const f = document.getElementById('site-footer');
  if (f) {
    f.outerHTML = `<footer class="sf"><div class="wrap">
      <div style="display:flex;align-items:center;gap:12px"><img src="img/logo.jpg" alt="" width="52" height="52" style="border-radius:50%;background:#fff"><div><b style="font:900 19px Montserrat,sans-serif;color:#fff">MOTİF</b> Koltuk Yıkama<br>Van · <a href="tel:${TEL}">${TEL_TXT}</a></div></div>
      <div class="soc">
        <a href="${IG}" target="_blank" rel="noopener" aria-label="Instagram">${svg('ig', 22)}</a>
        <a href="${FB}" target="_blank" rel="noopener" aria-label="Facebook">${svg('fb', 22)}</a>
        <a href="${WA}" target="_blank" rel="noopener" aria-label="WhatsApp">${svg('wa', 22)}</a>
      </div>
    </div></footer>
    <a class="float" href="tel:${TEL}" aria-label="Motif Koltuk Yıkama'yı ara">${svg('tel', 28)}</a>`;
  }

  // Reklam alanları: önce ücretli reklamlar, sonra "reklam verin" çağrısı
  const ads = [
    { paid: true, href: 'index.html', img: 'img/reklam1.jpg', title: 'Motif Koltuk Yıkama', text: 'Buharlı, yerinde koltuk ve yatak yıkama. Hemen arayın: ' + TEL_TXT },
    { paid: false, href: 'esnaf.html#reklam', title: 'Bu alana reklam verin', text: 'İşletmenizi Van\'da daha çok kişiye tanıtın. Bilgi: ' + TEL_TXT }
  ];
  document.querySelectorAll('[data-ad]').forEach((el, i) => {
    const a = ads[i % ads.length];
    el.className = 'ad';
    el.setAttribute('aria-label', 'Reklam');
    el.innerHTML = `<a href="${a.href}" class="${a.paid ? 'paid' : ''}">${a.img ? `<img src="${a.img}" alt="" loading="lazy">` : ''}<span class="t"><span class="tag">${a.paid ? 'Reklam' : 'Reklam alanı'}</span><b>${a.title}</b><small>${a.text}</small></span><span class="btn ${a.paid ? 'b2' : 'b1'}">${a.paid ? 'İncele' : 'Reklam ver'}</span></a>`;
  });
}
