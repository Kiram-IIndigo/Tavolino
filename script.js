// =============================================================
// Tavolino — interactions
// =============================================================

const MENU = [
  {
    id: 'corbe',
    title: 'Čorbe i Supe',
    items: [
      { name: 'Begova Čorba', price: 7, desc: 'Piletina, mrkva, celer, bamija, brašno, puter' },
      { name: 'Mađarska Čorba', price: 8, desc: 'Junetina, mrkva, crvena paprika, krompir, brašno, puter, sriracha' },
      { name: 'Paradajz Supa', price: 7, desc: 'Paradajz, bosiljak, maslinovo ulje, krutoni' },
      { name: 'Krem Supa od Špinata', price: 7, desc: 'Špinat, vrhnje za kuhanje, krutoni' },
    ],
  },
  {
    id: 'predjela',
    title: 'Predjela',
    items: [
      { name: 'Pohovani Sir', price: 12, desc: 'Pomfrit, tartar sos' },
      { name: 'Brusketi s Mozzarellom i Cherry Paradajzom', price: 13, desc: 'Baget, pesto, mozzarella, cherry paradajz' },
      { name: 'Uštipci s Kajmakom', price: 9.5, desc: '6 uštipaka, kajmak' },
      { name: 'Uštipci s Kajmakom i Suhim Mesom', price: 12, desc: '6 uštipaka, kajmak, suho meso' },
    ],
  },
  {
    id: 'street',
    title: 'Street Food',
    items: [
      { name: 'Cheeseburger', price: 12, desc: 'Juneće meso, cheddar sir, sos, salata, pomfrit, ketchup' },
      { name: 'Burger', price: 11, desc: 'Juneće meso, sos, salata, pomfrit, ketchup' },
      { name: 'Kobasice', price: 12, desc: 'Kobasice, pekarski krompir, senf' },
      { name: 'Tortilla s Piletinom', price: 13, desc: 'Tortilla, piletina, sos, salata, kukuruz, pomfrit' },
    ],
  },
  {
    id: 'paste',
    title: 'Paste',
    items: [
      { name: 'Spaghetti Bolognese', price: 16, desc: 'Bolognese, Grana Padano' },
      { name: 'Penne Arrabiata', price: 12.5, desc: 'Paradajz, paradajz sos, chili papričice, Grana Padano' },
      { name: 'Penne 4 Vrste Sira', price: 15, desc: '4 sira, vrhnje, Grana Padano' },
      { name: 'Lasagne sa Dimljenim Lososom i Špinatom', price: 23, desc: 'Dimljeni losos, špinat, vrhnje, sir' },
      { name: 'Spaghetti Aglio e Olio', price: 12.5, desc: 'Chilli papričice, masline, maslinovo ulje, bijeli luk, Grana Padano' },
      { name: 'Tagliatelle s Piletinom i Gljivama', price: 16, desc: 'Piletina, gljive, vrhnje, Grana Padano' },
      { name: 'Lasagne Bolognese', price: 17.5, desc: 'Bolognese, bechamel, sir' },
    ],
  },
  {
    id: 'pizze',
    title: 'Pizze',
    items: [
      { name: 'Pizza Margherita', price: 11, desc: 'Paradajz sos, sir' },
      { name: 'Pizza Funghi', price: 12.5, desc: 'Paradajz sos, sir, gljive' },
      { name: 'Pizza Capricciosa', price: 13, desc: 'Paradajz sos, sir, šunka, gljive' },
      { name: 'Pizza Quattro Formaggi', price: 14, desc: 'Paradajz sos, 4 sira' },
      { name: 'Pizza Tuna', price: 14, desc: 'Paradajz sos, sir, tunjevina, luk, kukuruz, masline' },
      { name: 'Pileća Maslenica', price: 15, desc: 'Piletina, sir, gljive, vrhnje' },
      { name: 'Pizza Pepperoni', price: 16, desc: 'Paradajz sos, sir, kulen, feferoni' },
      { name: 'Pizza Bosanska', price: 17, desc: 'Paradajz sos, sir, suho meso, gljive, kajmak' },
      { name: 'Pizza Mexicana', price: 17, desc: 'Paradajz sos, sir, kulen, paprika, kukuruz, feferoni' },
      { name: 'Pizza Buffalo Mozzarella', price: 17, desc: 'Paradajz sos, mozzarella, cherry paradajz, bosiljak, pesto' },
      { name: 'Teleća Maslenica', price: 21, desc: 'Teletina, sir, gljive, vrhnje' },
    ],
  },
  {
    id: 'glavna',
    title: 'Glavna Jela',
    items: [
      { name: 'Pileći File', price: 15, desc: 'Pomfrit, riža ili grilovano povrće, sos' },
      { name: 'Pileći Štapići', price: 17, desc: 'Pekarski krompir ili pomfrit, tartar sos' },
      { name: 'Pileći Karabatak u BBQ Sosu', price: 17, desc: 'Pekarski krompir ili wok povrće' },
      { name: 'Pileći File s 4 Vrste Sira', price: 17, desc: 'Pekarski krompir ili pomfrit' },
      { name: 'Pileći File s Gljivama', price: 17, desc: 'Pekarski krompir ili pomfrit' },
      { name: 'Pileći File u Curry Sosu', price: 17, desc: 'Riža, curry, vrhnje' },
      { name: 'Pileći File Punjen Špinatom i Sirom', price: 17, desc: 'Pekarski krompir ili riža, sos' },
      { name: 'Pureći File', price: 21, desc: 'Pomfrit, grilovano povrće ili riža, sos' },
      { name: 'Pureći File u Kikiriki Sosu', price: 23, desc: 'Pekarski krompir ili pomfrit' },
      { name: 'Teleća Natur Šnicla', price: 27, desc: 'Pekarski krompir ili grilovano povrće' },
      { name: 'Bečka Šnicla', price: 30, desc: 'Pekarski krompir, tartar sos' },
      { name: 'Tuna Steak', price: 30, desc: 'Blitva, krompir' },
    ],
  },
  {
    id: 'gotova',
    title: 'Gotova Jela',
    items: [
      { name: 'Gulaš', price: 15, desc: 'Junetina, mrkva, luk, riža' },
      { name: 'Teleća Mućkalica', price: 21, desc: 'Teletina, paprika, luk, riža, pavlaka, feferon' },
    ],
  },
  {
    id: 'risotto',
    title: 'Risotto',
    items: [
      { name: 'Risotto s Piletinom i Gljivama', price: 16, desc: 'Piletina, gljive, vrhnje, Grana Padano' },
      { name: 'Risotto s Morskim Plodovima i Vrganjima', price: 20, desc: 'Morski plodovi, vrganji, luk, paradajz sos, Grana Padano' },
    ],
  },
  {
    id: 'wok',
    title: 'Wok',
    items: [
      { name: 'Wok s Piletinom', price: 16, desc: 'Piletina, povrće, nudle ili riža, soja sos, sweet chili' },
      { name: 'Wok s Puretinom', price: 19, desc: 'Puretina, povrće, nudle ili riža, soja sos, sweet chili' },
      { name: 'Wok s Teletinom', price: 21.5, desc: 'Teletina, povrće, nudle ili riža, soja sos, sweet chili' },
    ],
  },
  {
    id: 'salate',
    title: 'Salate',
    items: [
      { name: 'Sezonska Salata', price: 8, desc: 'Zelena salata, paradajz, krastavac, kupus' },
      { name: 'Šopska Salata', price: 9, desc: 'Paradajz, paprika, luk, krastavac, travnički sir, feferoni' },
      { name: 'Grčka Salata', price: 10, desc: 'Zelena salata, krastavci, luk, paradajz, paprika, masline, feta sir' },
      { name: 'Salata sa Tunom', price: 15, desc: 'Mix salata, tuna, kukuruz, luk, dressing' },
      { name: 'Salata s Piletinom', price: 15, desc: 'Mix salata, piletina, feta sir, dressing' },
    ],
  },
  {
    id: 'dorucak',
    title: 'Doručak',
    items: [
      { name: 'Jaja na Oko', price: 7, desc: 'Jaja, mix salata, feta sir' },
      { name: 'Omlet Solo', price: 7, desc: 'Jaja, mix salata, feta sir' },
      { name: 'Domaća Pura', price: 7, desc: 'Vrhnje, pavlaka, dimljeni sir, travnički sir' },
      { name: 'Omlet sa Sirom', price: 8, desc: 'Jaja, sir, mix salata, feta sir' },
      { name: 'Omlet sa Šunkom', price: 8, desc: 'Jaja, šunka, mix salata, feta sir' },
      { name: 'Omlet sa Suhim Mesom', price: 9.5, desc: 'Jaja, suho meso, mix salata, feta sir' },
      { name: 'Mediteranski Omlet', price: 10.5, desc: 'Jaja, mozzarella, paradajz, rukola, masline' },
      { name: 'Proteinski Omlet', price: 10.5, desc: 'Jaja, paprika, gljive, tikvica' },
      { name: 'Bavarski Doručak', price: 12, desc: 'Jaja na oko, kobasice, mix salata, feta sir, senf' },
    ],
  },
  {
    id: 'sendvici',
    title: 'Sendviči',
    items: [
      { name: 'Sendvič s Piletinom', price: 9.5, desc: 'Pileći file, sos, zelena salata, paradajz, kiseli krastavac' },
      { name: 'Sendvič s Tunom', price: 9.5, desc: 'Tunjevina, sos, luk, kukuruz, zelena salata, paradajz, kiseli krastavac' },
    ],
  },
  {
    id: 'veg',
    title: 'Vegetarijanski',
    items: [
      { name: 'Penne Verdura', price: 12, desc: 'Povrće, paradajz sos, Grana Padano' },
      { name: 'Tortilla s Povrćem', price: 12, desc: 'Paprika, tikvica, kukuruz, cherry paradajz, curry, chilli, jogurt sos' },
      { name: 'Lasagne Verdura', price: 14, desc: 'Povrće, paradajz sos, sir' },
      { name: 'Pizza Vegetariana', price: 14, desc: 'Paradajz sos, sir, paprika, kukuruz, tikvica, gljive, masline' },
    ],
  },
  {
    id: 'deserti',
    title: 'Deserti',
    items: [
      { name: 'Palačinci s Džemom', price: 8, desc: 'Šlag, Plazma' },
      { name: 'Palačinci s Nutellom', price: 10, desc: 'Šlag, Plazma' },
      { name: 'Kolač s Datulom', price: 12, desc: 'U vrelom sosu od vanilije sa šumskim voćem' },
    ],
  },
  {
    id: 'prilozi',
    title: 'Prilozi',
    items: [
      { name: 'Ketchup', price: 2, desc: '' },
      { name: 'Majoneza', price: 2, desc: '' },
      { name: 'Pecivo', price: 2, desc: '' },
      { name: 'Pomfrit', price: 6, desc: '' },
      { name: 'Pekarski Krompir', price: 6, desc: '' },
    ],
  },
];

