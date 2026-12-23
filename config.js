/* config.js - Piawai · website-builder (dibuat oleh preview.html) */
var appInfo = {
 "nama": "Piawai",
 "organisasi": "PT Sismadi Langit Solusi",
 "deskripsi": "Aplikasi CMS, LMS, dan POS hasil Pengabdian kepada Masyarakat.",
 "prefix": "piawai",
 "warna": {
  "Diajukan": "#e0a100",
  "Dibahas": "#7c2d12",
  "Selesai": "#2e9e5b",
  "Review": "#064789"
 }
};

var appLanding = {"merek":"Piawai","demo":"https://piawai.id/","kontak":"mailto:wawan@sismadi.com","rpp":6,"detik":9,"logo":"piawai","ikonOpasitas":0.05,"tema":{"palet":"laut","font":"sans","sudut":"bulat","kartu":"garis"},"hero":{"layout":"split"},"nav":{"tautan":[["Produk","produk"],["Modul","modul"],["Alur","coba"],["Tanya jawab","faq"],["Kontak","kontak"]],"tombol":["Hubungi kami","{kontak}"]},"slides":[{"kelas":"v0","art":"piawai","pill":"CMS · LMS · POS","judul":"Menulis, belajar, [[berjualan.]]","teks":"Piawai menghadirkan aplikasi untuk menerbitkan tulisan, menjalankan kelas, dan mengelola toko. Hasil Pengabdian kepada Masyarakat.","fotoAlt":"Ikon Piawai","tombol":[["Lihat produk","#produk"],["Hubungi kami","{kontak}"]],"ikonPos":"ka"},{"kelas":"v0","art":"piawai","pill":"POS multi-toko","judul":"Kasir, stok, [[dan laporan.]]","teks":"Catat penjualan, pantau stok per lokasi, dan baca laporan keuangan toko Anda.","fotoAlt":"Ikon Piawai","tombol":[["Buka POS","https://pos.piawai.id/"],["Lihat modul","#modul"]],"ikonPos":"kb"}],"bagian":[{"tipe":"kartu","id":"produk","ikonPos":"ka","eyebrow":"Produk","judul":"Pilih sesuai kebutuhan.","kolom":2,"item":[{"ikon":"web","judul":"CMS Piawai","teks":"Setiap penulis memiliki CMS sendiri untuk menulis dan menerbitkan artikel.","tujuan":"https://cms.piawai.id/"},{"ikon":"edu","judul":"LMS Piawai","teks":"Kelas daring dengan materi, kuis, dan sertifikat.","tujuan":"https://learn.piawai.id/"},{"ikon":"cart","judul":"POS Piawai","teks":"Kasir multi-toko dengan stok, distribusi, dan laporan keuangan.","tujuan":"https://pos.piawai.id/"},{"ikon":"card","judul":"Shop Piawai","teks":"Toko online untuk banyak penjual, pembeli, dan toko.","tujuan":"https://shop.piawai.id/"}]},{"tipe":"sim","id":"coba","latar":"piawai","latarPos":"ka","eyebrow":"Alur kerja","judul":"Dari kebutuhan sampai jalan.","teks":"Simulasi alur permintaan layanan: Diajukan, Dibahas, Selesai.","sim":{"judul":"Permintaan Layanan","label":"simulasi","status":["Diajukan","Dibahas","Selesai"],"awalan":"P-","loket":3,"maks":6,"sedang":"Sedang dibahas","ke":"no.","tambah":"Tambah permintaan","lanjut":"Lanjutkan status","catatan":"Hanya contoh alur;","buka":["kirim permintaan asli","{kontak}"],"nama":["CMS","LMS","POS","Shop"],"tiket":[["P-001","CMS","Selesai",1],["P-002","POS","Dibahas",2],["P-003","LMS","Diajukan"]]},"tombol":[["Hubungi kami","{kontak}"],["Lihat modul","#modul"]]},{"tipe":"katalog","id":"modul","eyebrow":"Modul","judul":"Yang bisa dikerjakan.","tb":"item","kunci":"slug","per":"kelompok","desk":"deskripsi","cari":"Cari modul","tombol":"Lihat","ikonBawaan":"piawai","ikon":{"CMS":"web","LMS":"edu","POS":"cart","Shop":"card"}},{"tipe":"faq","id":"faq","eyebrow":"Tanya jawab","judul":"Yang sering ditanyakan.","item":[["Apa itu Piawai?","Kumpulan aplikasi hasil Pengabdian kepada Masyarakat, antara lain CMS Piawai, LMS Piawai, dan POS Piawai."],["Apakah saya bisa membuat CMS sendiri?","Bisa. CMS dibuat dalam satu langkah dan mendapat alamat publik di cms.piawai.id."],["Apakah POS bisa dipakai lebih dari satu toko?","Bisa. Setiap toko masuk dengan Kode Toko, nama pengguna, dan kata sandi."],["Bagaimana cara menghubungi?","Kirim email ke wawan@sismadi.com."]]},{"tipe":"cta","id":"kontak","ikon":"piawai","ikonPos":"kb","judul":"Mulai dengan Piawai.","teks":"Ceritakan kebutuhan Anda lewat email wawan@sismadi.com.","tombol":[["Kirim email","{kontak}"]]}],"footer":{"tautan":[["CMS","https://cms.piawai.id/"],["LMS","https://learn.piawai.id/"],["POS","https://pos.piawai.id/"],["Shop","https://shop.piawai.id/"],["Email","mailto:wawan@sismadi.com"]]},"gerak":{"kartu":"angkat","hero":"geser","latar":"geser"}};

