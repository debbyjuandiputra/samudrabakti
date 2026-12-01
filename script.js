/* Dibuat oleh Debby Juandi Putra | https://debbyjuandiputra.github.io/sosmed/ */
console.log("%c Kabinet Samudra Bakti %c Website ini dibuat oleh Debby Juandi Putra %c https://debbyjuandiputra.github.io/sosmed/", "background:#0b3a6b;color:#fff;padding:4px 8px;border-radius:4px 0 0 4px;font-weight:bold", "background:#1f78c8;color:#fff;padding:4px 8px;border-radius:0 4px 4px 0", "color:#1f78c8;padding:4px");
/* ===== ISI DI SINI =====
   HEROES   : daftar foto bersama kabinet yang bergantian (path atau data URI)
   CONTACTS : contact person tiap kepala dinas. Isi dengan nomor WhatsApp
              (contoh "6281234567890"), tautan https://..., atau email. */
const HEROES = ["assets/foto-kabinet.webp", "assets/foto-kabinet-2.webp", "assets/foto-kabinet-3.webp"];
const LOGOS = {unsri:"assets/logo-unsri.webp", himaikel:"assets/logo-himaikel.webp", kabinet:"assets/logo-kabinet.webp"};
const FOTO = {"advo-kadin": "assets/foto/advo-kadin.webp", "advo-sekdin": "assets/foto/advo-sekdin.webp", "bendum1": "assets/foto/bendum1.webp", "bendum2": "assets/foto/bendum2.webp", "danus-kadin": "assets/foto/danus-kadin.webp", "danus-sekdin": "assets/foto/danus-sekdin.webp", "eksternal-kadin": "assets/foto/eksternal-kadin.webp", "eksternal-sekdin": "assets/foto/eksternal-sekdin.webp", "internal-kaderisasi": "assets/foto/internal-kaderisasi.webp", "internal-kadin": "assets/foto/internal-kadin.webp", "internal-psdm": "assets/foto/internal-psdm.webp", "internal-sekdin": "assets/foto/internal-sekdin.webp", "jarohani-kadin": "assets/foto/jarohani-kadin.webp", "jarohani-kerohanian": "assets/foto/jarohani-kerohanian.webp", "jarohani-olahraga": "assets/foto/jarohani-olahraga.webp", "jarohani-sekdin": "assets/foto/jarohani-sekdin.webp", "jarohani-seni": "assets/foto/jarohani-seni.webp", "jarohani-wakil-olahraga": "assets/foto/jarohani-wakil-olahraga.webp", "kesekretariatan-kadin": "assets/foto/kesekretariatan-kadin.webp", "kesekretariatan-sekdin": "assets/foto/kesekretariatan-sekdin.webp", "ketum": "assets/foto/ketum.webp", "medinkom-desain": "assets/foto/medinkom-desain.webp", "medinkom-kadin": "assets/foto/medinkom-kadin.webp", "medinkom-sekdin": "assets/foto/medinkom-sekdin.webp", "medinkom-video": "assets/foto/medinkom-video.webp", "sekum1": "assets/foto/sekum1.webp", "sekum2": "assets/foto/sekum2.webp", "sosmasling-kadin": "assets/foto/sosmasling-kadin.webp", "sosmasling-sekdin": "assets/foto/sosmasling-sekdin.webp", "waketum": "assets/foto/waketum.webp"};
const CONTACTS = {
  kesekretariatan:"6281361267678",   // Aditya Putra Permadi
  internal:"6285773177483",          // Cahya Putra Mahardika
  eksternal:"6289676894685",         // Dede Sumantri
  advo:"https://wa.me/628xxxx",      // belum ada, ganti dengan nomor asli
  sosmasling:"6285840143318",        // M. Akbar Villayudha
  danus:"6282281960684",             // Olga Nabila (Sekretaris Dinas)
  jarohani:"6285766933971",          // Ahmad Marsudi
  medinkom:"62895365266925"          // Indah Mutiara Kusuma
};

const BPH = [
  ["Ketua Umum","Muhammad Ali Akbar Ramadhan"],
  ["Wakil Ketua Umum","Bima Wahyu Prawiro"],
  [["Bendahara Umum I","Ninda Putri Zalianti"],["Bendahara Umum II","Nyayu Mifta Aliffiah Mutiara"],["Sekretaris Umum I","Nyimas Siti Nurhaliza"],["Sekretaris Umum II","Bella Sartika"]]
];