const REVIEWS = [
  {
    name: 'Fedja Knajdl',
    initial: 'F',
    date: '2 months ago',
    text: 'Wonderful experience at Tavolino. From the moment we arrived everything felt warm and welcoming. The food was absolutely delicious — prepared with great attention to detail and full of flavor.',
  },
  {
    name: 'Ema Trezner',
    initial: 'E',
    date: '8 months ago',
    text: 'Quite literally the hidden gem of Sarajevo restaurants. The waiter was so nice. Nice music playing, the food is absolutely amazing, prices are fair. You get your money\'s worth here.',
  },
  {
    name: 'Aldin Alibasic',
    initial: 'A',
    date: 'a year ago',
    text: 'Probably one of top 3 restaurants in Bosnia. Just amazing food, lovely service and presentation. Thanks to the chef who always takes personal good care of us.',
  },
  {
    name: 'Tess A',
    initial: 'T',
    date: 'a year ago',
    text: 'The atmosphere is great and the interior is beautiful. The food is amazing and the service is very kind. Recommend you visit Tavolino!',
  },
  {
    name: 'Snezana Prvulovic',
    initial: 'S',
    date: 'a month ago',
    text: 'The greatest food ever. 3 Michelin Stars at minimum.',
  },
  {
    name: 'Amir Islamovic',
    initial: 'A',
    date: 'a month ago',
    text: 'Great restaurant with consistently fresh and delicious food. The service is fast and friendly, and the atmosphere is very pleasant — always happy to come back.',
  },
];

