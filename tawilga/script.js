var WORKS = [
 {img:'img/img/photo1.jpg',  title:'Орчин үеийн гал тогоо',      price:3200000, info:'Материал: Солонгос МДФ\nБаталгаа: 3 жил\nБайр: 3 өрөө, Баянзүрх',
  mats:['Гялгар цагаан','Матт хөх'], hws:['Зөөлөн хаагддаг нугас','Зөөлөн хаагддаг зам','Хар бариул','LED тууз гэрэл']},
 {img:'img/img/photo2.jpg',  title:'Давхар хувцасны шүүгээтэй ор', price:2450000, info:'Материал: Орос ЛДСП\nБаталгаа: 2 жил',
  mats:['Цагаан','Байгалийн царс'], hws:['Гүйдэг хаалганы систем','Энгийн нугас']},
 {img:'img/img/photo3.jpg',  title:'Хананд суулгасан ТВ тавиур',  price:1850000, info:'Материал: Цэвэр мод\nБаталгаа: 5 жил',
  mats:['Царс'], hws:['LED тууз гэрэл']},
 {img:'img/img/photo4.jpg',  title:'Ажлын өрөөний ширээ',         price:780000,  info:'Материал: ЛДСП',
  mats:['Цайвар саарал'], hws:['Шургуулганы зам','Хар бариул']},
 {img:'img/img/photo5.jpg',  title:'Орцны шүүгээ',                price:950000,  info:'Материал: МДФ',
  mats:['Матт ногоон'], hws:['Зөөлөн хаагддаг нугас','Алтлаг бариул']},
 {img:'img/img/photo6.jpg',  title:'Хоолны ширээ, сандал',        price:1300000, info:'Материал: Мод',
  mats:['Хус'], hws:[]},
 {img:'img/img/photo7.jpg',  title:'Номын шүүгээ',                price:1100000, info:'Материал: ЛДСП',
  mats:['Цагаан'], hws:['Энгийн нугас']},
 {img:'img/img/photo8.jpg',  title:'Хүүхдийн өрөөний иж бүрдэл',  price:2900000, info:'Материал: ЛДСП, МДФ',
  mats:['Цагаан','Матт ногоон'], hws:['Зөөлөн хаагддаг нугас','Хар бариул']},
 {img:'img/img/photo9.jpg',  title:'Тольтой тавиур, тумб',        price:640000,  info:'Материал: МДФ',
  mats:['Гялгар цагаан'], hws:[]},
 {img:'img/img/photo10.jpg', title:'Буйдан, журнал ширээ',        price:2100000, info:'Материал: Даавуу, мод',
  mats:[], hws:[]}
];

