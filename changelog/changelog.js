/* Bahasa dan tema halaman riwayat versi, dipilih sebelum halaman tampil. Aturannya sama dengan asaiko.work:
   cookie `bahasa` menang; tanpa cookie = EN bila perangkat tidak berbahasa Indonesia dan zona waktunya bukan WIB/WITA/WIT. */
(function () {
  'use strict';
  var html = document.documentElement, ZONA = ['Asia/Jakarta', 'Asia/Pontianak', 'Asia/Makassar', 'Asia/Jayapura'];

  function bahasaAwal() {
    var m = null, ls = navigator.languages || [navigator.language], zona;
    try { m = /(?:^|;\s*)bahasa=(id|en)(?:;|$)/.exec(document.cookie); } catch (e) { /* cookie diblokir */ }
    if (m) return m[1];
    for (var i = 0; i < ls.length; i++) if (/^(id|in)(-|$)/i.test(String(ls[i] || ''))) return 'id';
    try { zona = Intl.DateTimeFormat().resolvedOptions().timeZone; } catch (e) { /* zona waktu tidak diketahui */ }
    return ZONA.indexOf(zona) >= 0 ? 'id' : 'en';
  }
  function pasang(b) {
    html.lang = b;
    if (!document.body) return;
    document.title = document.body.getAttribute('data-judul-' + b);
    document.querySelectorAll('[data-bahasa]').forEach(function (t) { t.setAttribute('aria-pressed', String(t.getAttribute('data-bahasa') === b)); });
  }
  function simpan(b) {
    var a = '; Path=/; Max-Age=31536000; SameSite=Lax';
    if (/(^|\.)asaiko\.work$/.test(location.hostname)) a += '; Domain=asaiko.work';
    if (location.protocol === 'https:') a += '; Secure';
    try { document.cookie = 'bahasa=' + b + a; } catch (e) { /* berlaku untuk halaman ini saja */ }
  }

  var tema = null, tombolTema;
  try { tema = localStorage.getItem('theme'); } catch (e) { /* penyimpanan diblokir */ }
  var gelap = tema === 'dark' || (tema !== 'light' && matchMedia('(prefers-color-scheme: dark)').matches);
  function warnai() {
    html.setAttribute('data-theme', gelap ? 'dark' : 'light');
    if (tombolTema) tombolTema.setAttribute('aria-pressed', String(gelap));
  }

  warnai();
  pasang(bahasaAwal());
  document.addEventListener('DOMContentLoaded', function () {
    pasang(html.lang);
    document.querySelectorAll('[data-bahasa]').forEach(function (t) {
      t.addEventListener('click', function () { var b = t.getAttribute('data-bahasa'); simpan(b); pasang(b); });
    });
    tombolTema = document.getElementById('tema');
    warnai();
    tombolTema.addEventListener('click', function () {
      gelap = !gelap;
      warnai();
      try { localStorage.setItem('theme', gelap ? 'dark' : 'light'); } catch (e) { /* berlaku untuk halaman ini saja */ }
    });
  });
})();
