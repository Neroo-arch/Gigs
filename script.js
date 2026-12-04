const $=id=>document.getElementById(id);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const rp=n=>"Rp"+Number(n||0).toLocaleString("id-ID");
const ini=n=>(n||"?").trim().split(/\s+/).slice(0,2).map(w=>w[0]).join("").toUpperCase();
const wa=n=>{n=String(n).replace(/\D/g,"");return n.startsWith("0")?"62"+n.slice(1):n};
const IC={search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',heart:'<path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/>',arrow:'<path d="M5 12h14m-6-6 6 6-6 6"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>'};
const ic=(n,s=22)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${IC[n]}</svg>`;
const LOGO=s=>`<svg width="${s}" height="${s}" viewBox="0 0 48 48" aria-label="Gigs Kampus"><rect width="48" height="48" rx="13" fill="#1E2A5A"/><path d="M33.5 21A10.5 10.5 0 1 0 34 27.5H25.5" fill="none" stroke="#fff" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="35" cy="12.5" r="3.6" fill="#FFB547"/></svg>`;
const LOGOA=s=>`<svg width="${s}" height="${s}" viewBox="0 0 48 48" aria-label="Gigs Kampus"><rect width="48" height="48" rx="13" fill="#1E2A5A"/><path class="lp" pathLength="1" d="M33.5 21A10.5 10.5 0 1 0 34 27.5H25.5"/><circle class="ld" cx="35" cy="12.5" r="3.6" fill="#FFB547"/></svg>`;
$("brand").innerHTML=LOGO(40)+'<span class="wm"><b>Gigs</b> Kampus</span>';
$("lgLogo").innerHTML=LOGOA(56);$("heroLogo").innerHTML=LOGO(200);$("ftLogo").innerHTML=LOGO(36)+'<span><b>Gigs</b> Kampus</span>';
$("icS").innerHTML=ic("search");$("icU").innerHTML=ic("user");$("nx").innerHTML=ic("arrow",24);

/* ===== DATA: [judul, umkm, rating, kategori, durasi, bayaran, deskripsi, alamat, hari buka(0=Min), jam mulai, jam selesai] ===== */
const CATS={"Input Data":["📊","#6aa6ff","#DDEBFF"],"Transkrip Rekaman Suara":["🎙️","#8b6cf0","#E7E0FF"],"Desain Konten Sederhana":["🎨","#ff8a5c","#FFE6D3"],"Moderasi Komentar Media Sosial":["💬","#25a97a","#DDF5EA"]};
const ID="Input Data",TR="Transkrip Rekaman Suara",DS="Desain Konten Sederhana",MO="Moderasi Komentar Media Sosial";
const D=[
["Input Data Penjualan Kedai Kopi (120 baris)","Kopi Margonda",4.9,ID,2,150000,"Memindahkan 120 nota penjualan dari foto ke Google Sheets sesuai template.","Jl. Margonda Raya No. 45, Depok",[1,2,3,4,5,6],7,12],
["Transkrip Wawancara Pelanggan 45 Menit","Roti Bakar Pak Jaya",4.8,TR,3,180000,"Mengetik ulang rekaman wawancara secara verbatim dengan penanda waktu.","Jl. Kemiri Raya No. 12, Depok",[3,4,5,6,0],16,22],
["Desain 3 Slide Carousel Promo Instagram","Thrift Corner Kukusan",4.7,DS,2,120000,"Membuat 3 slide carousel promo akhir bulan di Canva dengan brand kit tersedia.","Jl. Kukusan Teknik No. 8, Depok",[2,3,4,5,6],13,20],
["Moderasi & Balas Komentar Instagram Toko","Seblak Teh Rani",4.9,MO,1,75000,"Membalas dan memilah komentar sesuai panduan jawaban, menandai calon pembeli.","Jl. Raya Sawangan No. 21, Depok",[1,3,5,6,0],18,22],
["Rekap Stok Barang Gudang ke Spreadsheet","Toko Kelontong Berkah",4.6,ID,1,90000,"Merapikan stok dari catatan tulis tangan ke spreadsheet (kode, nama, jumlah).","Jl. Pondok Cina No. 3, Depok",[1,2,3,4,5,6],8,14],
["Transkrip Podcast Kuliner Lokal 30 Menit","Warung Nusantara",4.8,TR,2,140000,"Mentranskrip satu episode podcast kuliner lengkap dengan nama pembicara.","Jl. Margonda Raya No. 102, Depok",[2,4,6],9,15],
["Input Data Pelanggan Laundry (200 kontak)","Laundry Kilat Beji",4.7,ID,3,160000,"Memasukkan 200 data pelanggan dari buku catatan ke template CRM sederhana.","Jl. Nusantara Raya No. 7, Beji",[1,2,3,4,5],9,17],
["Desain Menu Digital 1 Halaman","Ayam Geprek Bu Sri",4.8,DS,2,130000,"Mendesain menu digital satu halaman siap cetak dan bagikan lewat WhatsApp.","Jl. Margonda Raya No. 210, Depok",[1,2,3,4,5,6],14,21],
["Moderasi Grup Komunitas Pelanggan WhatsApp","Bakery Roti Manis",4.6,MO,2,85000,"Memantau grup pelanggan, menjawab pertanyaan umum, dan menghapus spam.","Jl. Tole Iskandar No. 14, Depok",[1,3,5,6,0],10,18],
["Transkrip Rapat Pengurus Koperasi 60 Menit","Koperasi Warga Sukmajaya",4.5,TR,3,200000,"Menyusun notulen dari rekaman rapat dengan poin keputusan dan tindak lanjut.","Jl. Sukmajaya No. 30, Depok",[6,0],9,15],
["Input 80 Resep ke Template Katalog","Dapur Mama Lina",4.7,ID,2,110000,"Menyalin 80 resep tulisan tangan ke tabel katalog dengan takaran standar.","Jl. Cinere Raya No. 19, Depok",[1,2,4,5],8,14],
["Desain 5 Template Story Instagram","Beauty Corner Depok",4.9,DS,3,175000,"Membuat 5 template story promo dengan warna brand dan ruang untuk teks.","Jl. Raya Bogor Km 30, Depok",[2,3,4,5,6],10,19],
["Balas Komentar TikTok Toko Fashion","Hijab Studio Kukusan",4.6,MO,1,70000,"Membalas komentar TikTok sesuai panduan dan mencatat pertanyaan ukuran.","Jl. Kukusan Teknik No. 22, Depok",[0,1,2,3,4,5,6],19,22],
["Rekap Pesanan Katering Bulanan","Katering Bu Wati",4.8,ID,2,125000,"Merekap 150 pesanan katering dari chat ke spreadsheet per tanggal kirim.","Jl. Pancoran Mas No. 5, Depok",[1,2,3,4,5],7,12],
["Transkrip Voice Note Pesanan Pelanggan","Bengkel Motor Sinar",4.4,TR,1,80000,"Mengetik 20 voice note pesanan menjadi daftar kerja yang rapi.","Jl. Raya Sawangan No. 88, Depok",[1,2,3,4,5,6],8,16],
["Desain Logo Sederhana & Kartu Nama","Kedai Es Teh Jumbo",4.7,DS,3,190000,"Membuat logo teks sederhana dan kartu nama digital dalam format PDF.","Jl. Margonda Raya No. 66, Depok",[4,5,6,0],15,22],
["Moderasi Ulasan Google Maps & Marketplace","Toko Buku Pustaka",4.8,MO,2,95000,"Membalas ulasan pelanggan dengan nada ramah dan menandai keluhan penting.","Jl. Pondok Cina No. 17, Depok",[1,2,3,4,5],12,20],
["Input Data Absensi Bimbel (3 kelas)","Bimbel Cerdas Mandiri",4.6,ID,1,85000,"Menyalin lembar absensi tiga kelas ke spreadsheet dan menghitung kehadiran.","Jl. Juanda No. 41, Depok",[1,2,3,4,5],15,21]];
const gigs=D.map((a,i)=>({id:i+1,title:a[0],umkm:a[1],rating:a[2],category:a[3],duration:a[4],reward:a[5],desc:a[6],address:a[7],days:a[8],open:a[9],close:a[10],phone:"0812-3456-"+(7801+i),order:i+1}));
const gg=id=>gigs.find(x=>x.id===id);
const _ph=new Map();
function photo(g){if(_ph.has(g.id))return _ph.get(g.id);const[e,a,b]=CATS[g.category];
  const s=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300"><rect width="300" height="300" fill="${b}"/><circle cx="250" cy="50" r="70" fill="${a}" opacity=".35"/><circle cx="40" cy="270" r="90" fill="#fff" opacity=".6"/><rect x="40" y="70" width="220" height="160" rx="26" fill="#fff"/><rect x="40" y="70" width="220" height="40" rx="20" fill="${a}"/><text x="150" y="97" font-family="Arial" font-weight="700" font-size="14" fill="#fff" text-anchor="middle" textLength="170" lengthAdjust="spacingAndGlyphs">${esc(g.umkm)}</text><text x="150" y="190" font-size="62" text-anchor="middle">${e}</text><circle cx="262" cy="238" r="12" fill="#FFB547"/></svg>`;
  const u="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(s);_ph.set(g.id,u);return u}

/* ===== STATE ===== */
const blank=()=>({profile:{name:"",nim:"",campus:"",semester:"",wa:"",skills:[],bio:""},totalEarnings:0,activeGigs:[],completedGigs:[],fav:[]});
const S=blank(),F={search:"",duration:"all",sort:"new",category:"all"};
const KEY="gigsKampusState_v4",REVIEW_MS=12000,timers=new Set(),DN=["Min","Sen","Sel","Rab","Kam","Jum","Sab"];
let ready=false,applyId=null,applyDay=null,selDay=null;
const reset=()=>Object.assign(S,blank());
const save=()=>{if(!ready)return;try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
function load(){try{const s=JSON.parse(localStorage.getItem(KEY)||"null");if(!s||!s.profile||!s.profile.name)return false;Object.assign(S,s);S.fav=S.fav||[];return true}catch(e){return false}}
function schedule(){S.activeGigs.filter(g=>g.status==="submitted"&&!timers.has(g.id)).forEach(g=>{timers.add(g.id);setTimeout(()=>{timers.delete(g.id);approve(g.id)},Math.max(0,(g.submittedAt||Date.now())+REVIEW_MS-Date.now()))})}
function toast(t,m,type){const el=document.createElement("div");if(type==="error")el.className="e";el.innerHTML=`<b>${esc(t)}</b>${esc(m)}`;$("toasts").appendChild(el);setTimeout(()=>el.remove(),4800)}
const modal=(id,on)=>{const m=$(id);if(on){m.classList.remove("out");m.classList.add("on")}else if(m.classList.contains("on")&&!m.classList.contains("out")){m.classList.add("out");setTimeout(()=>m.classList.remove("on","out"),230)}};
const chips=s=>(s||[]).map(x=>`<span class="chip">${esc(x)}</span>`).join("");
const dk=d=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
const week=()=>Array.from({length:7},(_,i)=>{const d=new Date();d.setDate(d.getDate()+i);return d});
const pad=h=>String(h).padStart(2,"0")+".00";

/* ketersediaan per UMKM */
function slots(g,d){const o=[],now=new Date(),td=dk(d)===dk(now);for(let h=g.open;h+g.duration<=g.close;h++){if(td&&h<=now.getHours())continue;o.push(h)}return o}
const okDays=g=>week().filter(d=>g.days.includes(d.getDay())&&slots(g,d).length);
const availTxt=g=>{const o=[1,2,3,4,5,6,0].filter(x=>g.days.includes(x));return(o.length===7?"Setiap hari":o.map(x=>DN[x]).join(", "))+" · "+pad(g.open)+"–"+pad(g.close)+" WIB"};

/* ===== PROFIL ===== */
function formHTML(pre,btns){
  const f=S.profile,sel=f.skills||[];
  return `<div class="g2"><div><label class="lbl">Nama (sesuai KTM) *</label><input id="${pre}Name" required class="inp" value="${esc(f.name)}"></div><div><label class="lbl">NIM / NPM *</label><input id="${pre}Nim" required class="inp" value="${esc(f.nim)}"></div></div>
  <div class="g3"><div><label class="lbl">Universitas &amp; jurusan *</label><input id="${pre}Campus" required class="inp" placeholder="UI - Sistem Informasi" value="${esc(f.campus)}"></div><div><label class="lbl">Semester *</label><select id="${pre}Sem" required class="inp"><option value="">Pilih…</option>${[1,2,3,4,"5+"].map(n=>`<option ${f.semester==="Semester "+n?"selected":""}>Semester ${n}</option>`).join("")}</select></div></div>
  <div><label class="lbl">WhatsApp aktif *</label><input type="tel" id="${pre}Wa" required class="inp" placeholder="081288990011" value="${esc(f.wa)}"></div>
  <div><label class="lbl">Keahlian utama (min. 1) *</label><div class="g2">${Object.keys(CATS).map(c=>`<label class="sk"><input type="checkbox" class="${pre}Sk" value="${c}" ${sel.includes(c)?"checked":""}>${CATS[c][0]} ${c.replace("Rekaman ","").replace("Komentar Media Sosial","Sosmed").replace(" Sederhana","")}</label>`).join("")}</div></div>
  <div><label class="lbl">Bio / link portofolio</label><textarea id="${pre}Bio" rows="2" class="inp">${esc(f.bio)}</textarea></div>${btns}`;
}
function readForm(pre){
  const skills=[...document.querySelectorAll("."+pre+"Sk:checked")].map(c=>c.value);
  if(!skills.length){toast("Pilih keahlian","Pilih minimal 1 keahlian utama.");return null}
  return{name:$(pre+"Name").value.trim(),nim:$(pre+"Nim").value.trim(),campus:$(pre+"Campus").value.trim(),semester:$(pre+"Sem").value,wa:$(pre+"Wa").value.trim(),skills,bio:$(pre+"Bio").value.trim()};
}
function openLogin(){$("lgLogo").innerHTML=LOGOA(56);$("loginForm").innerHTML=formHTML("lg",`<div style="display:flex;gap:10px;flex-wrap:wrap"><button type="button" class="btn bo" onclick="logout()">Logout</button><button class="btn by" style="flex:1">Masuk &amp; Simpan Profil</button></div>`);modal("loginModal",1)}
function logout(){ready=false;try{localStorage.removeItem(KEY)}catch(e){}reset();syncProfile();renderAll();openLogin();toast("Berhasil logout","Data akun dikosongkan.")}
$("loginForm").addEventListener("submit",e=>{
  e.preventDefault();const p=readForm("lg");if(!p)return;
  if(S.profile.nim&&S.profile.nim!==p.nim)reset();
  Object.assign(S.profile,p);ready=true;modal("loginModal",0);syncProfile();renderAll();schedule();
  toast("Profil tersimpan",`Selamat datang, ${p.name.split(" ")[0]}! Kamu siap melamar tugas.`);
});
function toggleEdit(force){
  const open=typeof force==="boolean"?force:$("editPanel").style.display==="none";
  $("editPanel").style.display=open?"block":"none";$("editLbl").textContent=open?"Tutup Edit":"Edit Profil";
  if(open)$("editForm").innerHTML=formHTML("ed",`<div style="display:flex;gap:10px"><button type="button" class="btn bo" onclick="toggleEdit(false)">Batal</button><button class="btn bn" style="flex:1">Simpan Perubahan</button></div>`);
}
$("editForm").addEventListener("submit",e=>{e.preventDefault();const p=readForm("ed");if(!p)return;Object.assign(S.profile,p);syncProfile();toggleEdit(false);toast("Profil diperbarui","Perubahan berhasil disimpan.")});
function syncProfile(){
  const p=S.profile;
  $("avatar").textContent=ini(p.name);$("pName").textContent=p.name||"Belum masuk";
  $("pCampus").textContent=p.name?`${p.campus||"-"} (${p.semester||"-"})`:"Silakan masuk untuk memulai";
  $("pNim").textContent=p.nim||"-";$("pWa").textContent=p.wa||"-";$("pSkills").innerHTML=chips(p.skills);$("pBio").textContent=p.bio||"Belum ada bio.";
  const sc=S.completedGigs.map(c=>Number(c.qualityScore||5));
  $("pRate").textContent=sc.length?`${(sc.reduce((a,b)=>a+b,0)/sc.length).toFixed(1)} / 5.0`:"Belum ada rating";
  save();
}

/* ===== LOWONGAN ===== */
function filtered(){
  const q=F.search.toLowerCase();
  const l=gigs.filter(g=>(F.category==="all"||g.category===F.category)&&(F.duration==="all"||g.duration===+F.duration)&&(!q||[g.title,g.umkm,g.category,g.desc].join(" ").toLowerCase().includes(q)));
  return l.sort(F.sort==="hi"?(a,b)=>b.reward-a.reward:F.sort==="rate"?(a,b)=>b.rating-a.rating:F.sort==="short"?(a,b)=>a.duration-b.duration:(a,b)=>b.order-a.order);
}
const applied=id=>S.activeGigs.some(a=>a.gigId===id)||S.completedGigs.some(c=>c.gigId===id);
function renderGigs(){
  const l=filtered();$("gigCount").textContent=l.length;$("empty").style.display=l.length?"none":"block";
  $("list").innerHTML=l.map(g=>`<article class="lc" style="--ac:${CATS[g.category][1]}"><img src="${photo(g)}" alt="Foto usaha ${esc(g.umkm)}" loading="lazy" decoding="async"><span class="tg">⏱ ${g.duration} jam</span><span class="tq">★ ${g.rating}</span>
   <div><span class="chip">${CATS[g.category][0]} ${esc(g.category)}</span> <span class="chip g">✓ Terverifikasi</span><h3>${esc(g.title)}</h3><small>${esc(g.umkm)} · ★ ${g.rating} · ${g.duration} jam · ${esc(g.address)}</small><p>${esc(g.desc)}</p><div class="av2">🗓 Tersedia: ${esc(availTxt(g))}</div></div>
   <div class="pr"><b>${rp(g.reward)}</b><small>Bayaran bersih</small>${applied(g.id)?`<span class="chip g">Sudah dilamar</span>`:`<button class="btn by" onclick="openApply(${g.id})">Lamar &amp; jadwalkan</button>`}</div></article>`).join("");
}
function renderBest(){
  const top=[...gigs].sort((a,b)=>b.reward/b.duration-a.reward/a.duration||b.rating-a.rating).slice(0,6);
  $("bs").innerHTML=top.map((g,i)=>`<div class="bc"><div class="bi" onclick="openApply(${g.id})"><img src="${photo(g)}" alt="Foto usaha ${esc(g.umkm)}" loading="lazy" decoding="async"><span class="rk">#${i+1}</span><span class="bdg">${rp(g.reward/g.duration/1000)}rb/jam</span></div>
   <div class="br"><div><span class="chip">${g.duration} jam</span> <span class="chip">${CATS[g.category][0]}</span></div><button class="fv ${S.fav.includes(g.id)?"on":""}" onclick="fav(${g.id})" aria-label="Simpan">${ic("heart",24)}</button></div>
   <h3>${esc(g.title)}</h3><b>${rp(g.reward)}</b><span class="sn">${esc(g.umkm)}</span></div>`).join("");
}
function fav(id){S.fav=S.fav.includes(id)?S.fav.filter(x=>x!==id):[...S.fav,id];save();renderBest()}
$("nx").onclick=()=>$("bs").scrollBy({left:280,behavior:"smooth"});
function catBtns(){$("cats").innerHTML=[["all","Semua kategori"],...Object.keys(CATS).map(c=>[c,`${CATS[c][0]} ${c}`])].map(([k,l])=>`<label class="rad ${F.category===k?"on":""}"><input type="radio" name="cat" value="${k}" ${F.category===k?"checked":""}>${l}</label>`).join("")}
function resetFilters(){clearTimeout(_qt);Object.assign(F,{search:"",duration:"all",sort:"new",category:"all"});$("q").value="";$("dur").value="all";$("sort").value="new";catBtns();renderGigs()}
let _qt;$("q").oninput=e=>{const v=e.target.value.trim();clearTimeout(_qt);_qt=setTimeout(()=>{F.search=v;renderGigs();if(F.search)$("lowongan").scrollIntoView({behavior:"smooth"})},180)};
$("dur").onchange=e=>{F.duration=e.target.value;renderGigs()};
$("sort").onchange=e=>{F.sort=e.target.value;renderGigs()};
$("cats").onchange=e=>{F.category=e.target.value;catBtns();renderGigs()};

/* ===== LAMAR + JADWAL ===== */
function fillTimes(){
  const g=gg(applyId),d=week().find(x=>dk(x)===applyDay);if(!g||!d)return;
  $("tm").innerHTML=slots(g,d).map(h=>`<option value="${h}">${pad(h)} – ${pad(h+g.duration)} WIB</option>`).join("");
}
function pickDay(k){applyDay=k;renderDayPick();fillTimes()}
function renderDayPick(){$("dayPick").innerHTML=okDays(gg(applyId)).map(d=>`<button type="button" class="cat ${dk(d)===applyDay?"on":""}" onclick="pickDay('${dk(d)}')">${DN[d.getDay()]} ${d.getDate()}</button>`).join("")}
function openApply(id){
  const p=S.profile;
  if(!(p.name&&p.nim&&p.campus&&p.wa)){toast("Profil belum lengkap","Lengkapi profil sebelum melamar.");openLogin();return}
  if(applied(id)){toast("Sudah dilamar","Tugas ini sudah ada di jadwalmu.");return}
  const g=gg(id),ds=okDays(g);
  if(!ds.length){toast("Belum ada slot",`${g.umkm} tidak punya slot tersisa minggu ini.`,"error");return}
  applyId=id;applyDay=dk(ds[0]);
  $("mTitle").textContent=g.title;$("mInfo").textContent=`${g.umkm} · Rating ${g.rating}`;$("mDesc").textContent=g.desc;$("mAddr").textContent=g.address;$("mImg").src=photo(g);
  $("mMap").href="https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(g.umkm+" "+g.address);
  $("mPhone").textContent=g.phone;$("mWa").href=`https://wa.me/${wa(g.phone)}?text=`+encodeURIComponent(`Halo Kak, saya tertarik dengan tugas “${g.title}” di Gigs Kampus.`);
  $("mAvail").textContent="🗓 Tersedia: "+availTxt(g);
  $("mDur").textContent=g.duration+" Jam";$("mReward").textContent=rp(g.reward);
  renderDayPick();fillTimes();modal("applyModal",1);
}
$("confirmApply").onclick=()=>{
  const g=gg(applyId);if(!g)return;const h=+$("tm").value;
  if(!h&&h!==0||!$("tm").value){toast("Pilih jam","Pilih jam mulai yang tersedia.","error");return}
  const clash=S.activeGigs.find(a=>a.date===applyDay&&h<a.start+a.duration&&a.start<h+g.duration);
  if(clash){toast("Jadwal bentrok",`Bentrok dengan “${clash.title}” (${pad(clash.start)}–${pad(clash.start+clash.duration)}). Pilih jam lain.`,"error");return}
  if(!applied(g.id))S.activeGigs.unshift({id:Date.now(),gigId:g.id,title:g.title,umkm:g.umkm,category:g.category,duration:g.duration,reward:g.reward,status:"working",date:applyDay,start:h});
  selDay=applyDay;modal("applyModal",0);renderAll();
  toast("Lamaran diterima!",`${g.umkm} menerima lamaranmu. Dana ${rp(g.reward)} terkunci di Escrow.`);
  $("jadwal").scrollIntoView({behavior:"smooth"});
};
function renderSched(){
  const ws=week();if(!selDay)selDay=dk(ws[0]);
  const items=S.activeGigs.filter(a=>a.date);
  $("wk").innerHTML=ws.map(d=>`<button class="dy ${dk(d)===selDay?"on":""}" onclick="selDay='${dk(d)}';renderSched()">${DN[d.getDay()]}<b>${d.getDate()}</b>${items.some(a=>a.date===dk(d))?"<i></i>":""}</button>`).join("");
  const day=items.filter(a=>a.date===selDay);
  let h="";for(let i=8;i<22;i++)h+=`<div class="hr">${pad(i)}</div>`;
  h+=day.map(a=>`<div class="blk ${a.status==="submitted"?"s":""}" style="top:${Math.max(0,a.start-8)*46}px;height:${a.duration*46-4}px"><div>${esc(a.title)}</div><div style="font-weight:500">${esc(a.umkm)} · ${pad(a.start)}–${pad(a.start+a.duration)} · ${rp(a.reward)}</div></div>`).join("");
  $("tl").innerHTML=h;$("agendaInfo").textContent=day.length?`${day.length} tugas pada hari ini`:"Belum ada tugas pada hari ini";
}

/* ===== SUBMIT PDF & PENILAIAN REALISTIS ===== */
const fsize=b=>!b?"1.2 MB":b<1024?b+" B":b<1048576?(b/1024).toFixed(1)+" KB":(b/1048576).toFixed(2)+" MB";
function validate(f){
  const ext=f.name&&f.name.includes(".")?f.name.split(".").pop().toLowerCase():"";
  if(ext!=="pdf")return{ok:false,reason:`File ${ext?"."+ext:"tanpa ekstensi"} ditolak. Hanya PDF (.pdf) yang diterima.`};
  if(!f.sizeBytes||f.sizeBytes<1024)return{ok:false,reason:"File kosong atau terlalu kecil (di bawah 1 KB)."};
  return{ok:true};
}
/* ekspektasi ukuran PDF (KB per jam kerja) & kriteria khusus tiap jenis tugas */
const EXP={[ID]:40,[TR]:25,[DS]:150,[MO]:15};
const KW={[ID]:/baris|data|kolom|sheet|rekap|template/i,[TR]:/menit|rekaman|verbatim|timestamp|waktu|pembicara/i,[DS]:/slide|desain|canva|warna|font|brand|logo|template/i,[MO]:/komentar|balas|spam|ulasan|pertanyaan|panduan/i};
const CRIT={[ID]:"kelengkapan & kerapian data",[TR]:"ketepatan transkrip",[DS]:"kesesuaian desain dengan brand",[MO]:"kualitas balasan & pemilahan"};
const REV={
[ID]:["Datanya masih ada yang kurang, tolong dilengkapi lagi ya.","Data sudah terisi dan cukup rapi, hanya perlu sedikit pengecekan ulang.","Data lengkap, rapi, dan sesuai template. Mantap!"],
[TR]:["Transkrip belum utuh, beberapa bagian rekaman terlewat.","Transkrip cukup akurat, penanda waktu masih perlu dirapikan.","Transkrip akurat dan lengkap dengan penanda waktu. Terima kasih!"],
[DS]:["Desain belum sesuai brand kit, perlu revisi warna dan tata letak.","Desain sudah bagus, beberapa elemen teks perlu disesuaikan.","Desain rapi, sesuai brand, dan siap diunggah. Keren!"],
[MO]:["Balasan masih terlalu sedikit dan beberapa komentar belum terpilah.","Balasan sopan dan sesuai panduan, tinggal tambah kecepatan respons.","Balasan ramah, cepat, dan pemilahan pembeli tepat. Terima kasih!"]};
function quality(g,f,note){
  const exp=EXP[g.category]*g.duration*1024,r=f.sizeBytes/exp,n=[];let s=3.4;
  if(r>=1){s+=.8;n.push("isi file lengkap untuk "+g.duration+" jam kerja")}else if(r>=.5){s+=.4;n.push("isi file cukup, sebagian ringkas")}else n.push("isi file tipis untuk beban tugas ini");
  const p=g.date.split("-"),end=new Date(+p[0],+p[1]-1,+p[2],g.start+g.duration);
  if(Date.now()<=end){s+=.3;n.push("tepat waktu")}else{s-=.3;n.push("melewati jadwal")}
  note=(note||"").trim();
  if(KW[g.category].test(note)){s+=.3;n.push("catatan menyebut detail tugas")}else n.push("catatan kurang spesifik");
  if(note.length>30)s+=.1;
  s=Math.min(5,Math.max(3,Math.round(s*10)/10));
  const t=s>=4.5?2:s>=4?1:0;
  return{score:s,stars:Math.round(s),summary:"Kriteria "+CRIT[g.category]+": "+n.join(", ")+".",review:REV[g.category][t]};
}
async function submitWork(e,id){
  e.preventDefault();const gig=S.activeGigs.find(g=>g.id===id);if(!gig)return;
  const file=$("wf_"+id).files[0],note=$("wn_"+id).value.trim();
  if(!file){toast("Pilih file PDF","Unggah file PDF hasil pekerjaanmu.");return}
  let chk=validate({name:file.name,sizeBytes:file.size});
  if(chk.ok){const head=await file.slice(0,4).text();if(head!=="%PDF")chk={ok:false,reason:"Isi file bukan PDF yang valid. Ekspor ulang ke format PDF."}}
  if(!chk.ok){gig.rejected=true;gig.revisionMessage=chk.reason;renderDash();toast("Pengiriman ditolak otomatis",chk.reason,"error");return}
  Object.assign(gig,{status:"submitted",rejected:false,revisionMessage:"",submittedAt:Date.now(),submittedNote:note||"Hasil pekerjaan telah selesai sesuai instruksi.",submittedFile:{name:file.name,size:fsize(file.size),sizeBytes:file.size}});
  renderAll();schedule();toast("PDF terkirim!",`“${file.name}” dikirim ke ${gig.umkm}. Dana cair setelah disetujui.`);
}
function approve(id){
  const i=S.activeGigs.findIndex(g=>g.id===id);if(i<0)return;
  const gig=S.activeGigs[i],chk=validate(gig.submittedFile||{});
  if(!chk.ok){gig.status="working";gig.rejected=true;gig.revisionMessage=chk.reason;renderAll();toast("Pengiriman ditolak otomatis",chk.reason,"error");return}
  const q=quality(gig,gig.submittedFile,gig.submittedNote);
  S.activeGigs.splice(i,1);S.totalEarnings+=gig.reward;
  S.completedGigs.unshift({id:Date.now(),gigId:gig.gigId,title:gig.title,umkm:gig.umkm,category:gig.category,reward:gig.reward,date:"Hari ini",fileName:gig.submittedFile.name,fileSize:gig.submittedFile.size,studentNote:gig.submittedNote,umkmRatingToStudent:q.stars,qualityScore:q.score,qualityBreakdown:q.summary,umkmReview:q.review,studentRatingToUmkm:0,ratedByStudent:false});
  syncProfile();renderAll();toast(`Disetujui (skor ${q.score.toFixed(1)}/5.0) & dana cair!`,`${gig.umkm} menyetujui hasil kerjamu. ${rp(gig.reward)} masuk ke saldo.`);
}
function contact(it){
  const g=gg(it.gigId);if(!g)return"";
  return `<div style="display:flex;gap:12px;align-items:center;margin:10px 0"><img src="${photo(g)}" alt="" style="width:54px;height:54px;border-radius:14px;object-fit:cover"><div style="flex:1;font-size:12px"><b>${esc(g.umkm)} · ${esc(g.phone)}</b><br><span class="mu">${esc(g.address)}</span></div><a class="btn bg" style="padding:7px 14px" target="_blank" rel="noopener" href="https://wa.me/${wa(g.phone)}?text=${encodeURIComponent(`Halo Kak, saya mengerjakan tugas “${it.title}” di Gigs Kampus.`)}">WhatsApp</a></div>`;
}
function renderDash(){
  const b=rp(S.totalEarnings);$("bal").textContent=b;$("navBal").textContent="Saldo: "+b;
  $("pDone").textContent=`(${S.completedGigs.length} portofolio)`;$("actCount").textContent=S.activeGigs.length;
  const when=it=>it.date?`<span class="chip g">🗓 ${esc(it.date)} · ${pad(it.start)}–${pad(it.start+it.duration)}</span>`:"";
  $("active").innerHTML=S.activeGigs.length?S.activeGigs.map(it=>it.status==="working"?`
   <div class="it"><div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap"><div><span class="chip">Tahap 1 · Sedang dikerjakan</span> ${when(it)}<h4 style="font-size:16px;margin-top:6px">${esc(it.title)}</h4><small class="mu">${esc(it.umkm)} · ${it.duration} jam</small></div><div style="text-align:right"><span class="lbl">Escrow terkunci</span><b>${rp(it.reward)}</b></div></div>
   ${it.revisionMessage?`<div class="er"><b>Pengiriman ditolak otomatis:</b> ${esc(it.revisionMessage)}</div>`:""}${contact(it)}
   <form onsubmit="submitWork(event,${it.id})" style="display:grid;gap:10px"><div><label class="lbl">Unggah hasil (.pdf) *</label><input type="file" id="wf_${it.id}" required accept=".pdf,application/pdf"></div>
   <div><label class="lbl">Catatan untuk UMKM</label><input id="wn_${it.id}" class="inp" placeholder="Halo Kak, file hasil kerja sudah selesai…"></div><button class="btn bn">Kirim hasil pekerjaan</button></form></div>`
  :`<div class="it w"><div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap"><div><span class="chip">Tahap 2 · Menunggu feedback UMKM</span><h4 style="font-size:16px;margin-top:6px">${esc(it.title)}</h4><small class="mu">${esc(it.umkm)}</small></div><b>${rp(it.reward)}</b></div>${contact(it)}
   <p style="font-size:13px">📄 <b>${esc(it.submittedFile.name)}</b> (${esc(it.submittedFile.size)}) — <i>“${esc(it.submittedNote)}”</i></p><p class="mu" style="font-size:12px;margin-top:6px">Sedang diperiksa ${esc(it.umkm)}. Dana cair otomatis setelah disetujui.</p></div>`).join("")
  :`<div class="it mu" style="text-align:center;font-size:14px">Belum ada tugas aktif. Pilih lowongan untuk mulai bekerja.</div>`;
  $("done").innerHTML=S.completedGigs.length?S.completedGigs.map(it=>{
    const qs=Number(it.qualityScore||5),st=it.umkmRatingToStudent||5;
    return `<div class="it"><div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap"><div><span class="chip">${esc(it.category)}</span><h4 style="font-size:16px;margin-top:6px">${esc(it.title)}</h4><small class="mu">${esc(it.umkm)} · selesai ${esc(it.date)} · 📄 ${esc(it.fileName)} (${esc(it.fileSize)})</small></div>
    <div style="text-align:right"><b style="color:#0c8a57">+${rp(it.reward)}</b><br><button class="btn bo" style="padding:6px 14px;margin-top:6px" onclick="preview(${it.id})">Lihat hasil</button></div></div>
    <div class="g2" style="margin-top:12px;font-size:12px"><div><b class="lbl">Rating kualitas ${qs.toFixed(1)}/5.0</b><span style="color:#c98300">${"★".repeat(st)}${"☆".repeat(5-st)}</span><p class="mu">${esc(it.qualityBreakdown)}</p></div>
    <div><b class="lbl">Nilaimu untuk UMKM</b>${it.ratedByStudent?`<span style="color:#c98300">${"★".repeat(it.studentRatingToUmkm)}</span>`:[1,2,3,4,5].map(s=>`<button class="cat" style="padding:3px 9px" onclick="rate(${it.id},${s})">${s}★</button>`).join(" ")}</div></div></div>`}).join(""):`<div class="it mu" style="text-align:center;font-size:14px">Belum ada portofolio. Selesaikan tugas pertamamu.</div>`;
  syncProfile();
}
function mock(it){
  const u=esc(it.umkm),c=it.category;
  if(c===ID)return `<b style="color:var(--y)">Rekap_Data_Terverifikasi.pdf</b><br>001 · INV-1101 · Produk Utama · Rp45.000<br>002 · INV-1102 · Paket Hemat · Rp78.000<br>003 · INV-1103 · Add-on · Rp24.000<br><span style="opacity:.7">* Cuplikan data untuk ${u}</span>`;
  if(c===TR)return `<b style="color:var(--y)">Transkrip verbatim</b><br>[00:01:14] Pewawancara: “Apa yang membuat mahasiswa tertarik membeli di sekitar kampus?”<br>[00:01:28] Narasumber: “Harga ramah kantong dan tempat nyaman.”<br><span style="opacity:.7">* Cuplikan untuk ${u}</span>`;
  if(c===DS)return `<b style="color:var(--y)">Desain konten</b><br>Slide 1 · PROMO AKHIR BULAN<br>Slide 2 · PAKET KOMBO HEMAT<br>Slide 3 · ORDER VIA QRIS<br><span style="opacity:.7">* Disetujui ${u}</span>`;
  return `<b style="color:var(--y)">Log moderasi · komentar terbalas</b><br>@rani_mhs: “Lokasi tokonya di mana?” → dibalas &amp; pin alamat<br>@dimas.p: “Bisa QRIS?” → dibalas<br><span style="opacity:.7">* Untuk ${u}</span>`;
}
function preview(id){
  const it=S.completedGigs.find(c=>c.id===id);if(!it)return;
  const qs=Number(it.qualityScore||5),st=it.umkmRatingToStudent||5;
  $("pvTitle").textContent=it.title;$("pvMeta").textContent=`${it.umkm} · ${it.category} · selesai ${it.date}`;$("pvFile").textContent=it.fileName;
  $("pvSize").textContent=`Ukuran: ${it.fileSize} · terverifikasi Escrow`;$("pvReward").textContent=`${rp(it.reward)} (100% cair)`;
  $("pvBody").innerHTML=mock(it);$("pvNote").textContent=it.studentNote;$("pvRate").textContent=`${"★".repeat(st)}${"☆".repeat(5-st)} (${qs.toFixed(1)}/5.0)`;
  $("pvSum").textContent=it.qualityBreakdown;$("pvFb").textContent=`“${it.umkmReview}”`;modal("prevModal",1);
}
function rate(id,s){const it=S.completedGigs.find(c=>c.id===id);if(!it)return;it.studentRatingToUmkm=s;it.ratedByStudent=true;renderDash();toast("Rating tercatat",`Kamu memberi ${s} bintang untuk ${it.umkm}.`)}
function withdraw(){
  if(S.totalEarnings<=0){toast("Saldo kosong","Selesaikan tugas terlebih dahulu.");return}
  const a=S.totalEarnings;S.totalEarnings=0;renderDash();toast("Pencairan diproses!",`Penarikan ${rp(a)} (0% biaya admin) dikirim ke e-wallet terdaftar.`);
}
$("disputeForm").onsubmit=e=>{e.preventDefault();modal("disputeModal",0);e.target.reset();toast("Laporan diterima","Tim Gigs Kampus membekukan sementara dana Escrow dan akan menghubungi kedua pihak via WhatsApp.")};

/* ===== KONTEN STATIS ===== */
$("tk").innerHTML=Array(2).fill(["Bayaran 100% utuh","Dana aman di Escrow","Tugas 1–3 jam dari kos","UMKM terverifikasi sekitar kampus","Cair via GoPay · OVO · DANA · ShopeePay"].map(x=>`<span>${x}</span>`).join("")).join("");
$("steps").innerHTML=[["Verifikasi lowongan","Tim kami memeriksa identitas UMKM dan kejelasan tugas sebelum lowongan tayang."],["Lamar, jadwalkan & Escrow","Pilih hari dan jam sesuai ketersediaan UMKM, lalu dana dikunci di Escrow sehingga pembayaranmu terjamin."],["Kerjakan & kirim PDF","Kerjakan tugas 1–3 jam dari kos, lalu unggah hasil kerja dalam format PDF."],["Dana cair 100% & portofolio","Begitu disetujui, dana cair penuh tanpa potongan dan tersimpan sebagai portofolio berating."]]
 .map((s,i)=>`<div class="card"><div class="n ${i==3?"y":""}">${i+1}</div><h3 style="font-size:18px;margin-bottom:6px">${esc(s[0])}</h3><p class="mu" style="font-size:14px">${esc(s[1])}</p></div>`).join("");

/* ===== EFEK VISUAL (tidak mengubah fungsi lain) ===== */
function runIntro(){
  const it=$("intro");let done=false;it.classList.add("on");
  const end=()=>{if(done)return;done=true;it.classList.add("off");setTimeout(()=>{it.classList.remove("on","off");openLogin()},650)};
  $("skip").onclick=end;setTimeout(end,3200);
}
function initFX(){
  const rv=[...document.querySelectorAll(".sh,.mk,.wk,.tl,.dg,.bw,.stp .card,#cara-kerja .lbl,#cara-kerja h2")];
  rv.forEach((el,i)=>{el.classList.add("rv");el.style.transitionDelay=(el.closest(".stp")?(i%4)*.09:0)+"s"});
  if("IntersectionObserver"in window){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.08});rv.forEach(el=>io.observe(el))}
  else rv.forEach(el=>el.classList.add("in"));
  const links=[...document.querySelectorAll(".nav a")],secs=links.map(a=>$(a.getAttribute("href").slice(1)));
  const pg=$("pg");
  const onS=()=>{const h=document.documentElement,m=h.scrollHeight-innerHeight;pg.style.width=(m>0?scrollY/m*100:0)+"%";let cur=-1;secs.forEach((s,i)=>{if(s&&s.getBoundingClientRect().top<innerHeight*.4)cur=i});links.forEach((a,i)=>a.classList.toggle("on",i===cur))};
  let _tk=false;addEventListener("scroll",()=>{if(_tk)return;_tk=true;requestAnimationFrame(()=>{_tk=false;onS()})},{passive:true});onS();
  initPerf();
}
/* ===== RINGANKAN: jeda animasi di luar layar / tab tidak aktif ===== */
function initPerf(){
  if("IntersectionObserver"in window){
    const po=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle("pz",!e.isIntersecting)),{rootMargin:"80px"});
    document.querySelectorAll(".hero,.tick").forEach(el=>po.observe(el));
  }
  document.addEventListener("visibilitychange",()=>document.documentElement.classList.toggle("hid",document.hidden));
}
function renderAll(){renderGigs();renderBest();renderSched();renderDash()}
addEventListener("DOMContentLoaded",()=>{ready=load();catBtns();syncProfile();renderAll();schedule();initFX();if(!ready)runIntro()});