const DINAS = [
 {id:"kesekretariatan",n:"Dinas Kesekretariatan",m:"",k:"Aditya Putra Permadi",s:"Mirell Vanessa Rondonuwu",x:[],
  p:["RESIK","INVENTRA","PROSA","LAMAN","SIMPAN"]},
 {id:"internal",n:"Dinas Internal",m:"Bersatu Mengakar, Bersama Berlayar",k:"Cahya Putra Mahardika",s:"Tazkiyah Aprilia",
  x:[["Kadiv Kaderisasi","Dimas Anugrah Fahrial","internal-kaderisasi"],["Kadiv PSDM","Kezia Rotua Sianipar","internal-psdm"]],
  p:["Open Recruitment","Bukber HIMAIKEL","Dies Natalis Ilmu Kelautan","The Blue Waves","Momentum Wisuda","SPARTA","Ruang Sinergi","LDO dan LDK","PKKMB","HIMA Introduction Day"]},
 {id:"eksternal",n:"Dinas Eksternal",m:"Menjalin Kebersamaan, Menggerakkan Kolaborasi, Menciptakan Perubahan",k:"Dede Sumantri",s:"Ora Hanna Irene Agatha",x:[],
  p:["KUKER","KOSELA","SINTESA","SEMAR LAUT","ALUMNIKA"]},
 {id:"advo",n:"Dinas Aspirasi dan Advokasi",m:"Aspirasi Terstruktur, Solusi Terukur",k:"Maharani Aulia",s:"Cinthya Liza Riawan",x:[],
  p:["Marine Insight","Aspirasi Terbuka Mahasiswa Kelautan","Ocean Beyond the Horizon","Dialog Aspirasi Mahasiswa","Maritim Policy Talk","SCREYON"]},
 {id:"sosmasling",n:"Dinas Sosial Masyarakat dan Lingkungan",m:"Mengabdi Bersama, Menebar Makna",k:"M. Akbar Villayudha",s:"Naura Rahma Aulia",x:[],
  p:["Nusa Bahari","Samudra Tanggap","Samudra for Society","SOS Bahari"]},
 {id:"danus",n:"Dinas Dana dan Usaha",m:"",cp:"Kontak: Olga Nabila, Sekretaris Dinas",k:"Raffysepta Kurniawan",s:"Olga Nabila",x:[],
  p:["Marine’s Market","Marine’s Merchandise","Marine’s PO"]},
 {id:"jarohani",n:"Dinas Jasmani dan Rohani",m:"",k:"Ahmad Marsudi",s:"Adienda Augustiani SM",
  x:[["Kadiv Olahraga","Yerico Hasudungan Nainggolan","jarohani-olahraga"],["Wakadiv Olahraga","Miftahul Jannah Dwi Saputri","jarohani-wakil-olahraga"],["Kadiv Seni","Aliyah Nur Nisrina","jarohani-seni"],["Kabid Kerohanian","Defriansa Musdalifah Hodimah","jarohani-kerohanian"]],
  p:["Ramadhan Cup","Himaikel Cup","Mikat Sehat","Ikel Days Merdeka","IKEL Art for Social","Kantin Musik","Buka Bersama","Bagi-Bagi Takjil","Pengingat Hari Keagamaan","Halal Bihalal"]},
 {id:"medinkom",n:"Dinas Media Informasi dan Komunikasi",m:"Informatif, Kreatif, dan Komunikatif",k:"Indah Mutiara Kusuma",s:"Dyra Khairunnisa",
  x:[["Kadiv Desain Grafis","Reneke Rachim","medinkom-desain"],["Kadiv Videografi","Rizki Agus Wardana","medinkom-video"]],
  p:["Publikasi HIMAIKEL","DIGISEA","Maritime Creativa"]}
];

const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));