function badge(w){ return w.sample ? '<span class="badge">Жишээ загвар</span>' : ''; }
function money(n){ return '₮' + Number(n).toLocaleString('en-US'); }
function esc(s){ return String(s).replace(/[&<>"]/g, function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];}); }
function imgTag(w){ return '<img src="'+esc(w.img)+'" alt="'+esc(w.title)+'" loading="lazy" onerror="this.remove()">'; }

/* ---- Загвар солих ---- */
var themeToggle = document.getElementById('themeToggle');
var root = document.documentElement;
try{
  var saved = localStorage.getItem('theme');
  if(saved){ root.setAttribute('data-theme', saved); themeToggle.textContent = saved==='dark' ? '☀️' : '🌙'; }
}catch(e){}
themeToggle.addEventListener('click', function(){
  var next = root.getAttribute('data-theme')==='dark' ? 'light' : 'dark';
  root.setAttribute('data-theme', next);
  themeToggle.textContent = next==='dark' ? '☀️' : '🌙';
  try{ localStorage.setItem('theme', next); }catch(e){}
});

/* ---- Шүүлтүүр + эргэдэг карт ---- */
document.querySelectorAll('.filter-btn[data-filter]').forEach(function(b){
  b.addEventListener('click', function(){
    var cat = b.getAttribute('data-filter');
    document.querySelectorAll('.filter-btn[data-filter]').forEach(function(x){ x.classList.remove('active'); });
    b.classList.add('active');
    document.querySelectorAll('.portfolio-card').forEach(function(c){
      c.style.display = (cat==='all' || c.getAttribute('data-category')===cat) ? 'block' : 'none';
    });
  });
});
document.querySelectorAll('.card-inner').forEach(function(c){
  c.addEventListener('click', function(){ c.classList.toggle('is-flipped'); });
});

/* ---- Хийсэн ажлуудын тусдаа цонх ---- */
var modal = document.getElementById('worksModal');
var mList = document.getElementById('mList'), mView = document.getElementById('mView');
var current = 0;

var grid = document.getElementById('worksGrid');
grid.innerHTML = WORKS.map(function(w,i){
  return '<div class="work" data-i="'+i+'"><div class="thumb">'+imgTag(w)+badge(w)+'</div>'+
         '<div class="body"><h4>'+esc(w.title)+'</h4><div class="p">'+money(w.price)+'</div></div></div>';
}).join('');
grid.addEventListener('click', function(e){
  var el = e.target.closest('.work'); if(el) showWork(+el.getAttribute('data-i'));
});

function openModal(){ modal.hidden = false; document.body.classList.add('lock'); showList(); }
function closeModal(){ modal.hidden = true; document.body.classList.remove('lock'); }
function showList(){ mView.hidden = true; mList.hidden = false; }
function showWork(i){
  current = (i + WORKS.length) % WORKS.length;
  var w = WORKS[current];
  document.getElementById('vImg').innerHTML = imgTag(w);
  document.getElementById('vTitle').textContent = w.title;
  document.getElementById('vPrice').textContent = (w.sample ? 'Орчим үнэ: ' : 'Хийсэн үнэ: ') + money(w.price);
  document.getElementById('vInfo').textContent = w.info;
  mList.hidden = true; mView.hidden = false;
  modal.querySelector('.modal-box').scrollTop = 0;
}
document.getElementById('openWorks').addEventListener('click', openModal);
document.getElementById('mClose').addEventListener('click', closeModal);
document.getElementById('mBack').addEventListener('click', showList);
document.getElementById('vPrev').addEventListener('click', function(){ showWork(current-1); });
document.getElementById('vNext').addEventListener('click', function(){ showWork(current+1); });
document.getElementById('vOrder').addEventListener('click', closeModal);
modal.addEventListener('click', function(e){ if(e.target===modal) closeModal(); });
document.addEventListener('keydown', function(e){
  if(modal.hidden) return;
  if(e.key==='Escape') closeModal();
  if(!mView.hidden){
    if(e.key==='ArrowLeft') showWork(current-1);
    if(e.key==='ArrowRight') showWork(current+1);
  }
});


/* ---- Материал/тоноглол дээр дарахад гарах цонх ---- */
var detModal = document.getElementById('detModal'), detBody = document.getElementById('detBody');
var detPick = null;
function setFormLine(label, name){
  var ta = document.querySelector('#f textarea'); if(!ta) return;
  var line = label + ': ' + name;
  var re = new RegExp('^' + label + ':.*');
  ta.value = re.test(ta.value) ? ta.value.replace(re, line) : line + '\n' + ta.value;
}
function openDet(field, item, unit, label){
  detPick = {label:label, name:item.name};
  var list = [];
  WORKS.forEach(function(w,i){ if((w[field]||[]).indexOf(item.name) > -1) list.push(i); });
  var visual = '<div class="det-img" style="background:'+(item.color || 'var(--blue-l)')+'">'+
      (item.icon ? '<span class="det-icon">'+item.icon+'</span>' : '')+
      (item.img ? '<img src="'+esc(item.img)+'" alt="'+esc(item.name)+'" onerror="this.remove()">' : '')+'</div>';
  var works = list.length
    ? '<h3 class="det-h">'+(list.every(function(i){ return WORKS[i].sample; }) ? 'Энэ материалаар хийж болох загварууд' : 'Энэ материалаар хийсэн ажлууд')+'</h3><div class="works">'+ list.map(function(i){
        var w = WORKS[i];
        return '<div class="work" data-i="'+i+'"><div class="thumb">'+imgTag(w)+badge(w)+'</div>'+
               '<div class="body"><h4>'+esc(w.title)+'</h4><div class="p">'+money(w.price)+'</div></div></div>';
      }).join('') +'</div>'
    : '';
  detBody.innerHTML =
    '<div class="det-head">'+visual+'<div><h2>'+esc(item.name)+'</h2>'+
    '<div class="big-price">'+money(item.price)+' / '+esc(unit)+'</div>'+
    '<p class="det-note">'+esc(item.note)+'</p>'+
    '<a class="btn" href="#holboo" id="detOrder">Үнийн санал авах</a></div></div>'+ '<div id="detEx"></div>' + works;
  /* жишээ зургууд: item.examples (хаяг/зам) эсвэл <хавтас>/examples/<нэр>-1..6.jpg */
  var exList = item.examples;
  if(!exList){
    exList = [];
    if(item.img){
      var p = item.img.replace(/\.[a-z]+$/i, ''), k = p.lastIndexOf('/');
      for(var n=1; n<=6; n++) exList.push(p.slice(0,k) + '/examples/' + p.slice(k+1) + '-' + n + '.jpg');
    }
  }
  var exBox = detBody.querySelector('#detEx'), exGrid = null;
  exList.forEach(function(src){
    var im = new Image();
    im.alt = item.name + ' — жишээ';
    im.onload = function(){
      if(!exGrid){
        exBox.innerHTML = '<h3 class="det-h">Жишээ зураг</h3><p class="used-empty">Зураг дээр дарж томруулна уу.</p><div class="ex-grid"></div>';
        exGrid = exBox.querySelector('.ex-grid');
      }
      im.onclick = function(){ im.classList.toggle('zoom'); };
      exGrid.appendChild(im);
    };
    im.src = src;
  });
  detModal.hidden = false;
  detModal.querySelector('.modal-box').scrollTop = 0;
}
function closeDet(){ detModal.hidden = true; }
document.getElementById('detClose').addEventListener('click', closeDet);
detModal.addEventListener('click', function(e){
  if(e.target===detModal){ closeDet(); return; }
  var w = e.target.closest('.work');
  if(w){ closeDet(); closeLib(); openModal(); showWork(+w.getAttribute('data-i')); return; }
  if(e.target.id==='detOrder'){
    if(detPick) setFormLine(detPick.label, detPick.name);
    closeDet(); closeLib();
  }
});
document.addEventListener('keydown', function(e){ if(!detModal.hidden && e.key==='Escape') closeDet(); });

/* ---- Материал ---- */
var MATERIALS = [
 {t:'ldsp', name:'Цагаан',         img:'material/ldsp-tsagaan.jpg',  color:'#f2f0ea', price:45000,  note:'Орос ЛДСП 16мм'},
 {t:'ldsp', name:'Байгалийн царс', img:'material/ldsp-tsars.jpg',    color:'#c9a374', price:48000,  note:'Орос ЛДСП 16мм'},
 {t:'ldsp', name:'Хар хүрэн',      img:'material/ldsp-har.jpg',      color:'#3b2a20', price:48000,  note:'Орос ЛДСП 16мм'},
 {t:'ldsp', name:'Цайвар саарал',  img:'material/ldsp-saaral.jpg',   color:'#b9b9b6', price:46000,  note:'Орос ЛДСП 16мм'},
 {t:'mdf',  name:'Гялгар цагаан',  img:'material/mdf-tsagaan.jpg',   color:'#ffffff', price:85000,  note:'Солонгос МДФ'},
 {t:'mdf',  name:'Матт хөх',       img:'material/mdf-hukh.jpg',      color:'#27496d', price:90000,  note:'Солонгос МДФ'},
 {t:'mdf',  name:'Матт ногоон',    img:'material/mdf-nogoon.jpg',    color:'#5f7a63', price:90000,  note:'Солонгос МДФ'},
 {t:'wood', name:'Царс',           img:'material/mod-tsars.jpg',     color:'#a97c50', price:150000, note:'Цэвэр мод'},
 {t:'wood', name:'Хус',            img:'material/mod-hus.jpg',       color:'#d8b88a', price:130000, note:'Цэвэр мод'},
 {t:'stone',name:'Бетон саарал',   img:'material/chuluun-beton.jpg', color:'#8d8f90', price:120000, note:'Уян чулуун хавтан'},
 {t:'stone',name:'Мөнгөлөг марбл', img:'material/chuluun-marbl.jpg', color:'#e4e2de', price:130000, note:'Уян чулуун хавтан'}
];
var matGrid = document.getElementById('matGrid');
function renderMat(type){
  matGrid.innerHTML = MATERIALS.filter(function(m){ return type==='all' || m.t===type; }).map(function(m){
    return '<div class="mat" data-n="'+esc(m.name)+'">'+
      '<div class="sw" style="background:'+m.color+'">'+
        (m.img ? '<img src="'+esc(m.img)+'" alt="'+esc(m.name)+'" loading="lazy" onerror="this.remove()">' : '')+
      '</div>'+
      '<div class="body"><h4>'+esc(m.name)+'</h4><small>'+esc(m.note)+'</small>'+
      '<div class="p">'+money(m.price)+' / м²</div></div></div>';
  }).join('');
}
renderMat('all');
document.querySelectorAll('#matFilter .filter-btn').forEach(function(b){
  b.addEventListener('click', function(){
    document.querySelectorAll('#matFilter .filter-btn').forEach(function(x){ x.classList.remove('active'); });
    b.classList.add('active'); renderMat(b.getAttribute('data-mat'));
  });
});
matGrid.addEventListener('click', function(e){
  var el = e.target.closest('.mat'); if(!el) return;
  var n = el.getAttribute('data-n');
  var item = MATERIALS.filter(function(m){ return m.name===n; })[0];
  if(item) openDet('mats', item, 'м²', 'Материал');
});

/* ---- Тоноглол ---- */
var HARDWARE = [
 {t:'hinge', name:'Зөөлөн хаагддаг нугас', img:'hardware/nugas-1.jpg', icon:'🚪', price:6500,   unit:'ширхэг',    note:'110°'},
 {t:'hinge', name:'Энгийн нугас',          img:'hardware/nugas-2.jpg', icon:'🚪', price:2500,   unit:'ширхэг',    note:'Төмөр, 95°'},
 {t:'rail',  name:'Шургуулганы зам',       img:'hardware/zam-1.jpg',   icon:'🗄️', price:18000,  unit:'хос',       note:'Бүрэн гарддаг, 450мм'},
 {t:'rail',  name:'Зөөлөн хаагддаг зам',   img:'hardware/zam-2.jpg',   icon:'🗄️', price:32000,  unit:'хос',       note:'500мм'},
 {t:'handle',name:'Хар бариул',            img:'hardware/bariul-1.jpg',icon:'🔩', price:8000,   unit:'ширхэг',    note:'Хөнгөн цагаан, 128мм'},
 {t:'handle',name:'Алтлаг бариул',         img:'hardware/bariul-2.jpg',icon:'🔩', price:12000,  unit:'ширхэг',    note:'Гоёлын, 160мм'},
 {t:'slide', name:'Гүйдэг хаалганы систем',img:'hardware/slide-1.jpg', icon:'↔️', price:220000, unit:'иж бүрдэл', note:'Хувцасны шүүгээнд, 2м'},
 {t:'light', name:'LED тууз гэрэл',        img:'hardware/light-1.jpg', icon:'💡', price:15000,  unit:'метр',      note:'Дулаан цагаан, 12V'}
];
var hwGrid = document.getElementById('hwGrid');
function renderHw(type){
  hwGrid.innerHTML = HARDWARE.filter(function(h){ return type==='all' || h.t===type; }).map(function(h){
    return '<div class="mat" data-n="'+esc(h.name)+'">'+
      '<div class="sw" style="background:var(--blue-l);display:grid;place-items:center;font-size:2.2rem">'+h.icon+
        (h.img ? '<img src="'+esc(h.img)+'" alt="'+esc(h.name)+'" loading="lazy" onerror="this.remove()">' : '')+
      '</div><div class="body"><h4>'+esc(h.name)+'</h4><small>'+esc(h.note)+'</small>'+
      '<div class="p">'+money(h.price)+' / '+esc(h.unit)+'</div></div></div>';
  }).join('');
}
renderHw('all');
hwGrid.addEventListener('click', function(e){
  var el = e.target.closest('.mat'); if(!el) return;
  var n = el.getAttribute('data-n');
  var item = HARDWARE.filter(function(h){ return h.name===n; })[0];
  if(item) openDet('hws', item, item.unit, 'Тоноглол');
});
document.querySelectorAll('#hwFilter .filter-btn').forEach(function(b){
  b.addEventListener('click', function(){
    document.querySelectorAll('#hwFilter .filter-btn').forEach(function(x){ x.classList.remove('active'); });
    b.classList.add('active'); renderHw(b.getAttribute('data-hw'));
  });
});

/* ---- Бичлэг (YouTube) ---- */
var VIDEOS = [
 {id:'YOUTUBE_ID_1', title:'Гал тогоо угсралт',  desc:'Хэмжилтээс угсралт хүртэл'},
 {id:'YOUTUBE_ID_2', title:'Хувцасны шүүгээ',    desc:'Хананд суулгасан шүүгээ'},
 {id:'YOUTUBE_ID_3', title:'Үйлдвэрийн үйл явц', desc:'Хайчилгаа, хаалт, нугас'}
];
document.getElementById('videoGrid').innerHTML = VIDEOS.map(function(v,i){
  return '<div class="video"><div class="vbox" data-i="'+i+'">'+
    '<img src="https://img.youtube.com/vi/'+v.id+'/hqdefault.jpg" alt="'+esc(v.title)+'" loading="lazy" onerror="this.remove()">'+
    '<span class="play">▶</span></div><div class="body"><h3>'+esc(v.title)+'</h3><p>'+esc(v.desc)+'</p></div></div>';
}).join('');
document.getElementById('videoGrid').addEventListener('click', function(e){
  var box = e.target.closest('.vbox'); if(!box || box.querySelector('iframe')) return;
  var v = VIDEOS[+box.getAttribute('data-i')];
  box.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/'+v.id+'?autoplay=1" allow="autoplay; encrypted-media; fullscreen" allowfullscreen></iframe>';
});

/* ---- Нийтлэл ---- */
var POSTS = [
 {date:'2026-11-20', title:'ЛДСП ба МДФ-ийн ялгаа',
  short:'Аль материалыг ямар өрөөнд хэрэглэх вэ?',
  more:'ЛДСП: үнэ боломжийн, хувцасны шүүгээ, ажлын ширээнд тохиромжтой.\nМДФ: гадаргуу гөлгөр, будаж болно, гал тогоо болон хаалганд тохиромжтой.\nНойтон орчинд ирмэгийг сайн хаалгасан эсэхийг заавал асуугаарай.'},
 {date:'2026-11-12', title:'Хэмжилтийн өмнө юу бэлдэх вэ',
  short:'Мастер ирэхээс өмнө хийх 3 зүйл.',
  more:'1. Тавилга тавих байраа чөлөөл.\n2. Цахилгаан, сантехникийн цэгийг тэмдэглэ.\n3. Хүссэн загвар, өнгийн зургаа бидэнд үзүүл.'},
 {date:'2026-11-01', title:'Тавилгаа хэрхэн арчлах вэ',
  short:'Тавилгыг олон жил шинэ байлгах зөвлөгөө.',
  more:'Чийгтэй даавуугаар арчаад хуурай даавуугаар арчина.\nХүчтэй химийн бодис хэрэглэхгүй.\nНугас, төмөр хэсгийг жилд нэг удаа тослоно.'}
];
document.getElementById('postGrid').innerHTML = POSTS.map(function(p){
  return '<article class="post"><time>'+esc(p.date)+'</time><h3>'+esc(p.title)+'</h3><p>'+esc(p.short)+'</p>'+
    '<p class="more">'+esc(p.more)+'</p><button type="button">Дэлгэрэнгүй ›</button></article>';
}).join('');
document.getElementById('postGrid').addEventListener('click', function(e){
  var b = e.target.closest('button'); if(!b) return;
  var art = b.closest('.post'); art.classList.toggle('open');
  b.textContent = art.classList.contains('open') ? '‹ Хураах' : 'Дэлгэрэнгүй ›';
});

/* ---- Материал/Бичлэг/Нийтлэл цонх ---- */
var libModal = document.getElementById('libModal');
function showTab(t){
  ['mat','hw','vid','post'].forEach(function(k){ document.getElementById('tab-'+k).hidden = (k!==t); });
  document.querySelectorAll('#libTabs .filter-btn').forEach(function(b){
    b.classList.toggle('active', b.getAttribute('data-tab')===t);
  });
  libModal.querySelector('.modal-box').scrollTop = 0;
}
function openLib(t){ libModal.hidden = false; document.body.classList.add('lock'); showTab(t); }
function closeLib(){
  libModal.hidden = true; document.body.classList.remove('lock');
  document.querySelectorAll('#videoGrid iframe').forEach(function(f){ f.remove(); });
}
document.querySelectorAll('[data-open]').forEach(function(b){
  b.addEventListener('click', function(){ openLib(b.getAttribute('data-open')); });
});
document.querySelectorAll('#libTabs .filter-btn').forEach(function(b){
  b.addEventListener('click', function(){ showTab(b.getAttribute('data-tab')); });
});
document.getElementById('libClose').addEventListener('click', closeLib);
libModal.addEventListener('click', function(e){ if(e.target===libModal) closeLib(); });
document.addEventListener('keydown', function(e){ if(!libModal.hidden && detModal.hidden && e.key==='Escape') closeLib(); });

/* ---- Форм (Formspree) ---- */
document.getElementById('f').addEventListener('submit', function(e){
  e.preventDefault();
  var form = e.target, out = document.getElementById('out');
  var btn = form.querySelector('button[type="submit"]');
  btn.disabled = true; btn.textContent = 'Илгээж байна...';
  fetch(form.action, {method:'POST', body:new FormData(form), headers:{'Accept':'application/json'}})
  .then(function(r){
    out.style.display = 'block';
    if(r.ok){
      out.style.borderColor = 'var(--wood)'; out.style.color = 'var(--ink)';
      out.textContent = 'Баярлалаа! Таны хүсэлтийг хүлээн авлаа. Бид тантай удахгүй холбогдоно.';
      form.reset();
    }else{
      out.style.borderColor = 'red'; out.style.color = 'red';
      out.textContent = 'Алдаа гарлаа. Та дахин оролдоно уу.';
    }
  })
  .catch(function(){
    out.style.display = 'block'; out.style.borderColor = 'red'; out.style.color = 'red';
    out.textContent = 'Холболтын алдаа гарлаа. Дахин оролдоно уу.';
  })
  .finally(function(){ btn.disabled = false; btn.textContent = 'Хүсэлт илгээх'; });
});