var appAksenPalet = {"laut":{},"hutan":{"biru":"var(--pColor)","navy":"var(--pDarkColor)","emas":"#f2c14e","langit":"#4fb3bf","hijau":"#9bd36a","indigo":"#5b6fc9"},"senja":{"biru":"var(--pColor)","navy":"var(--pDarkColor)","emas":"#fcd34d","langit":"#38a3c4","hijau":"#5aa469","indigo":"#7c5cbf"},"anggur":{"biru":"var(--pColor)","navy":"var(--pDarkColor)","emas":"#f4c95d","langit":"#5bb5d9","hijau":"#58b28a","indigo":"#6366d1"},"batu":{"biru":"var(--pColor)","navy":"var(--pDarkColor)","emas":"#f2b544","langit":"#4fa3d1","hijau":"#4fa57a","indigo":"#6b73c9"},"mawar":{"biru":"var(--pColor)","navy":"var(--pDarkColor)","emas":"#f6c453","langit":"#4fb0c6","hijau":"#58b08a","indigo":"#7c6bd6"},"emas":{"biru":"var(--pColor)","navy":"var(--pDarkColor)","emas":"#f7d58b","langit":"#5fb3c9","hijau":"#6a9e5b","indigo":"#6b5b95"}};
var appAksen = {"ilustrasi":{"benda":"aksen","latar":["var(--pColor)","var(--pDarkColor)"],"lapisan":false,"bulat":false,"kilau":true},"latar":[{"pada":"body","gen":"b-don","ukuran":380,"posisi":{"kanan":-120,"atas":-120},"opasitas":0.14,"putar":160},{"pada":"body","gen":"b-don","ukuran":120,"posisi":{"kanan":"6%","bawah":"8%"},"opasitas":0.14},{"pada":".lp-slider","gen":"b-don","ukuran":230,"posisi":{"kanan":-70,"atas":-70},"opasitas":0.4,"depan":true},{"pada":".card.aksen","gen":["b-gra","b-don","b-pie"],"ukuran":40,"posisi":{"kanan":14,"bawah":8},"opasitas":0.55}],"warna":{}};
appAksen.warna = appAksenPalet[appLanding.tema.palet] || {};

// tabel katalog Piawai (_T berasal dari dataset.js kit)
var datasetVersi = "2026-12-23a";