function link(v){
  v = (v||"").trim();
  if(!v) return "";
  if(/^https?:\/\//i.test(v)) return v;
  if(v.includes("@")) return "mailto:" + v;
  const d = v.replace(/\D/g,"");
  return d ? "https://wa.me/" + (d.startsWith("0") ? "62" + d.slice(1) : d) : "";
}

/* hero */
/* foto bersama bergantian: memudar dan saling menimpa */
(function(){
  const box = $("hp");
  if(!box || !HEROES.length) return;
  const layers = HEROES.map((u,i) => {
    const e = document.createElement("i");
    e.style.backgroundImage = "url(" + u + ")";
    if(i === 0) e.className = "on";
    box.appendChild(e);
    return e;
  });
  if(layers.length < 2 || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  let cur = 0, z = 1;
  setInterval(() => {
    const prev = layers[cur];
    cur = (cur + 1) % layers.length;
    const nxt = layers[cur];
    nxt.style.zIndex = ++z;
    nxt.classList.add("on");
    setTimeout(() => { if(prev !== layers[cur]) prev.classList.remove("on"); }, 2000);
  }, 6000);
})();
{const LG={lgU:LOGOS.unsri,lgH:LOGOS.himaikel,lgK:LOGOS.kabinet};Object.keys(LG).forEach(k=>{const e=$(k);if(e)e.src=LG[k];});}

const av = (k,c) => FOTO[k] ? '<img class="av'+(c||"")+'" src="'+FOTO[k]+'" alt="" width="64" height="64">' : '<i class="av"></i>';

/* struktur BPH */
(function(){
  const node = (r,n,c,k) => '<div class="node '+(c||"")+'">'+av(k)+'<em>'+esc(r)+'</em><span>'+esc(n)+'</span></div>';
  let h = node(BPH[0][0],BPH[0][1],"top","ketum") + '<div class="vl"></div>' + node(BPH[1][0],BPH[1][1],"","waketum") + '<div class="vl"></div><div class="row">';
  BPH[2].forEach((b,i) => h += '<div class="cell">'+node(b[0],b[1],"mini",["bendum1","bendum2","sekum1","sekum2"][i])+'</div>');
  h += '</div><div class="vl"></div>' + '<div class="node top"><em>Membawahi</em><span>Delapan dinas</span></div>';
  $("tree").innerHTML = h;
})();

/* dinas */
$("dgrid").innerHTML = DINAS.map(d => {
  const rows = [["Kepala Dinas",d.k,d.id+"-kadin"],["Sekretaris Dinas",d.s,d.id+"-sekdin"]].concat(d.x);
  const href = link(CONTACTS[d.id]);
  return '<article class="card"><h3>'+esc(d.n)+'</h3>'
    + (d.m ? '<p class="moto">“'+esc(d.m)+'”</p>' : '')
    + '<ul class="ppl">'+rows.map(r => '<li>'+av(r[2])+'<div><span>'+esc(r[0])+'</span><b>'+esc(r[1])+'</b></div></li>').join("")+'</ul>'
    + (href ? '<a class="kontak" href="'+esc(href)+'" target="_blank" rel="noopener" aria-label="Hubungi '+esc(d.n)+' lewat WhatsApp"><svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M4 3h16a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H9l-5 4v-4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"/></svg>Hubungi via WhatsApp</a>'+(d.cp ? '<span class="cp">'+esc(d.cp)+'</span>' : '')
            : '<span class="kontak off">Kontak: segera tersedia</span>')
    + '<details><summary>Program kerja</summary><ul>'+d.p.map(p => '<li>'+esc(p)+'</li>').join("")+'</ul></details></article>';
}).join("");

/* nav */
/* parallax dan animasi muncul saat scroll */
(function(){
  if(matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  document.documentElement.classList.add("js");
  const hero = $("atas"), items = [].slice.call(document.querySelectorAll("[data-speed]"));
  let tick = false;
  const frame = () => {
    tick = false;
    const y = scrollY, vh = innerHeight;
    if(y < vh * 1.3) hero.style.setProperty("--py", y);
    items.forEach(el => {
      const r = el.parentElement.getBoundingClientRect();
      if(r.bottom < -300 || r.top > vh + 300) return;
      const k = innerWidth < 700 ? 2.2 : 1;
      el.style.transform = "translate3d(0," + ((r.top + el.offsetTop + el.offsetHeight / 2 - vh / 2) * parseFloat(el.dataset.speed) * k).toFixed(1) + "px,0)";
    });
  };
  addEventListener("scroll", () => { if(!tick){ tick = true; requestAnimationFrame(frame); } }, {passive:true});
  addEventListener("resize", frame); frame();
  if(!("IntersectionObserver" in window)) return;
  const io = new IntersectionObserver(es => es.forEach(e => { if(e.isIntersecting){ e.target.classList.add("in"); io.unobserve(e.target); } }), {threshold:.12, rootMargin:"0px 0px -6% 0px"});
  document.querySelectorAll(".misi li,.mk>div,.sec h2,.band h2,.fl h2,.lead,.card,.tree .node,.fl .big").forEach((el,i) => {
    el.classList.add("rv"); el.style.transitionDelay = ((i % 4) * 70) + "ms"; io.observe(el);
  });
})();

const nav = $("nav"), links = $("links"), burger = $("burger");
const onScroll = () => nav.classList.toggle("solid", scrollY > 40);
addEventListener("scroll", onScroll, {passive:true}); onScroll();
burger.addEventListener("click", () => {
  const o = links.classList.toggle("open");
  nav.classList.toggle("open", o);
  burger.setAttribute("aria-expanded", o);
});
links.addEventListener("click", e => { if(e.target.tagName === "A"){ links.classList.remove("open"); nav.classList.remove("open"); burger.setAttribute("aria-expanded", false); } });
