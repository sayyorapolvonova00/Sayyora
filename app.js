{
const C = window.AURA, $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const AREA = ['renovation', 'general', 'regular'], SERVICES = [...AREA, 'carpet', 'sofa', 'mattress', 'curtains'];

const uz = {
  skip:'Asosiy qismga o‘tish', n1:'Xizmatlar', n2:'Bug‘ tozalagich', n3:'Natija', n4:'Tozalash turlari', n5:'Aloqa',
  order:'Buyurtma berish', calc:'Narxni hisoblash', all:'Barcha xizmatlar', h1:'Ostonadanoq ko‘rinadigan tozalik',
  lead:'Toshkentda kvartira va uylarni tozalaymiz: ta’mirdan keyin, bosh tozalash va muntazam tozalash. Gilam, mebel, matras va pardalarni kimyoviy tozalaymiz.',
  before:'Oldin', after:'Keyin', peek:'Kimyoviy tozalash gilamga rangini qaytaradi',
  s_h:'Xizmatlarimiz', s_p:'Xonalarni tozalash va kimyoviy tozalash. Birga buyurtma qilish mumkin.',
  renovation:'Ta’mirdan keyingi tozalash', renovation_p:'Qurilish changi, bo‘yoq, yelim va zatirka izlari',
  general:'Bosh tozalash', general_p:'Butun kvartira, qo‘l yetishi qiyin joylar bilan birga',
  regular:'Muntazam tozalash', regular_p:'Uy doim ozoda turishi uchun',
  carpet:'Gilam tozalash', carpet_p:'Tuk orasidagi dog‘, chang va hidlar', sofa:'Mebel tozalash', sofa_p:'Divan, kreslo va stullar',
  mattress:'Matras tozalash', mattress_p:'Uyqu uchun toza yuza', curtains:'Parda tozalash', curtains_p:'Qalin pardalar va tyul',
  st_h:'Latta yetmagan joyda issiq bug‘ ishlaydi',
  st_p:'Biz bug‘ tozalagich bilan ishlaymiz. Bug‘ choklar, burchaklar va santexnikadagi yog‘ hamda qoldiqni yumshatadi, kir qattiq ishqalamasdan ketadi.',
  st1:'Kafel choklari va burchaklar', st2:'Oshxona, plita va havo tortgich', st3:'Santexnika va jo‘mraklar', st4:'Yumshoq mebel va matraslar',
  r_h:'Natija darhol ko‘rinadi', r_p:'Surgichni torting va oshxonani tozalashdan oldin va keyin solishtiring.',
  ch_h:'Topshirishdan oldin nimani tekshiramiz', ch1:'Oyna va ko‘zgularda iz yo‘q', ch2:'Jo‘mrak va rakovinalarda qoldiq yo‘q', ch3:'Plintus, rozetka va o‘chirgichlar', ch4:'Burchaklar va mebel osti',
  demo:'Saytdagi suratlar namuna sifatida berilgan.',
  p_h:'Sizga qaysi tozalash kerak', p_p:'Uyning holatiga qarab tanlang. Ishlar ro‘yxatini boshlashdan oldin kelishamiz.',
  pl1:'Uy umuman toza, tartibni yangilash kerak', pl2:'Anchadan beri chuqur tozalanmagan yoki mehmon kutyapsiz', pl3:'Ta’mir tugadi, ko‘chib kirish vaqti',
  a1:'Ochiq yuzalardagi chang', a2:'Changyutgich va polni nam artish', a3:'Oshxona tashqarisi va sanuzel',
  b1:'Muntazam tozalashdagi barcha ishlar', b2:'Oshxonadagi yog‘, sanuzeldagi qoldiq', b3:'Eshik, plintus va mebel orqasi', b4:'Bug‘ bilan ishlov berish',
  c1:'Barcha yuzalardan qurilish changi', c2:'Bo‘yoq, yelim va zatirka izlari', c3:'Deraza, rom va tokchalar', pick:'Tanlash',
  h_h:'Qanday ishlaymiz', h1t:'Bizga yozasiz', h1p:'Quyidagi shaklni to‘ldiring, ariza WhatsApp’da ochiladi', h2t:'Tafsilotlarni kelishamiz', h2p:'Maydon, ishlar ro‘yxati, narx va vaqtni aniqlaymiz',
  h3t:'Tozalaymiz', h3p:'O‘z bug‘ tozalagichimiz bilan kelamiz', h4t:'Ishni qabul qilasiz', h4p:'Xonalarni birga ko‘rib chiqamiz',
  rv_h:'Mijozlar fikri', f_h:'Uyingiz uchun narxni hisoblaymiz', f_s:'Nima qilish kerak', f_a:'Maydon', f_n:'Ismingiz', f_d:'Tuman yoki manzil', f_c:'Izoh',
  f_cp:'Masalan: divan va ikkita gilam, dog‘lar bor', send:'WhatsApp’ga yuborish', call:'Qo‘ng‘iroq qilish', foot:'Toshkentda tozalash va kimyoviy tozalash',
  title:'Aura Cleaning: Toshkentda tozalash xizmati', noprice:'Narx hisob-kitobdan keyin', price:p => p + ' so‘mdan',
  e1:'Kamida bitta xizmatni tanlang.', e2:'Ismingizni yozing.', e3:'WhatsApp raqami hali ulanmagan. Uni config.js faylida ko‘rsating.',
  hi:'Assalomu alaykum! Tozalash narxini hisoblab bering.', m2:'m²'
};
const ru = {title:document.title, noprice:'Цена после расчёта', price:p => 'от ' + p + ' сум',
  e1:'Выберите хотя бы одну услугу.', e2:'Напишите ваше имя.', e3:'Номер WhatsApp ещё не подключён. Укажите его в файле config.js.',
  hi:'Здравствуйте! Рассчитайте, пожалуйста, стоимость уборки.', m2:'м²', f_cp:$('#note').placeholder};
$$('[data-i]').forEach(e => ru[e.dataset.i] ??= e.textContent);

let lang = 'ru', T = ru;
const picked = () => $$('#chips :checked').map(i => i.value);
const phone = String(C.whatsapp || '').replace(/\D/g, '');
const tel = String(C.phone || '').replace(/\D/g, '');
const pretty = '+' + tel.replace(/^(998)(\d\d)(\d{3})(\d\d)(\d\d)$/, '$1 $2 $3 $4 $5');
if (tel) $$('[data-tel]').forEach(a => { a.href = 'tel:+' + tel; a.hidden = false; a.querySelector('span').textContent = pretty; });

$('#chips').innerHTML = SERVICES.map(s => `<label for="c-${s}"><input type="checkbox" id="c-${s}" value="${s}"><span data-i="${s}"></span></label>`).join('');

function sync() {
  $('#areaBox').hidden = !picked().some(s => AREA.includes(s)) && picked().length > 0;
  $('#areaOut').textContent = $('#area').value + ' ' + T.m2;
}
function setLang(l) {
  lang = l === 'uz' ? 'uz' : 'ru'; T = lang === 'uz' ? uz : ru;
  document.documentElement.lang = lang; document.title = T.title;
  $$('[data-i]').forEach(e => e.textContent = T[e.dataset.i]);
  $('.tel').setAttribute('aria-label', T.call + ' ' + pretty);
  $$('[data-ph]').forEach(e => e.placeholder = T[e.dataset.ph]);
  $$('[data-lang]').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === lang));
  $$('[data-price]').forEach(e => { const p = C.prices?.[e.dataset.price]; e.textContent = p ? T.price(p.toLocaleString('ru-RU')) : T.noprice; });
  $('#msg').textContent = ''; sync();
  try { localStorage.setItem('aura-lang', lang); } catch {}
}
$$('[data-lang]').forEach(b => b.onclick = () => setLang(b.dataset.lang));
$$('[data-pick]').forEach(a => a.addEventListener('click', () => { $('#c-' + a.dataset.pick).checked = true; sync(); }));
$('#form').addEventListener('input', () => { $('#msg').textContent = ''; sync(); });
$('#cmp').addEventListener('input', e => e.target.parentNode.style.setProperty('--x', e.target.value + '%'));