var dataset = {
  item: _T("slug|nama|kelompok|deskripsi", [["cms?m=0","Tulis artikel","CMS","Penulis membuat dan menyunting artikel."],["cms?m=1","Profil penulis","CMS","Halaman publik untuk setiap CMS."],["cms?m=2","Komentar","CMS","Pembaca yang sudah masuk bisa berkomentar."],["lms?m=3","Kelas","LMS","Materi belajar daring."],["lms?m=4","Kuis","LMS","Kuis untuk menguji pemahaman."],["lms?m=5","Sertifikat","LMS","Sertifikat untuk peserta."],["pos?m=6","Kasir","POS","Layar kasir untuk penjualan."],["pos?m=7","Stok dan distribusi","POS","Stok per lokasi serta mutasi masuk dan keluar."],["pos?m=8","Laporan keuangan","POS","Neraca saldo, laba rugi, neraca, dan perubahan ekuitas."],["shop?m=9","Katalog dan checkout","Shop","Pembeli memilih produk lalu memesan."],["shop?m=10","Toko penjual","Shop","Satu pemilik bisa mengelola 1 sampai 5 toko."],["shop?m=11","Peran toko","Shop","Kasir dan kurir ditugaskan oleh pemilik toko."]])
};

// ikon hero di layar ponsel
(function ikonHeroPonsel(){
  const d=document;
  if(d.getElementById('ikon-hp-css'))return;
  const st=d.head.appendChild(d.createElement('style'));st.id='ikon-hp-css';
  /* ponsel: ikon hero menjadi ikon latar seperti di kartu (sudut kanan bawah, miring, samar) dan tetap bereaksi terhadap kursor */
  const s='.lp-slide:not(.lh-tengah):not(.lh-polos):not(.lh-foto)';
  st.textContent='@media(max-width:700px){'+s+'>.lp-slide-art{display:block;position:absolute;bottom:-24px;right:-24px;z-index:0}'+s+'>.lp-slide-text{flex:none;position:relative;z-index:1;pointer-events:none}'+s+'>.lp-slide-text :is(a,button){pointer-events:auto}.lp-slide-art>.lp-hero-bg{display:none}.lp-slide-art>.lp-ikon{display:block;opacity:.22;transform:rotate(-15deg);transition:opacity .3s,transform .3s}.lp-slide-art>.lp-ikon svg{display:block;width:180px;height:180px}'+s+':is(:hover,:active)>.lp-slide-art>.lp-ikon{opacity:.5;transform:rotate(0deg) scale(1.08)}}@media(prefers-reduced-motion:reduce){.lp-slide-art>.lp-ikon{transition:none}}';
  /* tinggi hero ponsel mengikuti teks slide terpanjang, sehingga sama di semua slide; hero.tinggiPonsel tetap didahulukan */
  const ponsel=matchMedia('(max-width:700px)'),lihat=window.ResizeObserver&&new ResizeObserver(()=>atur());
  const atur=()=>{
    const w=d.querySelector('.lp-solo');if(!w||(appLanding.hero||{}).tinggiPonsel)return;
    const teks=[...w.querySelectorAll('.lp-slide>.lp-slide-text')];
    const split=teks.length&&teks.every(t=>!t.parentElement.matches('.lh-tengah,.lh-polos,.lh-foto'));
    const tinggi=split&&Math.max(...teks.map(t=>t.offsetHeight));
    if(ponsel.matches&&tinggi)w.style.setProperty('--lpH',(tinggi+96)+'px');else w.style.removeProperty('--lpH');
  };
  const pasang=()=>{if(lihat)d.querySelectorAll('.lp-slide-text').forEach(t=>lihat.observe(t));atur()};
  const isi=d.getElementById('content');
  if(isi)new MutationObserver(pasang).observe(isi,{childList:true,subtree:true});
  ponsel.addEventListener('change',atur);addEventListener('load',pasang);pasang();
})();

