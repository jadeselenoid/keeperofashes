/* ============================================================
   KEEPER OF ASHES : KODE UTAMA
   Isi novel ada di data/, pengaturan ada di config.js.
   ============================================================ */
(function () {
  "use strict";

  const K = window.KOA_CONFIG;
  const BAB = window.KOA_CHAPTERS;
  const BUKTI = window.KOA_EVIDENCE;
  const TEMPAT = window.KOA_LOCATIONS;
  const TOKOH = window.KOA_CHARACTERS;

  const $ = (s, a = document) => a.querySelector(s);
  const $$ = (s, a = document) => [...a.querySelectorAll(s)];
  const akar = document.documentElement;
  const jepit = (v, a, b) => Math.min(b, Math.max(a, v));
  const aman = t => String(t == null ? "" : t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const kaya = t => aman(t).replace(/\*([^*]+)\*/g, "<em>$1</em>");
  const gbr = n => "assets/images/" + (/\.[a-z0-9]+$/i.test(n) ? n : n + ".webp");
  const babKe = id => BAB.findIndex(b => b.id === id);

  /* ============ PENYIMPANAN ============ */
  const KUNCI = "keeper-of-ashes:v1";
  const kosong = () => ({ terakhir: null, posisi: {}, selesai: [], simpul: [], bukti: [], lokasi: [], tokoh: [], setelan: {} });
  let data = kosong();
  try { data = Object.assign(data, JSON.parse(localStorage.getItem(KUNCI) || "{}")); } catch (e) { /* penyimpanan rusak atau dilarang: mulai dari awal */ }
  /* Simpanan dari versi lama belum mencatat tokoh: tokoh dari bab yang sudah dibuka tetap terbuka. */
  if (!data.versi) {
    data.tokoh = TOKOH.filter(t => data.posisi[t.bab] || data.selesai.includes(t.bab)).map(t => t.id);
    data.versi = 2;
  }
  const S = Object.assign({}, K.setelanAwal, data.setelan);
  if (!("kurangiGerak" in data.setelan) && matchMedia("(prefers-reduced-motion: reduce)").matches) S.kurangiGerak = true;
  const simpan = () => { try { localStorage.setItem(KUNCI, JSON.stringify(data)); } catch (e) { /* mode privat */ } };
  const aturSetelan = (k, v) => { S[k] = v; data.setelan[k] = v; simpan(); };

  /* ============ KEADAAN CERITA ============ */
  const sudahSelesai = id => K.bukaSemua || data.selesai.includes(id);
  const babTerbuka = i => K.bukaSemua || !K.kunciBab || i <= 0 || data.selesai.includes(BAB[i].id) || data.selesai.includes(BAB[i - 1].id);
  const punyaBukti = id => K.bukaSemua || data.bukti.includes(id);
  const punyaTempat = id => K.bukaSemua || !K.kunciTempat || data.lokasi.includes(id);
  const tokohTerbuka = t => K.bukaSemua || t.bab < 0 || data.tokoh.includes(t.id);
  const majuBab = b => sudahSelesai(b.id) ? 1 : (data.posisi[b.id] || {}).maju || 0;
  const katanya = new Map();
  /* Keterangan waktu sebuah bab, diambil dari baris `waktu`. Tulis `tahun: "..."` di bab untuk menggantinya. */
  const tahun = id => {
    const b = BAB[babKe(id)] || {}, n = [...new Set((String(b.waktu).match(/Perjanjian [^.]*/) || [""])[0].match(/\d+/g) || [])];
    return b.tahun || (n.length ? `${I.tahun}${n.length > 1 ? "s" : ""} ${n.length > 1 ? n[0] + " – " + n[n.length - 1] : n[0]}` : I.tanpaTahun);
  };
  const menit = b => {
    if (!katanya.has(b.id)) katanya.set(b.id, b.teks.replace(/\[\[.*?\]\]/g, "").split(/\s+/).length);
    return Math.max(1, Math.round(katanya.get(b.id) / K.kataPerMenit));
  };

  /* ============ KABAR KECIL ============ */
  function kabar(html, klik, jenis) {
    const el = document.createElement(klik ? "button" : "div");
    el.className = "pesan" + (jenis ? " " + jenis : "");
    el.innerHTML = html;
    if (klik) { el.type = "button"; el.onclick = () => { el.remove(); keluarkanKabar(); klik(); }; }
    if (jenis) { antreKabar.push(el); return keluarkanKabar(); }
    $("#kabar").append(el); hitungMundur(el, 4200);
  }
  const hitungMundur = (el, ms) => setTimeout(() => { el.classList.add("pergi"); setTimeout(() => { el.remove(); keluarkanKabar(); }, 650); }, ms);
  /* Temuan muncul satu per satu. Sisanya menunggu giliran supaya tidak ada yang terlewat, dan benda didahulukan. */
  const antreKabar = [];
  function keluarkanKabar() {
    if (!antreKabar.length || $(".temuan", $("#kabar"))) return;
    const k = antreKabar.findIndex(e => e.classList.contains("benda")), el = antreKabar.splice(Math.max(0, k), 1)[0];
    $("#kabar").append(el); hitungMundur(el, 4500);
  }

  /* ============ SUARA ============ */
  const Suara = (() => {
    let ctx = null, hidup = false, musikKini = "", latarKini = "", babKini = null, utamaAda = null;
    const lewatGain = /^https?:$/.test(location.protocol) && (window.AudioContext || window.webkitAudioContext);

    class Lapis {
      constructor(volume) { this.volume = volume; this.kini = null; this.src = ""; this.posisi = {}; }
      /* Lagu yang ditinggalkan dilanjutkan dari tempat terakhir, bukan dari awal. */
      ingat() { const e = this.kini && this.kini.el; if (e) this.posisi[this.src] = e.duration - e.currentTime > 12 ? e.currentTime : 0; }
      buat(src) {
        const el = new Audio();
        el.preload = "auto"; el.src = src;
        const p = { el, v: 0, tujuan: 0, laju: 1, gain: null };
        if (ctx) {
          try {
            const s = ctx.createMediaElementSource(el);
            p.gain = ctx.createGain(); p.gain.gain.value = 0;
            s.connect(p.gain).connect(ctx.destination);
          } catch (e) { p.gain = null; }
        }
        el.addEventListener("timeupdate", () => {
          if (this.kini === p && el.duration > 12 && el.duration - el.currentTime < 3) this.main(this.src, 3, true);
        });
        el.addEventListener("ended", () => { if (this.kini === p) this.main(this.src, 1, true); });
        aktif.add(p);
        return p;
      }
      main(src, detik = 2.4, ulang = false) {
        if (!ulang && src === this.src && this.kini) { this.kini.tujuan = 1; return; }
        if (!ulang) this.ingat();
        if (this.kini) { this.kini.tujuan = 0; this.kini.laju = 1 / detik; this.kini = null; }
        this.src = src;
        if (!src) return;
        const p = this.buat(src);
        p.lapis = this; p.tujuan = 1; p.laju = 1 / detik;
        this.kini = p;
        if (!ulang && this.posisi[src]) p.el.currentTime = this.posisi[src];
        const j = p.el.play();
        if (j) j.catch(() => { /* berkas tidak ada atau belum boleh diputar */ });
        jalan();
      }
      henti() { this.ingat(); if (this.kini) { this.kini.tujuan = 0; this.kini.laju = 2; this.kini = null; } this.src = ""; jalan(); }
    }
    const aktif = new Set();
    let jam = 0;
    function jalan() {
      if (jam) return;
      let t0 = performance.now();
      jam = setInterval(() => {
        const t = performance.now(), dt = Math.min(.2, (t - t0) / 1000); t0 = t;
        for (const p of aktif) {
          const arah = Math.sign(p.tujuan - p.v);
          if (arah) p.v = arah > 0 ? Math.min(p.tujuan, p.v + dt * p.laju) : Math.max(p.tujuan, p.v - dt * p.laju);
          terap(p);
          if (p.tujuan === 0 && p.v === 0) { p.el.pause(); p.el.removeAttribute("src"); p.el.load(); aktif.delete(p); }
        }
        if (!aktif.size) { clearInterval(jam); jam = 0; }
      }, 50);
    }
    function terap(p) {
      const v = Math.sin(p.v * Math.PI / 2) * p.lapis.volume();
      if (p.gain) p.gain.gain.value = v; else p.el.volume = jepit(v, 0, 1);
    }
    const musik = new Lapis(() => S.volumeMusik);
    const latar = new Lapis(() => S.volumeLatar);

    /* Lagu utama dicari sekali. Kalau berkasnya belum ada, musik bawaan yang dipakai. */
    function cariUtama() {
      if (utamaAda !== null) return;
      if (!K.laguUtama) { utamaAda = false; return; }
      utamaAda = "dicari";
      const a = new Audio();
      a.preload = "metadata";
      /* Pemeriksa dilepas dulu, supaya tidak menahan unduhan lagu yang akan diputar. */
      const hasil = ada => { a.onloadedmetadata = a.onerror = null; a.removeAttribute("src"); a.load(); utamaAda = ada; perbarui(); };
      a.onloadedmetadata = () => hasil(true);
      a.onerror = () => hasil(false);
      a.src = K.laguUtama;
    }
    function perbarui() {
      if (!hidup) return;
      const diBab = akar.dataset.layar === "baca";
      const lain = diBab && (K.laguUtamaDi === "pembuka" || (K.laguUtamaDi === "dominan" && (K.babMusikLain || []).map(String).includes(String(babKini))));
      const pakaiUtama = utamaAda && !lain;
      if (!(pakaiUtama && utamaAda === "dicari")) musik.main(pakaiUtama ? K.laguUtama : K.musik[musikKini] || "");
      latar.main(K.suaraLatar[latarKini] || "");
    }
    function ikon() {
      const b = $("#ikon-suara");
      b.setAttribute("aria-pressed", hidup);
      b.setAttribute("aria-label", hidup ? "Mute Sound" : "Unmute Sound");
      b.title = hidup ? "Mute Sound" : "Unmute Sound";
    }
    function nyala() {
      if (hidup) return;
      if (lewatGain && !ctx) { try { ctx = new lewatGain(); } catch (e) { ctx = null; } }
      if (ctx) ctx.resume();
      hidup = true; cariUtama(); perbarui(); ikon();
    }
    function mati() { hidup = false; musik.henti(); latar.henti(); ikon(); }

    const kolam = {};
    let ketikAkhir = 0;
    function efek(nama, kuat = .6) {
      if (!hidup || !S.efek || !K.efek[nama]) return;
      if (nama === "ketik") { const t = performance.now(); if (t - ketikAkhir < 75) return; ketikAkhir = t; }
      const d = K.efek[nama], k = kolam[nama] = kolam[nama] || { i: 0, el: [] };
      const n = Math.max(d.length, nama === "ketik" ? 6 : 2);
      const i = k.i++ % n;
      const el = k.el[i] = k.el[i] || new Audio(d[i % d.length]);
      el.volume = kuat;
      try { el.currentTime = 0; } catch (e) { /* belum termuat */ }
      const j = el.play(); if (j) j.catch(() => {});
    }
    document.addEventListener("visibilitychange", () => {
      if (!hidup) return;
      for (const p of aktif) document.hidden ? p.el.pause() : p.el.play().catch(() => {});
    });
    return {
      efek, nyala, mati, ikon,
      volume() { for (const p of aktif) terap(p); },
      suasana(m, l, bab) { musikKini = m; latarKini = l; babKini = bab; perbarui(); },
      get hidup() { return hidup; }
    };
  })();

  $("#ikon-suara").onclick = () => {
    if (Suara.hidup) { aturSetelan("bisu", true); Suara.mati(); }
    else { aturSetelan("bisu", false); Suara.nyala(); }
    const s = $("#s-suara"); if (s) s.checked = Suara.hidup;
  };
  /* Suara baru boleh menyala sesudah pembaca menyentuh sesuatu. */
  const sentuhan = e => {
    if (e.type === "keydown" && ["Tab", "Shift", "Control", "Alt", "Meta", "Escape"].includes(e.key)) return;
    if (e.target.closest && e.target.closest("#ikon-suara")) return lepas();
    lepas();
    if (!S.bisu) Suara.nyala();
  };
  const lepas = () => { document.removeEventListener("click", sentuhan, true); document.removeEventListener("keydown", sentuhan, true); };
  document.addEventListener("click", sentuhan, true);
  document.addEventListener("keydown", sentuhan, true);

  /* ============ SUASANA ============ */
  let latarKe = 0, latarSrc = "";
  function gantiLatar(src) {
    if (src === latarSrc) return;
    latarSrc = src;
    const im = new Image();
    im.onload = () => {
      if (src !== latarSrc) return;
      const l = $$(".latar");
      l[latarKe].classList.remove("tampil");
      latarKe = 1 - latarKe;
      l[latarKe].style.backgroundImage = `url("${src}")`;
      l[latarKe].classList.add("tampil");
    };
    im.src = src;
  }
  const Cuaca = (() => {
    const c = $("#cuaca"), g = c.getContext("2d");
    let jenis = "", b = [], w = 0, h = 0, raf = 0, t0 = 0, d = 1;
    const N = { debu: 46, kabut: 9, hujan: 150, salju: 80, daun: 16, abu: 62, bara: 54 };
    const acak = (a, z) => a + Math.random() * (z - a);
    function lahir(p, awal) {
      p.x = acak(-.1, 1.1) * w; p.z = acak(.35, 1); p.f = acak(0, 6.28); p.r = acak(0, 6.28); p.u = 0; p.umur = acak(5, 13);
      p.y = awal ? acak(0, h) : jenis === "bara" ? h + 10 : -20;
      if (jenis === "debu") { p.y = acak(0, h); p.u = awal ? acak(0, p.umur) : 0; }
      if (jenis === "kabut") { p.y = acak(.35, 1) * h; p.x = awal ? acak(-.3, 1.1) * w : -.45 * w; p.R = acak(.18, .4) * w; }
      return p;
    }
    function ukur() { d = Math.min(1.5, devicePixelRatio || 1); w = innerWidth; h = innerHeight; c.width = w * d; c.height = h * d; g.setTransform(d, 0, 0, d, 0, 0); }
    function gambar(t) {
      raf = requestAnimationFrame(gambar);
      if (t - t0 < 30) return;
      const dt = Math.min(.06, (t - t0) / 1000); t0 = t;
      g.clearRect(0, 0, w, h);
      const cahaya = getComputedStyle(akar).getPropertyValue("--cahaya");
      const T = t / 1000;
      if (jenis === "hujan") { g.strokeStyle = "rgba(190,205,230,.26)"; g.lineWidth = 1; g.beginPath(); }
      for (const p of b) {
        if (jenis === "hujan") {
          p.y += (900 * p.z + 300) * dt; p.x -= 130 * dt;
          g.moveTo(p.x, p.y); g.lineTo(p.x + 3 * p.z, p.y - 24 * p.z);
          if (p.y > h + 30) lahir(p);
          continue;
        }
        if (jenis === "debu") {
          p.u += dt; p.x += Math.sin(T * .4 + p.f) * 7 * dt; p.y -= 4 * p.z * dt;
          const a = Math.sin(Math.PI * Math.min(1, p.u / p.umur)) * .5 * p.z;
          g.fillStyle = `rgba(${cahaya},${a})`; g.beginPath(); g.arc(p.x, p.y, 1.5 * p.z, 0, 7); g.fill();
          if (p.u > p.umur) lahir(p);
        } else if (jenis === "kabut") {
          p.x += 16 * p.z * dt;
          const q = g.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.R);
          q.addColorStop(0, "rgba(190,198,212,.075)"); q.addColorStop(1, "rgba(190,198,212,0)");
          g.fillStyle = q; g.fillRect(p.x - p.R, p.y - p.R, p.R * 2, p.R * 2);
          if (p.x - p.R > w) { lahir(p); p.x = -p.R; }
        } else if (jenis === "salju") {
          p.y += 42 * p.z * dt; p.x += Math.sin(T * .7 + p.f) * 16 * dt;
          g.fillStyle = `rgba(232,238,250,${.6 * p.z})`; g.beginPath(); g.arc(p.x, p.y, 2.3 * p.z, 0, 7); g.fill();
          if (p.y > h + 10) lahir(p);
        } else if (jenis === "bara") {
          p.y -= 52 * p.z * dt; p.x += Math.sin(T * 1.3 + p.f) * 24 * dt;
          const a = jepit(p.y / h, 0, 1) * (.55 + .45 * Math.sin(T * 7 + p.f));
          g.fillStyle = `rgba(255,${130 + 70 * p.z | 0},70,${a})`; g.beginPath(); g.arc(p.x, p.y, 1.7 * p.z, 0, 7); g.fill();
          g.fillStyle = `rgba(255,110,40,${a * .16})`; g.beginPath(); g.arc(p.x, p.y, 7 * p.z, 0, 7); g.fill();
          if (p.y < -10) lahir(p);
        } else {
          const daun = jenis === "daun";
          p.y += (daun ? 44 : 24) * p.z * dt; p.x += (Math.sin(T * .8 + p.f) * 28 + (daun ? 20 : 6)) * dt; p.r += dt * (daun ? 1.1 : .7);
          g.save(); g.translate(p.x, p.y); g.rotate(p.r); g.scale(1, Math.cos(T * .9 + p.f));
          g.fillStyle = daun ? `rgba(${165 + 30 * p.z | 0},${78 + 22 * p.z | 0},38,${.75 * p.z})` : `rgba(196,190,184,${.5 * p.z})`;
          g.beginPath();
          if (daun) { g.moveTo(-7 * p.z, 0); g.quadraticCurveTo(0, -6 * p.z, 8 * p.z, 0); g.quadraticCurveTo(0, 6 * p.z, -7 * p.z, 0); }
          else { g.moveTo(-3 * p.z, -1); g.lineTo(1, -2.4 * p.z); g.lineTo(3.4 * p.z, 1); g.lineTo(-1, 2 * p.z); }
          g.fill(); g.restore();
          if (p.y > h + 20) lahir(p);
        }
      }
      if (jenis === "hujan") g.stroke();
    }
    function atur(j) {
      if (j !== undefined && j !== jenis) { jenis = j; b = Array.from({ length: Math.round((N[j] || 0) * (innerWidth < 860 ? .6 : 1)) }, () => lahir({}, true)); }
      cancelAnimationFrame(raf); g.clearRect(0, 0, w, h);
      if (!S.kurangiGerak && b.length && !document.hidden) { t0 = performance.now(); raf = requestAnimationFrame(gambar); }
    }
    ukur();
    addEventListener("resize", ukur);
    document.addEventListener("visibilitychange", () => atur());
    return { atur };
  })();
  function suasana({ sisi, gambar, cuaca, musik, latar, bab }) {
    akar.dataset.sisi = sisi;
    gantiLatar(gambar);
    Cuaca.atur(cuaca);
    Suara.suasana(musik, latar, bab);
  }
  function pasangSetelan() {
    akar.dataset.tema = S.tema;
    akar.dataset.gerak = S.kurangiGerak ? "kurang" : "penuh";
    akar.style.setProperty("--ukuran", S.ukuran + "px");
    const m = $('meta[name="theme-color"]'); if (m) m.content = S.tema === "terang" ? "#d5d0c6" : "#0a0d15";
  }

  /* ============ TULISAN DARI CONFIG ============ */
  document.title = K.judul;
  $$("[data-judul]").forEach(e => { e.textContent = K.judul; });
  $$("[data-penulis]").forEach(e => { e.textContent = K.penulis; });
  $$("[data-tagline]").forEach(e => { e.textContent = K.tagline; });
  $(".penulis").textContent = K.barisPenulis || K.penulis;
  const I = K.istilah;
  const LUKIS = {
    embers: '<path fill="currentColor" stroke="none" d="M14 14.6c2.500 0 3.500 1.900 4.900 3.500 1.500 1.700 1.500 4.500-.9 5.200-1.600.4-2.500-.6-4-.6s-2.400 1-4 .6c-2.400-.7-2.400-3.500-.9-5.200 1.400-1.600 2.400-3.500 4.900-3.500zM10.700 6.500c1.300 0 2.100 1.400 2.100 3.200s-.8 3.200-2 3.200-2.100-1.400-2.100-3.200.8-3.200 2-3.200zM17.300 6.500c1.200 0 2 1.400 2 3.200s-.9 3.200-2.100 3.200-2-1.400-2-3.200.8-3.200 2.100-3.200zM5.600 11.500c1.100-.4 2.300.6 2.900 2.200s.2 3.100-.9 3.500-2.300-.6-2.900-2.200-.2-3.100.9-3.500zM22.400 11.500c1.100.4 1.500 1.900.9 3.500s-1.800 2.600-2.900 2.200-1.500-1.900-.9-3.500 1.800-2.600 2.900-2.200zM9.800 5.800L10 2.800l1.500 2.900zM18.200 5.800L18 2.800l-1.500 2.900zM4.200 10.900L3.400 8.300l2.300 2.100zM23.800 10.900l.8-2.600-2.300 2.100z"/>',
    keepers: '<path d="M6 5l5 4h6l5-4-1 9-3 3-1 5-3 2-3-2-1-5-3-3zM10.500 14l2.500 1.500M17.500 14L15 15.500"/>',
    remains: '<path d="M5 11h18v12H5zM5 11l2.500-6h13L23 11M5 16h18M12.500 14.500h3v3.500h-3z"/>',
    borders: '<path d="M4 7l6.500-2.500 7 2.500L24 4.500V21l-6.500 2.500-7-2.500L4 23.500zM10.500 4.500V21M17.500 7v16.500"/>',
    setelan: '<path d="M4 24h20M6 24V11c0-4 4-7 8-7s8 3 8 7v13"/><path fill="currentColor" stroke="none" transform="translate(6.6 9.6) scale(.53)" d="M14 14.6c2.500 0 3.500 1.900 4.900 3.500 1.500 1.700 1.500 4.500-.9 5.200-1.600.4-2.500-.6-4-.6s-2.400 1-4 .6c-2.400-.7-2.400-3.500-.9-5.200 1.400-1.600 2.400-3.500 4.900-3.500zM10.700 6.500c1.300 0 2.100 1.400 2.100 3.200s-.8 3.200-2 3.200-2.100-1.400-2.100-3.200.8-3.200 2-3.200zM17.300 6.500c1.200 0 2 1.400 2 3.200s-.9 3.200-2.100 3.200-2-1.400-2-3.200.8-3.200 2.100-3.200zM5.600 11.500c1.100-.4 2.300.6 2.900 2.200s.2 3.100-.9 3.500-2.300-.6-2.900-2.200-.2-3.100.9-3.500zM22.400 11.500c1.100.4 1.500 1.900.9 3.500s-1.800 2.600-2.900 2.200-1.500-1.900-.9-3.500 1.800-2.600 2.900-2.200zM9.800 5.800L10 2.800l1.500 2.900zM18.200 5.800L18 2.800l-1.500 2.900zM4.200 10.900L3.400 8.300l2.300 2.100zM23.800 10.900l.8-2.600-2.300 2.100z"/>',
    kunci: '<path d="M8 13h12v10H8zM10.500 13V9.500a3.500 3.500 0 0 1 7 0V13M14 17v2.500"/>'
  };
  const svg = i => `<svg viewBox="0 0 28 28" aria-hidden="true">${i}</svg>`;
  const RUTE = [["embers", I.daftarBab], ["keepers", I.tokoh], ["remains", I.arsip], ["borders", I.peta]];
  $("#navigasi").innerHTML = RUTE.map(([r, i]) => `<a href="#/${r}" data-rute="${r}">${svg(LUKIS[r])}<b>${aman(i.nama)}</b><small>${aman(i.arti)}</small></a>`).join("")
    + `<button type="button" data-buka="setelan">${svg(LUKIS.setelan)}<b>${aman(I.setelan.nama)}</b><small>${aman(I.setelan.arti)}</small></button>`;
  RUTE.forEach(([r, i]) => { $("#j-" + r).textContent = i.nama; $("#" + r + " .arti").textContent = i.arti; });

  /* ============ PEMBUKA ============ */
  $(".lambang").src = K.sampul.lambang; $(".lambang-kecil").src = K.sampul.lambangKecil; $(".lukisan-sampul").src = K.sampul.lukisan;
  const kutipKe = Math.floor(Math.random() * K.kutipan.length);
  function renderPembuka() {
    const q = K.kutipan[kutipKe];
    $("#kutipan").textContent = q ? "“" + q + "”" : "";
    const t = data.terakhir != null && BAB[babKe(data.terakhir)];
    const isi = (i, extra) => `<b>${aman(i.nama)}</b><small>${aman(extra || i.arti)}</small>`;
    $("#menu-pembuka").innerHTML =
      (t ? `<a class="utama" href="#/baca/${t.id}">${isi(I.lanjut, t.label)}</a>` : `<a class="utama" href="#/baca/${BAB[0].id}/awal">${isi(I.mulai)}</a>`)
      + `<a href="#/embers">${isi(I.daftarBab)}</a>`
      + `<button type="button" data-buka="setelan">${isi(I.setelan)}</button>`;
    suasanaPembuka();
  }
  const suasanaPembuka = () => suasana({ sisi: "vaernholm", gambar: innerWidth < innerHeight ? K.sampul.layarTegak : K.sampul.layar, cuaca: "bara", ...K.suasanaLuar });
  addEventListener("resize", () => { if (akar.dataset.layar === "pembuka") suasanaPembuka(); });
  $("#sampul").onclick = () => { $("#sampul").classList.toggle("terbalik"); Suara.efek("halaman"); };
  $("#pembuka").addEventListener("pointermove", e => {
    if (S.kurangiGerak || e.pointerType === "touch") return;
    const s = $("#sampul").style;
    s.setProperty("--mx", (e.clientX / innerWidth * 2 - 1).toFixed(3));
    s.setProperty("--my", (e.clientY / innerHeight * 2 - 1).toFixed(3));
  });

  /* ============ DAFTAR BAB ============ */
  function renderEmbers() {
    const n = BAB.filter(b => sudahSelesai(b.id)).length;
    $("#ringkas-maju").textContent = `${n} Of ${BAB.length} Embers Kept`;
    let html = "";
    BAB.forEach((b, i) => {
      const buka = babTerbuka(i), usai = sudahSelesai(b.id), m = majuBab(b);
      const status = usai ? I.selesai : !buka ? I.terkunci : m > 0 ? I.terbuka : I.belum;
      const isi = `${buka ? `<img class="gbr" src="${gbr(b.gambar)}" alt="" loading="lazy" width="88" height="58">` : `<span class="gbr">${svg(LUKIS.kunci)}</span>`}
        <span class="jdl">${b.label !== b.judul ? `<small>${aman(b.label)}</small>` : ""}<b>${aman(b.judul)}</b></span>
        <span class="ket"><b>${aman(status)}</b>${!usai && m > 0 ? Math.round(m * 100) + "% Read" : menit(b) + " Min"}</span>
        ${m > 0 ? `<span class="garis" style="width:${m * 100}%"></span>` : ""}`;
      const kls = usai ? "usai" : buka ? "terbuka" : "terkunci";
      html += buka ? `<a class="baris-bab ${kls}" href="#/baca/${b.id}" data-i="${i}">${isi}</a>`
        : `<div class="baris-bab ${kls}" title="Finish ${aman(BAB[i - 1].label)} To Unlock">${isi}</div>`;
    });
    $("#daftar-bab").innerHTML = html;
    const t = data.terakhir != null ? Math.max(0, babKe(data.terakhir)) : 0;
    lihatBab(t);
  }
  function lihatBab(i) {
    const b = BAB[i], k = $(".kaca");
    if (k.dataset.i === String(i)) return;
    k.dataset.i = i;
    akar.dataset.sisi = b.sisi;
    const im = new Image(); im.src = gbr(b.gambar); im.alt = "";
    k.append(im);
    requestAnimationFrame(() => requestAnimationFrame(() => im.classList.add("tampil")));
    while (k.children.length > 3) k.firstChild.remove();
    $(".jendela-bab p").textContent = b.waktu;
  }
  ["pointerover", "focusin"].forEach(ev => $("#daftar-bab").addEventListener(ev, e => { const a = e.target.closest("a[data-i]"); if (a) lihatBab(+a.dataset.i); }));

  /* ============ TOKOH ============ */
  let tokohKini = null, wujud = 0;
  function gayaTutup(t) {
    if (!t.tutup || sudahSelesai(t.tutup.sampaiBab)) return "";
    const arah = t.tutup.sisi === "kanan" ? "90deg" : "270deg";
    return `--tutup:linear-gradient(${arah},#000 56%,transparent 74%)`;
  }
  /* `wajah` di data/characters.js: [x, y, tinggi, putar]. Tengah kepala, puncak rambut, dan tinggi kepala sampai dagu dalam persen gambar, putaran dalam derajat. */
  const gayaPotret = t => {
    const [x, y, h, r] = t.wajah || [50, 7, 22, 0], z = 60 / h, w = z * 89.6;
    return `width:${w.toFixed(1)}%;left:${(50 - x * w / 100).toFixed(1)}%;top:${(12 - y * z).toFixed(1)}%;transform-origin:${x}% ${y}%;transform:rotate(${r || 0}deg);`;
  };
  /* Sosok besar di tengah: tinggi kepala dan letak puncak rambut disamakan untuk semua tokoh, jadi semuanya tampil setengah badan. */
  const sosok = (berkas, t, alt, ukur) => {
    const [x, y, h, , tengah = x] = ukur || t.wajah || [50, 7, 22], z = 24.2 / h;
    return `<div class="badan-sosok"><img class="sosok" src="${gbr(berkas)}" alt="${alt}" style="height:${(z * 100).toFixed(1)}%;top:${(8 - y * z).toFixed(1)}%;translate:-${tengah}% 0" width="840" height="1050"></div>`;
  };
  function renderKeepers(id) {
    const ada = TOKOH.find(t => t.id === id && tokohTerbuka(t));
    if (!ada || ada.id !== tokohKini) wujud = 0;
    const kenal = TOKOH.filter(tokohTerbuka);
    tokohKini = ada ? ada.id : (kenal.find(t => t.id === tokohKini) || kenal[0] || { id: null }).id;
    const belum = !tokohKini, t = TOKOH.find(x => x.id === tokohKini) || TOKOH[0];
    const g2 = t.gambar2 && sudahSelesai(t.gambar2.bab) ? t.gambar2 : null;
    const berkas = g2 && wujud ? g2.berkas : t.gambar;
    const cat = (t.catatan || []).filter(c => sudahSelesai(c.bab));
    const kutip = t.kutipan && (t.kutipan.bab < 2 || sudahSelesai(t.kutipan.bab));
    $("#panggung-tokoh").classList.toggle("belum-kenal", belum);
    $("#panggung-tokoh").innerHTML = belum ? `
      <div class="relung"><div class="nyala"></div>${sosok(t.gambar, t, "")}<div class="kabut"></div></div>
      <div class="riwayat berbingkai jatidiri"><h3>${aman(I.terkunci)}</h3><p class="gelar">No Keeper Met Yet</p><div class="pembatas"></div><p class="desk">Tokoh muncul di sini setelah kamu bertemu mereka di dalam cerita.</p>
        <a class="tombol" href="#/baca/${(BAB[babKe(data.terakhir)] || BAB[0]).id}">Start Reading</a></div>` : `
      <div class="relung" data-s="${t.sisi}" style="${gayaTutup(t)}">
        <div class="nyala"></div>
        ${sosok(berkas, t, aman(t.nama), g2 && wujud ? g2.wajah : null)}
        <div class="kabut"></div>
      </div>
      <div class="riwayat berbingkai jatidiri">
        <h3>${aman(t.nama)}</h3><p class="gelar">${aman(t.gelar)}</p><div class="pembatas"></div>
        <p class="desk">${kaya(t.deskripsi)}</p>
        ${g2 ? `<button class="tombol" type="button" id="ganti-wujud">${wujud ? "First Form" : aman(g2.label)}</button>` : ""}
      </div>
      <div class="riwayat berbingkai lini">
        <h4>Timeline</h4><div class="pembatas"></div>
        ${cat.length ? `<ul>${cat.map(c => `<li><span>${aman(tahun(c.bab))}</span>${kaya(c.teks)}</li>`).join("")}</ul>` : `<p class="hampa">Nothing Kept Yet</p>`}
        ${kutip ? `<blockquote>“${kaya(t.kutipan.teks)}”</blockquote>` : ""}
      </div>`;
    $("#deret-tokoh").innerHTML = TOKOH.map(x => {
      const buka = tokohTerbuka(x);
      return `<button type="button" class="arca${buka ? "" : " gelap"}" data-t="${x.id}" data-s="${x.sisi}" aria-pressed="${x.id === tokohKini}" aria-label="${buka ? aman(x.nama) : "Locked Character"}" title="${buka ? aman(x.nama) : aman(I.terkunci)}"><img src="${gbr(x.gambar)}" alt="" loading="lazy" style="${gayaPotret(x)}${x.tutup && !sudahSelesai(x.tutup.sampaiBab) ? "-webkit-mask-image:linear-gradient(90deg,#000 56%,transparent 74%);mask-image:linear-gradient(90deg,#000 56%,transparent 74%)" : ""}"></button>`;
    }).join("");
    akar.dataset.sisi = t.sisi;
  }
  $("#keepers").addEventListener("click", e => {
    if (e.target.closest("#ganti-wujud")) { wujud = 1 - wujud; Suara.efek("halaman"); return renderKeepers(tokohKini); }
    const a = e.target.closest(".arca"); if (!a) return;
    const t = TOKOH.find(x => x.id === a.dataset.t);
    if (!tokohTerbuka(t)) return kabar(`${aman(I.terkunci)}. This character appears in <b>${aman((BAB[babKe(t.bab)] || {}).label)}</b>.`);
    Suara.efek("halaman", .4);
    history.replaceState(null, "", "#/keepers/" + t.id);
    renderKeepers(t.id);
    const b = $(`.arca[data-t="${t.id}"]`); if (b) b.focus({ preventScroll: true });
  });

  /* ============ ARSIP ============ */
  const JENIS = { semua: "All", surat: "Letters", berkas: "Documents", catatan: "Notes", potret: "Paintings & Maps", maklumat: "Decrees", benda: "Objects" };
  let saring = "semua";
  const daftarBukti = () => BUKTI.filter(b => saring === "semua" || b.jenis === saring);
  const sempit = () => matchMedia("(max-width:1100px)").matches;
  let pilih = null;
  function renderRemains() {
    const ada = j => BUKTI.filter(b => (j === "semua" || b.jenis === j) && punyaBukti(b.id)).length;
    const semua = j => BUKTI.filter(b => j === "semua" || b.jenis === j).length;
    $("#ringkas-bukti").textContent = `${ada("semua")} Of ${BUKTI.length} Found`;
    $("#saring-bukti").innerHTML = Object.entries(JENIS).filter(([k]) => semua(k))
      .map(([k, v]) => `<button type="button" data-j="${k}" aria-pressed="${k === saring}"><b>${v}</b><span>${ada(k)}/${semua(k)}</span></button>`).join("");
    const d = daftarBukti();
    if (!d.some(b => b.id === pilih && punyaBukti(b.id))) pilih = (d.find(b => punyaBukti(b.id)) || {}).id || null;
    $("#meja").innerHTML = d.map(b => punyaBukti(b.id)
      ? `<button type="button" class="sisa" data-id="${b.id}" data-jenis="${b.jenis}" aria-pressed="${b.id === pilih}"><span class="petak"><img src="${gbr(b.gambar)}" alt="" loading="lazy" width="960" height="720"></span><b>${aman(b.judul)}</b></button>`
      : `<button type="button" class="sisa" disabled><span class="petak">${svg(LUKIS.kunci)}</span><b>${aman(I.terkunci)}</b></button>`).join("");
    renderRincian();
  }
  function renderRincian() {
    const b = BUKTI.find(x => x.id === pilih);
    $("#rincian").innerHTML = b
      ? `<img src="${gbr(b.gambar)}" alt="${aman(b.judul)}"><div class="isi"><h3>${aman(b.judul)}</h3><p class="asal">Found In ${aman(tahun(b.bab))}</p><div class="pembatas"></div><p>${kaya(b.ringkas)}</p><button type="button" class="tombol" data-periksa>Examine</button></div>`
      : `<div class="isi hampa">${svg(LUKIS.remains)}<h3>Nothing Here Yet</h3><p>Everything you find in the story will be kept here.</p></div>`;
  }
  $("#saring-bukti").addEventListener("click", e => { const b = e.target.closest("[data-j]"); if (b) { saring = b.dataset.j; renderRemains(); $(`[data-j="${saring}"]`).focus(); } });
  $("#meja").addEventListener("click", e => {
    const b = e.target.closest("[data-id]"); if (!b) return;
    const sama = pilih === b.dataset.id;
    pilih = b.dataset.id;
    $$(".sisa", $("#meja")).forEach(x => { if (!x.disabled) x.setAttribute("aria-pressed", x === b); });
    renderRincian();
    if (sempit() || sama) bukaBukti(pilih); else Suara.efek("halaman", .3);
  });
  $("#rincian").addEventListener("click", e => { if (e.target.closest("[data-periksa],img")) bukaBukti(pilih); });

  const paragraf = t => String(t).split(/\n\s*\n/).map(p => `<p>${kaya(p).replace(/\n/g, "<br>")}</p>`).join("");
  let buktiKini = null, hurufCetak = false;
  function lembarSurat(b, keluar) {
    const tangan = b.tangan || "";
    return `<div class="surat ${tangan} ${b.bentuk} ${b.hangus ? "hangus" : ""} ${hurufCetak ? "cetak" : ""} ${keluar ? "keluar" : ""}">
      ${b.kop ? `<p class="kop">${kaya(b.kop)}</p>` : ""}${paragraf(b.isi)}${b.pinggir ? `<p class="pinggir">${kaya(b.pinggir)}</p>` : ""}</div>
      <div class="aksi">${tangan ? `<button class="tombol" type="button" data-b="huruf">${hurufCetak ? "View Handwriting" : "Read In Print"}</button>` : ""}
      ${b.bentuk === "amplop" ? `<button class="tombol" type="button" data-b="lipat">Put It Back</button>` : ""}</div>`;
  }
  function kiriBukti(b, terbuka, keluar) {
    if (b.bentuk === "amplop" && !terbuka) return `<button type="button" class="amplop" data-b="amplop" aria-label="Open Envelope ${aman(b.judul)}"><img src="${gbr(b.gambar)}" alt=""></button>
        ${b.luar ? `<p class="petunjuk luar">Written on the outer fold: “${kaya(b.luar)}”</p>` : ""}<div class="aksi"><button class="tombol" type="button" data-b="amplop">Break The Seal</button></div>`;
    if (b.bentuk === "potret" || b.bentuk === "peta") return `<div class="pigura ${b.bentuk}"><div class="putar">
        <div class="sisi"><img src="${gbr(b.gambarPeriksa || b.gambar)}" alt="${aman(b.judul)}" data-b="zoom"></div>
        <div class="sisi blkg"><p>${kaya(b.balik || "")}</p></div></div></div>
        <div class="aksi"><button class="tombol" type="button" data-b="balik">Flip</button><button class="tombol" type="button" data-b="zoom">Zoom</button></div>`;
    if (b.bentuk === "benda") return `<img class="benda-besar" src="${gbr(b.gambar)}" alt="${aman(b.judul)}" data-b="zoom"><div class="aksi"><button class="tombol" type="button" data-b="zoom">Zoom</button></div>`;
    return lembarSurat(b, keluar);
  }
  function bukaBukti(id) {
    const b = BUKTI.find(x => x.id === id), d = $("#dlg-bukti");
    if (!b || !punyaBukti(id)) return;
    buktiKini = b;
    const isiDiKanan = ["benda", "potret", "peta"].includes(b.bentuk);
    const punya = BUKTI.filter(x => punyaBukti(x.id));
    d.innerHTML = `<button type="button" class="tutup" data-tutup aria-label="Close">&times;</button>
      <div class="periksa"><div class="kiri">${kiriBukti(b)}</div>
      <div class="cerita ${isiDiKanan ? "" : "pendek"}"><h3>${aman(b.judul)}</h3><p class="asal">Found In ${aman(tahun(b.bab))}</p><p>${kaya(b.ringkas)}</p>
      ${isiDiKanan ? paragraf(b.isi) : ""}
      ${punya.length > 1 ? `<div class="langkah"><button type="button" data-b="-1">Previous</button><button type="button" data-b="1">Next</button></div>` : ""}</div></div>`;
    if (!d.open) d.showModal();
    d.scrollTop = 0;
    if (!isiDiKanan && b.bentuk !== "amplop") Suara.efek("halaman", .4);
  }
  $("#dlg-bukti").addEventListener("click", e => {
    const el = e.target.closest("[data-b]"); if (!el || !buktiKini) return;
    const a = el.dataset.b, b = buktiKini, kiri = $("#dlg-bukti .kiri");
    if (a === "1" || a === "-1") {
      const punya = BUKTI.filter(x => punyaBukti(x.id));
      return bukaBukti(punya[(punya.indexOf(b) + +a + punya.length) % punya.length].id);
    }
    if (a === "amplop") {
      const am = $(".amplop", kiri);
      if (!am || am.classList.contains("buka")) return;
      Suara.efek("segel"); setTimeout(() => Suara.efek("amplop"), 260);
      am.classList.add("buka");
      setTimeout(() => { if (buktiKini === b && am.isConnected) kiri.innerHTML = lembarSurat(b, true); }, S.kurangiGerak ? 0 : 1100);
    }
    if (a === "lipat") { Suara.efek("amplop"); kiri.innerHTML = kiriBukti(b); }
    if (a === "huruf") { hurufCetak = !hurufCetak; kiri.innerHTML = lembarSurat(b); }
    if (a === "balik") { Suara.efek("halaman"); $(".pigura", kiri).classList.toggle("dibalik"); }
    if (a === "zoom") bukaZoom(gbr(b.gambarPeriksa || b.gambar), b.judul);
  });

  /* ============ GESER DAN PERBESAR ============ */
  class Geser {
    constructor(wadah, anak, ubah) {
      this.w = wadah; this.a = anak; this.ubah = ubah || (() => {});
      this.s = 1; this.x = 0; this.y = 0; this.jari = new Map(); this.gerak = false; this.tepi = [0, 0];
      wadah.addEventListener("wheel", e => { if (e.target.closest("aside")) return; e.preventDefault(); this.zum(Math.exp(-e.deltaY * .0016), ...this.titik(e)); }, { passive: false });
      wadah.addEventListener("pointerdown", e => {
        if (e.target.closest("aside,.alat-peta,.tutup")) return;
        this.jari.set(e.pointerId, [e.clientX, e.clientY]); this.gerak = false; this.awal = [e.clientX, e.clientY];
      });
      addEventListener("pointermove", e => {
        const l = this.jari.get(e.pointerId); if (!l) return;
        const n = [e.clientX, e.clientY];
        if (!this.gerak && Math.hypot(n[0] - this.awal[0], n[1] - this.awal[1]) < 6 && this.jari.size < 2) return;
        this.gerak = true; wadah.classList.add("geser");
        if (this.jari.size === 2) {
          const o = [...this.jari].find(([k]) => k !== e.pointerId)[1];
          const r = wadah.getBoundingClientRect();
          this.zum(Math.hypot(n[0] - o[0], n[1] - o[1]) / Math.max(1, Math.hypot(l[0] - o[0], l[1] - o[1])), (n[0] + o[0]) / 2 - r.left, (n[1] + o[1]) / 2 - r.top);
          this.x += (n[0] - l[0]) / 2; this.y += (n[1] - l[1]) / 2;
        } else { this.x += n[0] - l[0]; this.y += n[1] - l[1]; }
        this.jari.set(e.pointerId, n); this.pasang();
      });
      const angkat = e => { if (this.jari.delete(e.pointerId) && !this.jari.size) wadah.classList.remove("geser"); };
      addEventListener("pointerup", angkat); addEventListener("pointercancel", angkat);
      wadah.addEventListener("click", e => { if (this.gerak) { e.stopPropagation(); e.preventDefault(); this.gerak = false; } }, true);
      addEventListener("resize", () => this.pas());
    }
    titik(e) { const r = this.w.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }
    ukur(w, h, isi) { this.iw = w; this.ih = h; this.isi = isi; this.pas(); }
    pas() {
      const W = this.w.clientWidth, H = this.w.clientHeight; if (!W || !this.iw) return;
      this.min = Math.min(W / this.iw, H / this.ih);
      this.s = this.isi ? jepit(Math.max(W / this.iw, H / this.ih) * (W < 700 ? .8 : 0), this.min, 9) : this.min;
      this.x = (W - this.iw * this.s) / 2; this.y = (H - this.ih * this.s) / 2; this.pasang();
    }
    zum(f, cx = this.w.clientWidth / 2, cy = this.w.clientHeight / 2) {
      const s = jepit(this.s * f, this.min, Math.max(this.min * 6, 2)); f = s / this.s;
      this.x = cx - (cx - this.x) * f; this.y = cy - (cy - this.y) * f; this.s = s; this.pasang();
    }
    /* Menggeser gambar supaya titik (px, py dalam persen) ada di tengah bagian yang tidak tertutup panel. */
    tuju(px, py, tepi) {
      this.tepi = tepi;
      this.x = (this.w.clientWidth - tepi[0]) / 2 - px / 100 * this.iw * this.s;
      this.y = (this.w.clientHeight - tepi[1]) / 2 - py / 100 * this.ih * this.s;
      this.pasang();
    }
    pasang() {
      const W = this.w.clientWidth - this.tepi[0], H = this.w.clientHeight - this.tepi[1], w = this.iw * this.s, h = this.ih * this.s;
      this.x = w <= W ? (W - w) / 2 : jepit(this.x, W - w, 0);
      this.y = h <= H ? (H - h) / 2 : jepit(this.y, H - h, 0);
      this.a.style.transform = `translate(${this.x}px,${this.y}px) scale(${this.s})`;
      this.a.style.setProperty("--s", this.s); this.ubah(this.s);
    }
  }
  const dz = $("#dlg-zoom");
  dz.innerHTML = `<img alt=""><button type="button" class="tutup" data-tutup aria-label="Close">&times;</button>`;
  const gz = new Geser(dz, $("img", dz));
  function bukaZoom(src, alt) {
    const im = $("img", dz); im.alt = alt || "";
    im.onload = () => { im.width = im.naturalWidth; im.height = im.naturalHeight; gz.ukur(im.naturalWidth, im.naturalHeight); };
    im.src = src; dz.showModal();
  }
  dz.addEventListener("dblclick", e => gz.zum(gz.s > gz.min * 1.5 ? .01 : 2.6, ...gz.titik(e)));

  /* ============ PETA ============ */
  const PETA = { dunia: ["Caelrath & Morrowyn", "peta/dunia"], vaernholm: ["Vaernholm", "peta/vaernholm"], dunhollow: ["Dunhollow", "peta/dunhollow"] };
  let petaKini = "dunia";
  const bidang = $(".bidang"), wPeta = $("#peta");
  const LP = 1800, TP = 1200;
  bidang.style.width = LP + "px"; bidang.style.height = TP + "px";
  /* Nama tempat hanya ditampilkan kalau tidak menimpa nama atau penanda lain. */
  let antre = 0;
  let ulangLabel = 0;
  const tataLabel = lagi => {
    antre = 0;
    /* Diukur sekali lagi setelah peta benar-benar diam, supaya ukuran ikon yang dipakai sudah ukuran akhirnya. */
    clearTimeout(ulangLabel);
    if (lagi !== "akhir") ulangLabel = setTimeout(() => { if (akar.dataset.layar === "borders") tataLabel("akhir"); }, 380);
    const batas = wPeta.getBoundingClientRect(), isi = [...$$(".titik,.ruang", bidang)], kotak = isi.map(b => $("i", b)).filter(Boolean).map(i => ({ b: i.parentNode, r: i.getBoundingClientRect() }));
    const pakai = $$(".legenda,.kompas,.alat-peta button,#keterangan-tempat", wPeta).filter(e => e.offsetWidth).map(e => e.getBoundingClientRect()), tabrak = (a, c, j) => a.left < c.right + j && a.right > c.left - j && a.top < c.bottom + j && a.bottom > c.top - j;
    const urut = isi.filter(b => !b.disabled).sort((a, c) => (c.getAttribute("aria-pressed") === "true") - (a.getAttribute("aria-pressed") === "true"));
    for (const b of [...urut, ...$$(".wilayah", bidang)]) {
      const l = $("span", b);
      /* Nama ditaruh di bawah titik. Kalau di situ bertabrakan, dicoba di atasnya, lalu disembunyikan. */
      let r, penuh = true;
      for (const atas of b.classList.contains("titik") ? [false, true] : [false]) {
      l.classList.toggle("atas", atas);
      r = l.getBoundingClientRect();
      penuh = b.classList.contains("ruang") ? l.scrollWidth > l.clientWidth + 1 || r.height > b.getBoundingClientRect().height * .55
        : r.left < batas.left + 14 || r.right > batas.right - 14 || r.top < batas.top + 14 || r.bottom > batas.bottom - 14 || pakai.some(p => tabrak(r, p, 3)) || kotak.some(k => k.b !== b && tabrak(r, k.r, 4));
      if (!penuh) break;
      }
      l.classList.toggle("tersembunyi", penuh);
      if (!penuh) pakai.push(r);
    }
  };
  if (document.fonts && document.fonts.addEventListener) document.fonts.addEventListener("loadingdone", () => { if (akar.dataset.layar === "borders" && !antre) antre = requestAnimationFrame(tataLabel); });
  $("#keterangan-tempat").addEventListener("animationend", () => { if (!antre) antre = requestAnimationFrame(tataLabel); });
  const gp = new Geser(wPeta, bidang, () => { bidang.style.setProperty("--k", Math.max(.55, Math.min(1, gp.s * LP / 640)).toFixed(3)); if (!antre) antre = requestAnimationFrame(tataLabel); });
  const LAMBANG = {
    rumah: '<path d="M5 14l9-8 9 8M8 12v11h12V12M12 23v-6h4v6"/>', batu: '<path d="M9 23L7 12l4-7 6 1 4 8-2 9zM11 5l2 9-2 9M13 14l8 0"/>',
    istana: '<path d="M5 23V9l3-4 3 4v4h6V9l3-4 3 4v14zM12 23v-5c0-2 4-2 4 0v5"/>', jejak: '<path d="M14 23c-4 0-6-2-5-5s3-4 5-4 4 1 5 4-1 5-5 5zM8 13.500c-1-1-1-3 0-4M12 10c-.7-1.500-.4-3.500.6-4.500M16 10c.7-1.500.4-3.500-.6-4.500M20 13.500c1-1 1-3 0-4"/>',
    pohon: '<path d="M14 4l6 8h-3l5 7H6l5-7H8zM14 19v5"/>', tembaga: '<path d="M5 20l3-7h12l3 7zM9.500 13l2-5h5l2 5"/>', jembatan: '<path d="M4 19h20M4 15c6-7 14-7 20 0M8 19v-6M14 19v-9M20 19v-6"/>',
    lumbung: '<path d="M4 13l3-6 7-3 7 3 3 6M6 12v11h16V12M10 23v-8h8v8M10 15l8 8M18 15l-8 8"/>', gandum: '<path d="M14 24V9M14 9c-2-2-2-4 0-6 2 2 2 4 0 6zM14 14c-3 0-5-2-5-5 3 0 5 2 5 5zM14 14c3 0 5-2 5-5-3 0-5 2-5 5zM14 20c-3 0-5-2-5-5 3 0 5 2 5 5zM14 20c3 0 5-2 5-5-3 0-5 2-5 5z"/>',
    celah: '<path d="M5 24l3-18 4 3-1 6 1 9M23 24L20 6l-4 3 1 6-1 9"/>', sumur: '<path d="M7 15h14v8H7zM5 15h18M8 15V8M20 15V8M5 9l9-5 9 5zM14 9v3"/>', abu: '<path d="M8 23h12M11 23l-3-8h12l-3 8M12 11.500c-1.500-2 1.500-3 0-5.500M16 11.500c-1.500-2 1.500-3 0-5.500"/>'
  };
  const terbalik = () => petaKini === "dunia" && bidang.classList.contains("dibalik");
  function letakTitik() {
    const s = terbalik();
    wPeta.style.setProperty("--dasar", `url("${gbr(PETA[petaKini][1] + (s ? "-balik" : ""))}")`);
    $$("[data-x]", bidang).forEach(b => { const p = b.dataset[s ? "xs" : "x"].split(","); b.style.setProperty("--x", p[0]); b.style.setProperty("--y", p[1]); });
    const jl = (window.KOA_JALAN || {})[petaKini === "dunia" ? (s ? "balik" : "dunia") : ""];
    $(".jalan-peta", bidang).innerHTML = (jl || []).map(g => `<polyline points="${g.map(([x, y]) => (x * LP / 100).toFixed(1) + "," + (y * TP / 100).toFixed(1)).join(" ")}"/>`).join("");
    $(".kompas b").textContent = s ? "S" : "N";
    $(".kompas").hidden = petaKini !== "dunia";
    $("#balik-peta").textContent = s ? "North Up" : "North Down";
    if (!antre) antre = requestAnimationFrame(tataLabel);
  }
  function renderBorders() {
    $("#pilih-peta").innerHTML = Object.entries(PETA).map(([k, v]) => `<button type="button" data-p="${k}" aria-pressed="${k === petaKini}">${aman(v[0])}</button>`).join("");
    const m = $(".gambar-peta");
    m.innerHTML = `<svg class="jalan-peta" viewBox="0 0 ${LP} ${TP}" aria-hidden="true"></svg>` + (petaKini === "dunia" ? (window.KOA_WILAYAH || []).map(w => `<div class="wilayah" data-x="${w.x},${w.y}" data-xs="${w.balik || [w.x, w.y]}"><span>${aman(w.nama)}</span></div>`).join("") : "") + TEMPAT.filter(t => t.peta === petaKini).map(t => {
      const p = punyaTempat(t.id), nama = p ? aman(t.nama) : "";
      const at = `type="button" data-id="${t.id}" aria-pressed="false" ${p ? "" : `disabled aria-label="Locked Place"`}`;
      return petaKini === "vaernholm"
        ? `<button class="ruang" ${at} data-x="${t.x},${t.y}" data-xs="${t.x},${t.y}" style="${p ? `background-image:url('${gbr(t.gambar)}')` : ""}">${p ? "" : `<em>?</em>`}<span>${nama}</span></button>`
        : `<button class="titik" ${at} data-x="${t.x},${t.y}" data-xs="${t.balik || [t.x, t.y]}"><i>${p ? svg(LAMBANG[t.ikon] || LAMBANG.batu) : "?"}</i><span>${nama}</span></button>`;
    }).join("");
    const bolehBalik = petaKini === "dunia" && punyaBukti("peta-utara-di-bawah");
    $("#balik-peta").hidden = !bolehBalik;
    if (!bolehBalik) bidang.classList.remove("dibalik");
    letakTitik();
    tutupTempat();
    gp.ukur(LP, TP, true);
  }
  function tutupTempat() { $("#keterangan-tempat").hidden = true; gp.tepi = [0, 0]; if (gp.iw) gp.pasang(); $$("[aria-pressed=true]", bidang).forEach(b => b.setAttribute("aria-pressed", "false")); if (!antre) antre = requestAnimationFrame(tataLabel); }
  function bukaTempat(id) {
    const t = TEMPAT.find(x => x.id === id); if (!t || !punyaTempat(id)) return;
    if (t.peta !== petaKini) { petaKini = t.peta; renderBorders(); }
    tutupTempat();
    const el = $("#keterangan-tempat"), cat = (t.catatan || []).filter(c => sudahSelesai(c.bab));
    el.innerHTML = `<button type="button" class="tutup" data-t="x" aria-label="Close Details">&times;</button>
      <img src="${gbr(t.gambar)}" alt="" data-t="zoom"><div class="isi"><h3>${aman(t.nama)}</h3><div class="pembatas"></div><p>${kaya(t.deskripsi)}</p>
      ${cat.length ? `<ul>${cat.map(c => `<li><b>${aman(tahun(c.bab))}</b>${kaya(c.teks)}</li>`).join("")}</ul>` : ""}</div>`;
    el.hidden = false; el.scrollTop = 0;
    const b = $(`[data-id="${id}"]`, bidang); if (b) b.setAttribute("aria-pressed", "true");
    const bawahan = wPeta.clientWidth < 760;
    if (b) gp.tuju(+b.style.getPropertyValue("--x"), +b.style.getPropertyValue("--y"), bawahan ? [0, el.offsetHeight] : [el.offsetWidth + 20, 0]);
    Suara.efek("halaman", .35);
    el.onclick = e => { const a = e.target.dataset.t; if (a === "x") { tutupTempat(); if (b) b.focus(); } if (a === "zoom") bukaZoom(gbr(t.gambar), t.nama); };
  }
  $("#pilih-peta").addEventListener("click", e => { const b = e.target.closest("[data-p]"); if (b) { petaKini = b.dataset.p; Suara.efek("halaman", .4); renderBorders(); $(`[data-p="${petaKini}"]`).focus(); } });
  bidang.addEventListener("click", e => { const b = e.target.closest("[data-id]"); if (b) bukaTempat(b.dataset.id); });
  $(".alat-peta").addEventListener("click", e => {
    const a = (e.target.closest("[data-peta]") || { dataset: {} }).dataset.peta; if (!a) return;
    if (a === "+") gp.zum(1.45); if (a === "-") gp.zum(1 / 1.45); if (a === "0") gp.zum(.001);
    if (a === "balik") { bidang.classList.toggle("dibalik"); Suara.efek("halaman"); letakTitik(); }
  });

  /* ============ PEMBACA ============ */
  /* Tulisan yang di dalam cerita memang tertulis di atas kertas, perkamen, atau plakat. */
  const kelasTulis = (g, isi) => {
    const [jenis, ...sisa] = g.trim().split(/\s+/);
    return ["tulis", "t-" + jenis, ...sisa.map(x => /^(mahkota|haleth)$/.test(x) ? "segel-" + x : "tangan-" + x), isi.length > 300 ? "panjang" : ""].join(" ").trim();
  };
  const urai = b => {
    let n = -1, awal = true, pembuka = true;
    const P = b.teks.trim().split(/\n\s*\n/).map(p => p.trim());
    return P.map((p, k) => {
      const buka = p.match(/^\[\[kertas:([^\]]+)\]\]$/);
      if (buka) return `<div class="${aman(kelasTulis(buka[1], P.slice(k + 1, P.indexOf("[[/kertas]]", k)).join(" ")))}">`;
      if (p === "[[/kertas]]") return "</div>";
      const m = p.match(/^\[\[(bukti|lokasi|tokoh|gambar):(.+?)\]\]$/);
      if (m) return m[1] === "gambar"
        ? `<div class="sisip" style="background-image:url('${gbr(m[2])}')"></div>`
        : `<i class="tanda" data-${m[1]}="${aman(m[2])}"></i>`;
      n++;
      if (/^###\s/.test(p)) { awal = true; return `<h4 data-n="${n}">${kaya(p.slice(4))}</h4>`; }
      if (/^(\*\s*\*\s*\*|-{3,})$/.test(p)) return `<p class="jeda" data-n="${n}">⁂</p>`;
      let isi = kaya(p).replace(/\n/g, "<br>").replace(/\[\[kertas:([^\]]+)\]\]([\s\S]*?)\[\[\/kertas\]\]/g, (_, g, t) => `<span class="${kelasTulis(g, t)}">${t}</span>`), kls = "";
      if (awal) {
        kls = ' class="awal"';
        if (pembuka) isi = isi.replace(/^((?:<em>)?)([“"‘]?[^<\s&])/, '$1<span class="inisial">$2</span>');
      }
      awal = pembuka = false;
      return `<p${kls} data-n="${n}">${isi}</p>`;
    }).join("");
  };
  /* Goresan cakar di atas dan di bawah baris "Ash kept by". */
  const cakar = `<svg class="cakar" viewBox="6 6 234 31" aria-hidden="true"><path d="M10.0 23.5L17.2 22.4L24.4 22.1L31.6 21.6L38.8 21.3L46.0 20.6L53.2 20.6L60.4 20.1L67.6 20.1L74.8 19.3L82.0 19.4L89.2 19.1L96.4 18.4L103.6 18.2L110.8 17.7L118.0 17.4L125.2 17.0L132.4 16.3L139.6 16.0L146.8 15.2L154.0 14.9L161.2 14.3L168.4 13.8L175.6 13.3L182.8 12.7L190.0 11.9L197.2 11.4L204.4 10.8L211.6 10.2L218.8 9.6L226.0 9.0L218.8 10.0L211.6 10.8L204.4 11.8L197.2 12.7L190.0 13.2L182.8 14.2L175.6 15.3L168.4 15.7L161.2 16.8L154.0 17.1L146.8 18.0L139.6 18.2L132.4 19.7L125.2 19.5L118.0 20.0L110.8 20.7L103.6 21.9L96.4 22.3L89.2 22.0L82.0 23.1L74.8 23.4L67.6 23.5L60.4 23.8L53.2 23.6L46.0 24.4L38.8 24.3L31.6 24.6L24.4 23.8L17.2 24.2zM26.0 33.5L33.0 32.4L40.0 32.1L47.0 31.7L54.0 31.4L61.0 31.2L68.0 30.6L75.0 30.5L82.0 30.5L89.0 29.8L96.0 29.7L103.0 29.2L110.0 28.9L117.0 28.7L124.0 28.4L131.0 27.8L138.0 27.6L145.0 27.0L152.0 26.8L159.0 26.2L166.0 25.6L173.0 25.1L180.0 24.6L187.0 24.0L194.0 23.5L201.0 22.8L208.0 22.2L215.0 21.7L222.0 21.2L229.0 20.5L236.0 20.0L229.0 20.9L222.0 21.8L215.0 22.6L208.0 23.5L201.0 24.3L194.0 25.1L187.0 25.9L180.0 26.5L173.0 27.4L166.0 28.1L159.0 28.6L152.0 29.2L145.0 29.8L138.0 30.7L131.0 31.0L124.0 31.2L117.0 31.9L110.0 32.4L103.0 32.7L96.0 33.1L89.0 33.5L82.0 33.1L75.0 33.4L68.0 33.9L61.0 34.4L54.0 33.7L47.0 34.0L40.0 34.3L33.0 34.1z"/></svg>`;
  const kepala = b => `<header class="kepala"><div class="lukis" style="background-image:url('${gbr(b.gambar)}')"></div><div class="tulisan">
      ${b.label !== b.judul ? `<p class="lbl">${aman(b.label)}</p>` : ""}<h3>${aman(b.judul)}</h3><p class="tgl">${[b.waktu, b.tempat].filter(Boolean).map(aman).join("&nbsp;- ")}</p>${b.sudut ? `${cakar}<p class="sdt">${aman(b.sudut)}</p>${cakar.replace("cakar", "cakar bawah")}` : ""}</div></header>`;
  const penutup = i => {
    const n = BAB[i + 1];
    return `<div class="akhir">${svg(LUKIS.embers)}<p class="besar">${aman(I.akhirBab)}</p>${n
      ? `<button class="tombol" type="button" data-aksi="lanjut">Next Chapter</button><p class="nanti">${aman(n.label)}${n.label !== n.judul ? " · " + aman(n.judul) : ""}</p>`
      : `<button class="tombol" type="button" data-aksi="daftar">${aman(I.daftarBab.arti)}</button><p class="nanti">${aman(K.judul)}</p>`}</div>`;
  };

  let babI = -1, mesin = null;
  const pg = $("#panggung-baca"), geserBab = $("#maju-bab");

  /* tanda : penanda yang sudah dilewati pembaca. tampak: apakah penanda itu ada di halaman yang sedang dibuka.
     Benda yang sudah tersimpan tetap diberitahukan sekali setiap kali babnya dibuka lagi. */
  const sudahKabar = new Set();
  function temukan(tanda, tampak) {
    let ada = false;
    for (const t of tanda) {
      const j = ["bukti", "tokoh", "lokasi"].find(x => t.dataset[x]), id = t.dataset[j];
      if (j === "lokasi" && !K.kunciTempat) continue;
      const lama = data[j].includes(id);
      if (lama && (j !== "bukti" || sudahKabar.has(id))) continue;
      if (j === "bukti") sudahKabar.add(id);
      if (lama && !tampak(t)) continue;
      const b = ({ bukti: BUKTI, tokoh: TOKOH, lokasi: TEMPAT })[j].find(x => x.id === id);
      if (!b) continue;
      if (!lama) { data[j].push(id); ada = true; }
      if (j === "bukti") {
        Suara.efek("temuan", .4);
        kabar(`<img src="${gbr(b.gambar)}" alt="" width="58" height="58"><span><small>${lama ? "Already In" : "Kept In"} ${aman(I.arsip.nama)}</small><b>${aman(b.judul)}</b></span>`, () => bukaBukti(id), "temuan benda");
      }
      else if (j === "tokoh") kabar(`Met In ${aman(I.tokoh.nama)}: <b>${aman(b.nama)}</b>`, () => { location.hash = "#/keepers/" + id; }, "temuan");
      else kabar(`Unlocked In ${aman(I.peta.nama)}: <b>${aman(b.nama)}</b>`, null, "temuan");
    }
    if (ada) simpan();
  }
  function catat(par, maju) {
    const b = BAB[babI];
    const lama = data.posisi[b.id] || {};
    data.posisi[b.id] = { par, maju: Math.max(lama.maju || 0, maju) };
    data.terakhir = b.id; simpan();
    cekSimpul();
  }
  function tamat() {
    const b = BAB[babI];
    if (data.selesai.includes(b.id)) return;
    data.selesai.push(b.id); simpan();
    Suara.efek("selesai", .45);
  }
  function tampilMaju(v, maks, teks) {
    geserBab.max = maks; geserBab.value = v;
    geserBab.style.setProperty("--isi", (maks ? v / maks * 100 : 100) + "%");
    geserBab.setAttribute("aria-valuetext", teks);
    $("#nomor").textContent = teks;
  }

  /* ---- Mode buku ---- */
  class Buku {
    constructor(i, par, diAkhir) {
      this.i = i; this.html = kepala(BAB[i]) + urai(BAB[i]) + penutup(i) + '<i class="ujung"></i>';
      this.hal = 0; this.anim = null;
      pg.innerHTML = `<div class="buku"><div class="lembar kertas kiri"><div class="jendela"><div class="alir teks"></div></div><p class="no"></p></div>
        <div class="lembar kertas kanan"><div class="jendela"><div class="alir teks"></div></div><p class="no"></p></div>
        <div class="balik" aria-hidden="true"><div class="lembar kertas kanan"><div class="jendela"><div class="alir teks"></div></div><p class="no"></p><div class="bayang"></div></div>
        <div class="lembar kertas kiri belakang-lembar"><div class="jendela"><div class="alir teks"></div></div><p class="no"></p><div class="bayang"></div></div></div></div>`;
      this.buku = $(".buku", pg); this.balik = $(".balik", pg);
      const l = $$(".lembar", pg);
      [this.L, this.R, this.F, this.B] = l;
      l.forEach(x => { $(".alir", x).innerHTML = this.html; });
      l.slice(1).forEach(x => $$("[data-aksi]", x).forEach(t => { if (x !== this.R) t.tabIndex = -1; }));
      this.susun(par, diAkhir);
      let x0 = null, y0 = 0;
      this.buku.addEventListener("pointerdown", e => { x0 = e.clientX; y0 = e.clientY; });
      this.buku.addEventListener("pointerup", e => {
        if (x0 === null) return;
        const dx = e.clientX - x0, dy = e.clientY - y0; x0 = null;
        if (e.target.closest("button")) return;
        if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.4 && e.pointerType !== "mouse") return this.langkah(dx < 0 ? 1 : -1);
        if (Math.hypot(dx, dy) > 8 || e.button || String(getSelection())) return;
        const r = this.buku.getBoundingClientRect(), p = (e.clientX - r.left) / r.width;
        if (this.dua ? p < .5 : p < .32) this.langkah(-1); else this.langkah(1);
      });
      this.buku.style.touchAction = "pan-y pinch-zoom";
    }
    susun(par, diAkhir) {
      this.henti();
      const W = pg.clientWidth, H = pg.clientHeight;
      this.dua = W >= 960 && W > H * 1.15 && H >= 430;
      const pendek = H < 430, kecil = W < 700 || pendek;
      const h = Math.floor(kecil ? H - 14 : Math.min(H - 34, 900));
      const p = this.P = 2 * Math.floor((pendek ? Math.min(W - 40, 620) : this.dua ? Math.min((W - 90) / 2, h * .8, 640) : Math.min(W - (kecil ? 16 : 80), h * .82)) / 2);
      const px = this.px = Math.round(kecil ? 24 : jepit(p * .115, 34, 72)), at = pendek ? 16 : kecil ? 26 : 46, bw = pendek ? 34 : 48;
      this.buku.classList.toggle("satu", !this.dua);
      Object.assign(this.buku.style, { width: (this.dua ? 2 * p : p) + "px", height: h + "px", marginLeft: -(this.dua ? p : p / 2) + "px", marginTop: -h / 2 + "px" });
      const kananKiri = this.dua ? p : 0;
      Object.assign(this.L.style, { left: 0, width: p + "px", display: this.dua ? "" : "none" });
      Object.assign(this.R.style, { left: kananKiri + "px", width: p + "px" });
      Object.assign(this.balik.style, { left: kananKiri + "px", width: p + "px" });
      const tinggi = h - at - bw;
      $$(".alir", pg).forEach(a => Object.assign(a.style, { left: px + "px", top: at + "px", width: p - 2 * px + "px", height: tinggi + "px", columnWidth: p - 2 * px + "px", columnGap: 2 * px + "px" }));
      $$(".kepala", pg).forEach(k => { k.style.margin = `${-at}px ${-px}px 0`;  $(".tulisan", k).style.paddingInline = px * .7 + "px";
        /* Lukisan mengecil kalau judulnya panjang, supaya seluruh kepala bab muat di satu halaman. */
        const kotak = $(".tulisan", k), g = getComputedStyle(kotak), isi = [...kotak.children].reduce((n, e) => { const c = getComputedStyle(e); return n + e.getBoundingClientRect().height + parseFloat(c.marginTop) + parseFloat(c.marginBottom); }, parseFloat(g.marginTop) + parseFloat(g.paddingBottom));
        $(".lukis", k).style.height = Math.round(Math.max(20, Math.min(h * (kecil ? .36 : .44), $(".alir", k.closest(".jendela") || pg).clientHeight + at - isi - 6))) + "px";
      });
      this.acuan = $(".alir", this.R);
      this.jumlah = this.halamanDari($(".ujung", this.acuan)) + 1;
      this.peta = $$("[data-n]", this.acuan).map(e => this.halamanDari(e));
      this.tanda = $$(".tanda", this.acuan).map(e => [this.halamanDari(e), e]);
      const hal = diAkhir ? this.jumlah - 1 : par ? this.peta[Math.min(par, this.peta.length - 1)] : 0;
      this.ke(hal, true, par);
    }
    halamanDari(e) {
      const a = this.acuan.getBoundingClientRect(), r = e.getClientRects()[0] || e.getBoundingClientRect();
      return Math.max(0, Math.floor((r.left - a.left + this.px) / this.P + .01));
    }
    taruh(l, n) {
      l.classList.toggle("kosong", n < 0 || n >= this.jumlah);
      $(".alir", l).style.transform = `translateX(${-n * this.P}px)`;
      $(".no", l).textContent = n > 0 ? n + 1 : "";
    }
    ke(n, langsung, tetap) {
      n = jepit(n, 0, this.jumlah - 1);
      if (this.dua) n -= n % 2;
      const lama = this.hal; this.hal = n;
      this.henti();
      const D = this.dua;
      const akhir = () => { if (D) { this.taruh(this.L, n); this.taruh(this.R, n + 1); } else this.taruh(this.R, n); this.balik.style.visibility = "hidden"; };
      if (langsung || n === lama || S.kurangiGerak) akhir();
      else {
        const maju = n > lama;
        if (D) {
          this.taruh(this.F, maju ? lama + 1 : n + 1); this.taruh(this.B, maju ? n : lama);
          if (maju) this.taruh(this.R, n + 1); else this.taruh(this.L, n);
        } else { this.taruh(this.F, maju ? lama : n); this.taruh(this.B, -1); if (maju) this.taruh(this.R, n); }
        this.balik.style.visibility = "visible";
        const dur = D ? 900 : 620, ops = { duration: dur, easing: "cubic-bezier(.45,.05,.25,1)", fill: "both" };
        const a = this.balik.animate([{ transform: "rotateY(0)" }, { transform: "rotateY(-180deg)" }], { ...ops, direction: maju ? "normal" : "reverse" });
        const b = $$(".bayang", this.balik).map((x, k) => x.animate(k ? [{ opacity: .9 }, { opacity: 0 }] : [{ opacity: 0 }, { opacity: .9 }], { ...ops, direction: maju ? "normal" : "reverse" }));
        this.anim = { stop: () => { a.cancel(); b.forEach(x => x.cancel()); akhir(); } };
        a.onfinish = () => this.henti();
        Suara.efek("halaman");
      }
      const akhirHal = Math.min(this.jumlah - 1, D ? n + 1 : n);
      let par = this.peta.findIndex(h => h >= n);
      if (par < 0) par = this.peta.length - 1;
      else if (this.peta[par] > akhirHal) par = Math.max(0, par - 1);
      if (tetap && this.peta[tetap] >= n && this.peta[tetap] <= akhirHal) par = tetap;
      this.par = par;
      catat(n === 0 ? 0 : par, (akhirHal + 1) / this.jumlah);
      const kini = new Set(this.tanda.filter(t => t[0] >= n).map(t => t[1]));
      temukan(this.tanda.filter(t => t[0] <= akhirHal).map(t => t[1]), t => kini.has(t));
      if (akhirHal >= this.jumlah - 1) tamat();
      tampilMaju(n, D ? (this.jumlah - 1) - (this.jumlah - 1) % 2 : this.jumlah - 1, `${akhirHal + 1} Of ${this.jumlah}`);
      geserBab.step = D ? 2 : 1;
    }
    henti() { const a = this.anim; this.anim = null; if (a) a.stop(); }
    langkah(d) {
      const n = this.hal + d * (this.dua ? 2 : 1);
      if (n < 0) return bukaSebelah(-1);
      if (n > this.jumlah - 1) return bukaSebelah(1);
      this.ke(n);
    }
    cari(v) { this.ke(+v); }
    ulang() { this.susun(this.par); }
    tutup() { this.henti(); }
  }

  /* ---- Mode gulir ---- */
  class Gulir {
    constructor(i, par, diAkhir) {
      this.i = i;
      pg.innerHTML = `<div class="gulungan" tabindex="0"><article class="naskah kertas">${kepala(BAB[i])}<div class="teks">${urai(BAB[i])}</div><div class="teks">${penutup(i)}</div></article></div>`;
      this.g = $(".gulungan", pg); this.p = $$("[data-n]", pg); this.t = $$(".tanda", pg);
      this.par = par || 0;
      if (diAkhir) this.g.scrollTop = 1e9; else if (par) this.keParagraf(par);
      this.g.addEventListener("scroll", () => { if (!this.raf) this.raf = requestAnimationFrame(() => { this.raf = 0; this.lihat(); }); }, { passive: true });
      this.lihat(); this.g.focus({ preventScroll: true });
    }
    keParagraf(n) { const e = this.p[Math.min(n, this.p.length - 1)]; if (e) this.g.scrollTop += e.getBoundingClientRect().top - this.g.getBoundingClientRect().top - 24; }
    lihat() {
      if (!this.g.isConnected) return;
      const r = this.g.getBoundingClientRect(), maks = this.g.scrollHeight - this.g.clientHeight, m = maks > 0 ? jepit(this.g.scrollTop / maks, 0, 1) : 1;
      let a = 0, b = this.p.length - 1;
      while (a < b) { const c = (a + b) >> 1; if (this.p[c].getBoundingClientRect().bottom > r.top + 30) b = c; else a = c + 1; }
      this.par = this.g.scrollTop < 40 ? 0 : a;
      catat(this.par, m);
      temukan(this.t.filter(t => t.getBoundingClientRect().top < r.bottom - 40), t => t.getBoundingClientRect().top > r.top - 40);
      if (m > .995) tamat();
      geserBab.step = 1;
      tampilMaju(Math.round(m * 1000), 1000, Math.round(m * 100) + "%");
    }
    langkah(d) {
      const maks = this.g.scrollHeight - this.g.clientHeight;
      if (d > 0 && this.g.scrollTop >= maks - 4) return bukaSebelah(1);
      if (d < 0 && this.g.scrollTop <= 2) return bukaSebelah(-1);
      this.g.scrollBy({ top: d * this.g.clientHeight * .86, behavior: S.kurangiGerak ? "auto" : "smooth" });
    }
    cari(v) { this.g.scrollTop = v / 1000 * (this.g.scrollHeight - this.g.clientHeight); }
    ulang() { this.keParagraf(this.par); }
    tutup() { cancelAnimationFrame(this.raf); }
  }

  /* ---- Mode ketik ---- */
  class Ketik {
    constructor(i, par, diAkhir) {
      this.i = i;
      pg.innerHTML = `<div class="gulungan" tabindex="0"><article class="naskah kertas ketik">${kepala(BAB[i])}<div class="teks isi">${urai(BAB[i])}</div><div class="teks belum">${penutup(i)}</div></article></div>`;
      this.g = $(".gulungan", pg); this.blok = [...$(".isi", pg).children].flatMap(x => x.matches("div.tulis") ? [...x.children] : [x]);
      $$("div.tulis", pg).forEach(x => x.classList.add("belum")); this.akhir = $(".belum", pg);
      this.p = this.blok.filter(b => b.dataset.n !== undefined);
      this.kursor = document.createElement("span"); this.kursor.className = "kursor";
      this.blok.forEach(b => b.classList.add("belum"));
      this.b = 0; this.jeda = false; this.sisa = null;
      const mulai = diAkhir ? this.p.length : Math.min(par || 0, this.p.length - 1);
      const target = diAkhir ? this.blok.length : Math.max(0, this.blok.indexOf(this.p[mulai]));
      while (this.b < target) this.tampak(this.blok[this.b++]);
      this.g.addEventListener("click", e => { if (e.target.closest("button") || String(getSelection())) return; this.langkah(1); });
      this.g.focus({ preventScroll: true });
      if (this.b) requestAnimationFrame(() => this.ikuti(this.blok[Math.min(this.b, this.blok.length - 1)], true));
      this.waktu = performance.now(); this.tunda = 700; this.utang = 0;
      this.siapkan();
      const putar = t => { this.raf = requestAnimationFrame(putar); this.detak(t); };
      this.raf = requestAnimationFrame(putar);
    }
    /* Kertasnya ikut muncul begitu baris pertamanya mulai ditulis. */
    tampak(e) { e.classList.remove("belum"); e.parentNode.classList.remove("belum"); }
    siapkan() {
      temukan(this.blok.slice(0, this.b).filter(b => b.classList.contains("tanda")), () => false);
      while (this.b < this.blok.length && !this.blok[this.b].dataset.n) {
        const e = this.blok[this.b++]; this.tampak(e);
        if (e.classList.contains("tanda")) temukan([e], () => true);
      }
      const e = this.blok[this.b];
      if (!e) {
        this.simpul = null; this.kursor.remove(); this.akhir.classList.remove("belum");
        this.ikuti(this.akhir); this.lapor(); tamat(); return;
      }
      this.tampak(e);
      const w = document.createTreeWalker(e, NodeFilter.SHOW_TEXT), n = [];
      while (w.nextNode()) n.push(w.currentNode);
      this.simpul = n.map(x => {
        const s = document.createElement("span"); s.className = "sembunyi"; s.textContent = x.data; x.after(s); x.data = "";
        return { x, s, penuh: s.textContent, i: 0 };
      });
      this.k = 0; this.ikuti(e); this.lapor();
    }
    lapor() {
      const n = this.b < this.blok.length ? +this.blok[this.b].dataset.n : this.p.length;
      this.par = Math.min(n, this.p.length - 1);
      const m = n / this.p.length;
      catat(this.par, m);
      geserBab.step = 1;
      tampilMaju(n, this.p.length, this.jeda ? "Paused" : Math.round(m * 100) + "%");
    }
    detak(t) {
      const dt = Math.min(100, t - this.waktu); this.waktu = t;
      if (this.jeda || !this.simpul || document.hidden || $("dialog[open]")) return;
      if (this.tunda > 0) { this.tunda -= dt; return; }
      this.utang += dt * [0, 18, 30, 48, 80, 140][S.kecepatan] / 1000;
      let ketik = false;
      while (this.utang >= 1 && this.simpul) {
        this.utang--;
        const q = this.simpul[this.k];
        if (!q) { this.rampung(); break; }
        if (q.i >= q.penuh.length) { q.s.remove(); this.k++; continue; }
        const c = q.penuh[q.i++];
        q.x.data = q.penuh.slice(0, q.i); q.s.textContent = q.penuh.slice(q.i);
        if (c !== " ") ketik = true;
        q.x.after(this.kursor);
        if (/[.!?…]/.test(c)) { this.tunda = 520 / S.kecepatan; this.utang = 0; break; }
        if (/[,;:]/.test(c)) { this.tunda = 200 / S.kecepatan; this.utang = 0; break; }
      }
      if (ketik) { Suara.efek("ketik", .22); this.ikuti(this.kursor); }
    }
    rampung() {
      if (!this.simpul) return;
      this.simpul.forEach(q => { q.x.data = q.penuh; q.s.remove(); });
      this.simpul = null; this.b++; this.tunda = 900 / S.kecepatan; this.utang = 0;
      this.siapkan();
    }
    ikuti(e, langsung) {
      if (!e || !e.isConnected) return;
      const r = e.getBoundingClientRect(), g = this.g.getBoundingClientRect(), y = r.top - g.top, batas = g.height * .62;
      if (langsung || y > batas) this.g.scrollTo({ top: this.g.scrollTop + y - g.height * .45, behavior: langsung || S.kurangiGerak ? "auto" : "smooth" });
    }
    langkah(d) {
      if (d < 0) { this.jeda = !this.jeda; if (this.simpul) this.lapor(); this.tombol(); return; }
      if (this.jeda) { this.jeda = false; this.tombol(); if (this.simpul) this.lapor(); return; }
      if (this.simpul) this.rampung(); else bukaSebelah(1);
    }
    tombol() { ikonMundur(this.jeda ? "main" : "jeda"); }
    cari(v) { const n = +v; if (n >= this.p.length) bukaMesin(this.i, 0, true); else bukaMesin(this.i, n); }
    ulang() { /* teks mengalir sendiri */ }
    tutup() { cancelAnimationFrame(this.raf); }
  }

  const IKON = { mundur: ["Previous Page", "M23 14H6M12 7.5L5.5 14l6.5 6.5"], jeda: ["Pause Typing", "M10.5 7v14M17.5 7v14"], main: ["Resume Typing", "M10 6.5v15l11.5-7.5z"] };
  function ikonMundur(k) { const b = $("#mundur"); b.setAttribute("aria-label", IKON[k][0]); b.title = IKON[k][0]; $("path", b).setAttribute("d", IKON[k][1]); }

  function bukaMesin(i, par, diAkhir) {
    if (mesin) mesin.tutup();
    ikonMundur(S.mode === "ketik" ? "jeda" : "mundur");
    $("#maju").setAttribute("aria-label", S.mode === "ketik" ? "Show This Paragraph" : "Next Page");
    mesin = new ({ buku: Buku, gulir: Gulir, ketik: Ketik }[S.mode] || Buku)(i, par, diAkhir);
  }
  async function bukaBab(i, par, diAkhir) {
    sudahKabar.clear();
    babI = i;
    const b = BAB[i];
    $("#judul-bab").textContent = b.label !== b.judul ? `${b.label}. ${b.judul}` : b.judul;
    document.title = `${b.judul} | ${K.judul}`;
    suasana({ sisi: b.sisi, gambar: gbr(b.gambar), cuaca: b.cuaca, musik: b.musik, latar: b.latar, bab: b.id });
    pg.innerHTML = "";
    if (document.fonts && document.fonts.load) {
      await Promise.race([Promise.all(['400 19px "EB Garamond"', 'italic 400 19px "EB Garamond"', '500 40px "Grenze Gotisch"', '400 18px "Grenze"', 'italic 400 18px "Grenze"'].map(f => document.fonts.load(f))).catch(() => {}), new Promise(r => setTimeout(r, 2500))]);
      if (babI !== i || akar.dataset.layar !== "baca") return;
    }
    bukaMesin(i, par, diAkhir);
    pg.animate([{ opacity: 0 }, { opacity: 1 }], { duration: S.kurangiGerak ? 1 : 700 });
  }
  function bukaSebelah(d) {
    const i = babI + d;
    if (d > 0) tamat();
    if (i < 0) return kabar("This is the first page.");
    if (i >= BAB.length) return kabar("This is the last page of the novel.");
    const id = BAB[i].id;
    paksa = d < 0 ? { id, akhir: true } : { id, par: 0 };
    location.hash = "#/baca/" + id;
  }
  let paksa = null;

  $("#maju").onclick = () => mesin && mesin.langkah(1);
  $("#mundur").onclick = () => mesin && mesin.langkah(-1);
  geserBab.addEventListener("input", () => { geserBab.style.setProperty("--isi", geserBab.value / geserBab.max * 100 + "%"); if (S.mode === "gulir" && mesin) mesin.cari(geserBab.value); });
  geserBab.addEventListener("change", () => mesin && mesin.cari(geserBab.value));
  pg.addEventListener("click", e => {
    const a = e.target.closest("[data-aksi]"); if (!a) return;
    if (a.dataset.aksi === "lanjut") bukaSebelah(1);
    if (a.dataset.aksi === "daftar") location.hash = "#/embers";
    if (a.dataset.aksi === "arsip") location.hash = "#/remains";
  });
  let tungguUkur = 0;
  addEventListener("resize", () => { clearTimeout(tungguUkur); tungguUkur = setTimeout(() => { if (mesin && akar.dataset.layar === "baca") mesin.ulang(); }, 180); });

  document.addEventListener("keydown", e => {
    if (akar.dataset.layar !== "baca" || !mesin || $("dialog[open]") || e.ctrlKey || e.metaKey || e.altKey) return;
    const el = document.activeElement;
    if (el && el.matches("input")) return;
    if (el && el.matches("button,a") && (e.key === " " || e.key === "Enter")) return;
    const k = e.key;
    if (k === "ArrowRight" || k === "PageDown" || (k === " " && !e.shiftKey)) { e.preventDefault(); mesin.langkah(1); }
    else if (k === "ArrowLeft" || k === "PageUp" || (k === " " && e.shiftKey)) { e.preventDefault(); mesin.langkah(-1); }
    else if (k === "b" || k === "B") $("#ikat").click();
    else if (k === "Escape") location.hash = "#/embers";
  });

  /* ============ SIMPUL ============ */
  const simpulKini = () => {
    if (!mesin || babI < 0) return -1;
    const id = BAB[babI].id;
    return data.simpul.findIndex(s => {
      if (s.bab !== id) return false;
      if (mesin instanceof Buku) { const h = mesin.peta[s.par]; return h >= mesin.hal && h <= mesin.hal + (mesin.dua ? 1 : 0); }
      return s.par === mesin.par;
    });
  };
  function cekSimpul() {
    if (!mesin) return requestAnimationFrame(() => mesin && cekSimpul());
    const ada = simpulKini() >= 0, b = $("#ikat");
    b.setAttribute("aria-pressed", ada);
    b.setAttribute("aria-label", ada ? "Untie The Knot On This Page" : "Tie A Knot On This Page");
    b.title = ada ? "Untie Knot" : "Tie Knot";
  }
  $("#ikat").onclick = () => {
    if (!mesin) return;
    const k = simpulKini(), b = BAB[babI];
    if (k >= 0) { data.simpul.splice(k, 1); kabar("Knot untied."); }
    else {
      const e = $(`[data-n="${mesin.par}"]`, pg);
      const t = e ? e.textContent.trim().replace(/\s+/g, " ") : "";
      data.simpul.push({ bab: b.id, par: mesin.par, teks: t.length > 110 ? t.slice(0, 108).replace(/\s\S*$/, "") + "…" : t });
      kabar("Knot tied on this page.");
    }
    simpan(); cekSimpul();
  };
  function renderSimpul() {
    const d = $("#dlg-simpul");
    const urut = data.simpul.map((s, k) => ({ ...s, k })).filter(s => babKe(s.bab) >= 0).sort((a, b) => babKe(a.bab) - babKe(b.bab) || a.par - b.par);
    d.innerHTML = `<button type="button" class="tutup" data-tutup aria-label="Close">&times;</button><h2 id="j-simpul">${aman(I.simpul.nama)}</h2><p class="arti">${aman(I.simpul.arti)}</p>`
      + (urut.length ? urut.map(s => `<div class="simpul-baris"><button type="button" data-ke="${s.k}"><b>${aman(BAB[babKe(s.bab)].label)}</b><span>${aman(s.teks)}</span></button><button type="button" class="buang" data-buang="${s.k}" aria-label="Untie This Knot">&times;</button></div>`).join("")
        : `<p>No knots yet. Tap the ribbon icon above the page to mark a place you want to return to.</p>`);
  }
  $("#buka-simpul").onclick = () => { renderSimpul(); $("#dlg-simpul").showModal(); };
  $("#dlg-simpul").addEventListener("click", e => {
    const k = e.target.closest("[data-ke]"), b = e.target.closest("[data-buang]");
    if (b) { data.simpul.splice(+b.dataset.buang, 1); simpan(); renderSimpul(); cekSimpul(); }
    if (k) {
      const s = data.simpul[+k.dataset.ke];
      $("#dlg-simpul").close();
      paksa = { id: s.bab, par: s.par };
      if (location.hash === "#/baca/" + s.bab) rute(); else location.hash = "#/baca/" + s.bab;
    }
  });

  /* ============ PENGATURAN ============ */
  function renderSetelan() {
    const pil = (nama, isi) => `<div class="pilihan" role="radiogroup">${isi.map(([v, t]) => `<label><input type="radio" name="${nama}" value="${v}" ${S[nama] === v ? "checked" : ""}><span>${t}</span></label>`).join("")}</div>`;
    const ges = (k, nama, a, b, st, teks) => `<div class="baris"><label for="s-${k}">${nama}</label><output id="o-${k}">${teks(S[k])}</output><input type="range" id="s-${k}" data-k="${k}" min="${a}" max="${b}" step="${st}" value="${S[k]}" style="--isi:${(S[k] - a) / (b - a) * 100}%"></div>`;
    const sak = (id, nama, on) => `<label class="saklar"><span>${nama}</span><input type="checkbox" id="${id}" role="switch" ${on ? "checked" : ""}></label>`;
    $("#dlg-setelan").innerHTML = `<button type="button" class="tutup" data-tutup aria-label="Close">&times;</button>
      <h2 id="j-setelan">${aman(I.setelan.nama)}</h2><p class="arti">${aman(I.setelan.arti)}</p>
      <h3>Reading Mode</h3>${pil("mode", [["buku", "Book"], ["gulir", "Scroll"], ["ketik", "Typewriter"]])}
      ${ges("kecepatan", "Typewriter Speed", 1, 5, 1, FORMAT.kecepatan)}
      <h3>Paper Color</h3>${pil("tema", [["gelap", "Dark"], ["sepia", "Sepia"], ["terang", "Light"]])}
      ${ges("ukuran", "Font Size", 15, 26, 1, FORMAT.ukuran)}
      <p class="contoh kertas">Baunya kandang.</p>
      <h3>Sound</h3>${sak("s-suara", "Music & Ambience", Suara.hidup)}
      ${ges("volumeMusik", "Music Volume", 0, 1, .05, FORMAT.volumeMusik)}${ges("volumeLatar", "Ambience Volume", 0, 1, .05, FORMAT.volumeLatar)}
      ${sak("s-efek", "Page & Typewriter Effects", S.efek)}
      <h3>Motion</h3>${sak("s-gerak", "Reduce Motion", S.kurangiGerak)}
      <h3>Return To Ash</h3><p>Erases your reading progress, knots, evidence, and unlocked places. The settings above stay.</p>
      <div id="wadah-ulang"><button class="tombol" type="button" data-ulang="tanya">Reset Progress</button></div>`;
  }
  const persen = v => Math.round(v * 100) + "%";
  const FORMAT = { ukuran: v => v + " px", kecepatan: v => ["", "Slow", "Calm", "Medium", "Fast", "Instant"][v], volumeMusik: persen, volumeLatar: persen };
  const ds = $("#dlg-setelan");
  function bukaSetelan() { renderSetelan(); ds.showModal(); }
  $("#buka-setelan").onclick = bukaSetelan;
  ds.addEventListener("input", e => {
    const el = e.target, k = el.dataset.k;
    if (k) {
      aturSetelan(k, +el.value);
      el.style.setProperty("--isi", (el.value - el.min) / (el.max - el.min) * 100 + "%");
      $("#o-" + k).textContent = FORMAT[k](S[k]);
      if (k === "ukuran") pasangSetelan();
      if (k.startsWith("volume")) Suara.volume();
    }
    if (el.name === "tema") { aturSetelan("tema", el.value); pasangSetelan(); }
  });
  ds.addEventListener("change", e => {
    const el = e.target, diBaca = akar.dataset.layar === "baca" && mesin;
    if (el.dataset.k === "ukuran" && diBaca) mesin.ulang();
    if (el.name === "mode") { const p = diBaca ? mesin.par : 0; aturSetelan("mode", el.value); if (diBaca) bukaMesin(babI, p); }
    if (el.id === "s-suara") { aturSetelan("bisu", !el.checked); el.checked ? Suara.nyala() : Suara.mati(); }
    if (el.id === "s-efek") aturSetelan("efek", el.checked);
    if (el.id === "s-gerak") { aturSetelan("kurangiGerak", el.checked); pasangSetelan(); Cuaca.atur(); }
  });
  ds.addEventListener("click", e => {
    const a = e.target.dataset.ulang; if (!a) return;
    const w = $("#wadah-ulang");
    if (a === "tanya") { w.innerHTML = `<p><b>All progress will be lost and cannot be restored.</b></p><button class="tombol" type="button" data-ulang="ya">Yes, Reset</button> <button class="tombol" type="button" data-ulang="batal">Cancel</button>`; $("[data-ulang=batal]", w).focus(); }
    if (a === "batal") w.innerHTML = `<button class="tombol" type="button" data-ulang="tanya">Reset Progress</button>`;
    if (a === "ya") {
      data = Object.assign(kosong(), { setelan: data.setelan });
      simpan(); ds.close(); kabar("Progress erased. Everything is ash again.");
      if (mesin) { mesin.tutup(); mesin = null; babI = -1; }
      if (location.hash === "#/" || !location.hash) rute(); else location.hash = "#/";
    }
  });

  document.addEventListener("click", e => {
    const b = e.target.closest("[data-buka]");
    if (b && b.dataset.buka === "setelan") bukaSetelan();
    if (e.target.closest("[data-tutup]")) e.target.closest("dialog").close();
    if (e.target.matches("dialog.laci")) { const r = e.target.getBoundingClientRect(); if (e.clientX && e.clientX < r.left) e.target.close(); }
  });

  /* ============ RUTE ============ */
  const LAYAR = { "": "pembuka", embers: "embers", keepers: "keepers", remains: "remains", borders: "borders", baca: "baca" };
  function rute() {
    const [, r = "", a, c] = location.hash.split("/");
    let layar = LAYAR[r] || "pembuka";
    const paksaan = paksa; paksa = null;
    let i = -1;
    if (layar === "baca") {
      i = babKe(+a);
      if (i < 0 || !babTerbuka(i)) {
        if (i > 0) kabar(`${aman(I.terkunci)}. Finish <b>${aman(BAB[i - 1].label)}</b> First.`);
        history.replaceState(null, "", "#/embers"); layar = "embers"; 
      }
    }
    if (layar !== "baca" && mesin) { mesin.tutup(); mesin = null; babI = -1; pg.innerHTML = ""; }
    $$("dialog[open]").forEach(d => d.close());
    akar.dataset.layar = layar;
    $$(".layar").forEach(s => { s.hidden = s.id !== layar; });
    $$("#navigasi [data-rute]").forEach(n => { n.dataset.rute === layar ? n.setAttribute("aria-current", "page") : n.removeAttribute("aria-current"); });
    scrollTo(0, 0);
    if (layar === "baca") {
      const b = BAB[i], p = data.posisi[b.id];
      if (c === "awal") { history.replaceState(null, "", "#/baca/" + b.id); return bukaBab(i, 0); }
      if (paksaan && paksaan.id === b.id) return bukaBab(i, paksaan.par, paksaan.akhir);
      return bukaBab(i, p ? p.par : 0);
    }
    document.title = K.judul;
    if (layar === "pembuka") return renderPembuka();
    const t = BAB[Math.max(0, babKe(data.terakhir))] || BAB[0];
    suasana({ sisi: t.sisi, gambar: { keepers: K.latarTokoh, remains: K.latarArsip }[layar] || gbr(t.gambar), cuaca: "abu", ...K.suasanaLuar });
    delete $(".kaca").dataset.i;
    ({ embers: renderEmbers, keepers: () => renderKeepers(a), remains: renderRemains, borders: renderBorders })[layar]();
  }
  addEventListener("hashchange", rute);

  pasangSetelan();
  Suara.ikon();
  rute();
})();