const nav = $('#nav'), burger = $('.burger');
const menu = open => { nav.classList.toggle('open', open); burger.setAttribute('aria-expanded', open); };
burger.onclick = () => menu(!nav.classList.contains('open'));
nav.onclick = e => e.target.closest('a') && menu(false);
addEventListener('keydown', e => e.key === 'Escape' && menu(false));

$('#form').addEventListener('submit', e => {
  e.preventDefault();
  const s = picked(), name = $('#name').value.trim(), fail = (t, el) => { $('#msg').textContent = t; el?.focus(); };
  if (!s.length) return fail(T.e1, $('#chips input'));
  if (!name) return fail(T.e2, $('#name'));
  if (!phone) return fail(T.e3);
  const line = (k, v) => v && `${T[k]}: ${v}`;
  const text = [T.hi, '', line('f_s', s.map(x => T[x]).join(', ')), !$('#areaBox').hidden && line('f_a', $('#areaOut').textContent),
    line('f_n', name), line('f_d', $('#place').value.trim()), line('f_c', $('#note').value.trim())].filter(x => x || x === '').join('\n');
  const url = `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
  if (!window.open(url, '_blank')) location.href = url;
});

const link = (href, t) => { const a = document.createElement('a'); a.href = href; a.textContent = t; a.target = '_blank'; a.rel = 'noopener'; $('#links').append(a); };
if (tel) { link('tel:+' + tel, pretty); $('#links a').removeAttribute('target'); }
if (phone) link('https://wa.me/' + phone, 'WhatsApp');
if (C.instagram) link('https://instagram.com/' + C.instagram, 'Instagram');
if (C.reviews?.length) {
  $('#reviews').hidden = false;
  for (const r of C.reviews) {
    const a = document.createElement('article');
    for (const [tag, v] of [['h3', r.name], ['p', r.place], ['div', r.text]]) { const n = document.createElement(tag); n.textContent = v || ''; a.append(n); }
    a.lastChild.style.marginTop = '16px'; $('#rv').append(a);
  }
}
$('#year').textContent = new Date().getFullYear();

let saved; try { saved = localStorage.getItem('aura-lang'); } catch {}
setLang(new URLSearchParams(location.search).get('lang') || saved || 'ru');
}