// modal katalog
(function modalKatalog(isi){
  if(window.modalHenti)window.modalHenti();
  const d=document,el=(t,s)=>{const e=d.createElement(t);if(s!=null)e.textContent=s;return e};
  const slugkan=s=>String(s).toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'').slice(0,60);
  const bagian=()=>appLanding.bagian.find(b=>b.tipe==='katalog'&&b.tb==='item');
  const data=()=>isi;   /* salinan baris katalog: bentuk dataset.item dari kit bukan array biasa */
  let minta=window.kySlug||new URLSearchParams(location.search).get('p')||(location.hash.match(/^#p-(.+)$/)||[])[1];
  if(minta){window.kySlug='';try{history.replaceState(null,'',location.pathname)}catch(e){}}
  const alamat=h=>{try{history.replaceState(null,'',location.pathname+h)}catch(e){}};
  const tutup=()=>{const m=d.getElementById('modul-modal');if(m){m.remove();alamat('')}};
  function buka(x){
    tutup();
    const m=el('div'),k=el('div'),t=el('button','Tutup');m.id='modul-modal';m.setAttribute('role','dialog');m.setAttribute('aria-modal','true');
    m.style.cssText='position:fixed;inset:0;z-index:9999;background:rgba(0,0,0,.55);display:flex;align-items:center;justify-content:center;padding:16px';
    k.style.cssText='background:#fff;color:#111;border-radius:14px;max-width:640px;width:100%;max-height:85vh;overflow:auto;padding:24px;line-height:1.6';
    t.type='button';t.onclick=tutup;
    [t,el('h2',x.nama),el('small',x.kelompok),el('p',x.deskripsi)].forEach(e=>k.appendChild(e));
    if(/^https?:\/\//i.test(x.slug)){const a=el('a','Buka sumber');a.href=x.slug;a.target='_blank';a.rel='noopener';k.appendChild(a)}
    m.appendChild(k);m.onclick=e=>{if(e.target===m)tutup()};d.body.appendChild(m);alamat('?p='+slugkan(x.slug));t.focus();
  }
  /* kartu dikenali dari teks slug atau nama di dalamnya, jadi tidak bergantung pada kelas maupun tag buatan kit */
  const klik=e=>{
    const bg=bagian();if(!bg||!e.target.closest||e.target.closest('input,select,textarea,label,#modul-modal'))return;
    const label=bg.tombol||'Lihat';let tombol=false;
    for(let n=e.target;n&&n!==d.body;n=n.parentElement){
      const t=n.textContent.trim();
      if(t.length<=label.length+4&&t.includes(label))tombol=true;
      const cocok=data().filter(x=>new RegExp(x.slug.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'(?![0-9])').test(t));
      const hasil=cocok.length?cocok:data().filter(x=>t.includes(x.nama));
      if(hasil.length){if(tombol&&hasil.length===1){e.preventDefault();e.stopImmediatePropagation();buka(hasil[0])}return}
    }
  };
  const esc=e=>{if(e.key==='Escape')tutup()};
  addEventListener('click',klik,true);addEventListener('keydown',esc);
  window.modalHenti=()=>{removeEventListener('click',klik,true);removeEventListener('keydown',esc);tutup()};
  if(minta)addEventListener('load',()=>setTimeout(()=>{const x=data().find(x=>slugkan(x.slug)===minta);if(x)buka(x)},300));
})([{"slug":"cms?m=0","nama":"Tulis artikel","kelompok":"CMS","deskripsi":"Penulis membuat dan menyunting artikel."},{"slug":"cms?m=1","nama":"Profil penulis","kelompok":"CMS","deskripsi":"Halaman publik untuk setiap CMS."},{"slug":"cms?m=2","nama":"Komentar","kelompok":"CMS","deskripsi":"Pembaca yang sudah masuk bisa berkomentar."},{"slug":"lms?m=3","nama":"Kelas","kelompok":"LMS","deskripsi":"Materi belajar daring."},{"slug":"lms?m=4","nama":"Kuis","kelompok":"LMS","deskripsi":"Kuis untuk menguji pemahaman."},{"slug":"lms?m=5","nama":"Sertifikat","kelompok":"LMS","deskripsi":"Sertifikat untuk peserta."},{"slug":"pos?m=6","nama":"Kasir","kelompok":"POS","deskripsi":"Layar kasir untuk penjualan."},{"slug":"pos?m=7","nama":"Stok dan distribusi","kelompok":"POS","deskripsi":"Stok per lokasi serta mutasi masuk dan keluar."},{"slug":"pos?m=8","nama":"Laporan keuangan","kelompok":"POS","deskripsi":"Neraca saldo, laba rugi, neraca, dan perubahan ekuitas."},{"slug":"shop?m=9","nama":"Katalog dan checkout","kelompok":"Shop","deskripsi":"Pembeli memilih produk lalu memesan."},{"slug":"shop?m=10","nama":"Toko penjual","kelompok":"Shop","deskripsi":"Satu pemilik bisa mengelola 1 sampai 5 toko."},{"slug":"shop?m=11","nama":"Peran toko","kelompok":"Shop","deskripsi":"Kasir dan kurir ditugaskan oleh pemilik toko."}]);

var appAkar = true;