// =============================================================
// Render menu
// =============================================================
const tabsEl = document.getElementById('menuTabs');
const gridEl = document.getElementById('menuGrid');

const ALL = { id: 'all', title: 'All' };

function renderTabs(activeId) {
  tabsEl.innerHTML = '';
  [ALL, ...MENU].forEach((cat) => {
    const btn = document.createElement('button');
    btn.className = 'menu__tab' + (cat.id === activeId ? ' is-active' : '');
    btn.textContent = cat.title;
    btn.dataset.cat = cat.id;
    btn.setAttribute('role', 'tab');
    btn.addEventListener('click', () => {
      renderTabs(cat.id);
      renderGrid(cat.id);
    });
    tabsEl.appendChild(btn);
  });
}

function formatPrice(p) {
  return 'KM ' + (Number.isInteger(p) ? p.toFixed(0) : p.toFixed(2));
}

function renderGrid(catId) {
  gridEl.innerHTML = '';
  const cats = catId === 'all' ? MENU : MENU.filter((c) => c.id === catId);
  let i = 0;
  cats.forEach((cat) => {
    cat.items.forEach((item) => {
      const card = document.createElement('article');
      card.className = 'menu-item';
      card.style.animationDelay = (i * 30) + 'ms';
      i++;
      card.innerHTML = `
        <div class="menu-item__head">
          <h3 class="menu-item__name">${item.name}</h3>
          <span class="menu-item__price">${formatPrice(item.price)}</span>
        </div>
        ${item.desc ? `<p class="menu-item__desc">${item.desc}</p>` : ''}
      `;
      gridEl.appendChild(card);
    });
  });
}

renderTabs('all');
renderGrid('all');

// =============================================================
// Render reviews
// =============================================================
const reviewsEl = document.getElementById('reviewsGrid');
REVIEWS.forEach((r) => {
  const div = document.createElement('article');
  div.className = 'review reveal';
  div.innerHTML = `
    <div class="review__stars" aria-label="5 stars">★★★★★</div>
    <p class="review__text">"${r.text}"</p>
    <div class="review__author">
      <div class="review__avatar" aria-hidden="true">${r.initial}</div>
      <div>
        <span class="review__name">${r.name}</span>
        <span class="review__date">${r.date}</span>
      </div>
    </div>
  `;
  reviewsEl.appendChild(div);
});

// =============================================================
// Nav: scroll state + mobile toggle + close on link
// =============================================================
const nav = document.getElementById('nav');
const burger = nav.querySelector('.nav__burger');

function onScroll() {
  if (window.scrollY > 24) nav.classList.add('is-scrolled');
  else nav.classList.remove('is-scrolled');
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

burger.addEventListener('click', () => {
  const open = nav.classList.toggle('is-open');
  burger.setAttribute('aria-expanded', String(open));
});
nav.querySelectorAll('.nav__links a').forEach((a) => {
  a.addEventListener('click', () => {
    nav.classList.remove('is-open');
    burger.setAttribute('aria-expanded', 'false');
  });
});

// =============================================================
// Reveal on scroll
// =============================================================
const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add('is-visible');
        io.unobserve(e.target);
      }
    });
  },
  { threshold: 0.12 }
);
document.querySelectorAll('.reveal, .stat, .menu__head, .reviews__head, .visit__copy, .visit__map, .about__copy, .about__stats')
  .forEach((el) => {
    el.classList.add('reveal');
    io.observe(el);
  });

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();
