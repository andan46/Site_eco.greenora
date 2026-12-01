const products = [
  { id: 1, name: "Живой компост", category: "soil", categoryLabel: "Для почвы", tag: "ВЫБОР САДОВОДА", description: "Для плодородной почвы и здоровых корней.", price: 8.90, image: "https://images.unsplash.com/photo-1589923188900-85dae523342b?auto=format&fit=crop&w=700&q=85", alt: "Компост и почва" },
  { id: 2, name: "Набор семян", category: "growing", categoryLabel: "Выращивание", tag: "НАЧНИ С МАЛОГО", description: "Зелень и овощи для собственного огорода.", price: 6.50, image: "https://images.unsplash.com/photo-1615671524827-c1fe3973b648?auto=format&fit=crop&w=700&q=85", alt: "Семена и молодые растения" },
  { id: 3, name: "Садовый набор", category: "tools", categoryLabel: "Инструменты", tag: "НА ДОЛГИЕ ГОДЫ", description: "Практичные инструменты для ежедневного ухода.", price: 24.90, image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=700&q=85", alt: "Сад и инструменты" },
  { id: 4, name: "Горшки для рассады", category: "soil", categoryLabel: "Для почвы", tag: "ЭКО-ПРИВЫЧКА", description: "Удобный старт для молодых растений.", price: 9.90, image: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=700&q=85", alt: "Горшки с растениями" },
  { id: 5, name: "Бутылка для воды", category: "reusable", categoryLabel: "Многоразовые вещи", tag: "МЕНЬШЕ ОДНОРАЗОВОГО", description: "Многоразовая бутылка для прогулок, работы и сада.", price: 14.90, image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=700&q=85", alt: "Многоразовая бутылка для воды" },
  { id: 6, name: "Сумка-шопер", category: "reusable", categoryLabel: "Многоразовые вещи", tag: "ВМЕСТО ПАКЕТА", description: "Лёгкая сумка для покупок и повседневных дел.", price: 12.50, image: "https://images.unsplash.com/photo-1597484662317-9bd7b30c9b18?auto=format&fit=crop&w=700&q=85", alt: "Многоразовая сумка" },
  { id: 7, name: "Свеча из растительного воска", category: "home", categoryLabel: "Для дома", tag: "УЮТНЫЙ РИТУАЛ", description: "Мягкий свет для спокойных вечеров дома.", price: 16.00, image: "https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=700&q=85", alt: "Свеча для дома" },
  { id: 8, name: "Мыло ручной работы", category: "home", categoryLabel: "Для дома", tag: "ПРОСТОЙ УХОД", description: "Твёрдое мыло в минималистичном формате.", price: 5.90, image: "https://images.unsplash.com/photo-1600857544200-b2f666a9a2ec?auto=format&fit=crop&w=700&q=85", alt: "Твёрдое мыло" },
  { id: 9, name: "Травяной чай", category: "food", categoryLabel: "Натуральные продукты", tag: "ПАУЗА ДЛЯ СЕБЯ", description: "Травяной сбор для уютного чаепития.", price: 7.50, image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=700&q=85", alt: "Чашка травяного чая" },
  { id: 10, name: "Мёд местной пасеки", category: "food", categoryLabel: "Натуральные продукты", tag: "ВКУС ПРИРОДЫ", description: "Небольшая баночка мёда для завтраков и выпечки.", price: 9.50, image: "https://images.unsplash.com/photo-1587049352851-8d4e89133924?auto=format&fit=crop&w=700&q=85", alt: "Баночка мёда" }
];

const guides = [
  { id: "soil", icon: "🌿", title: "Как улучшить почву", description: "Компост, мульча и способы поддерживать плодородие участка.", intro: "Здоровая почва — основа здорового сада.", steps: ["Оцени структуру почвы и проверь, как быстро уходит вода. При необходимости сделай анализ pH.", "Добавляй зрелый компост небольшими порциями и распределяй его по поверхности.", "Покрой открытую почву органической мульчей, оставляя место вокруг стеблей.", "Не перекапывай землю без необходимости: береги её структуру и живые организмы."], tip: "Не добавляй известь или удобрения без понимания состава почвы и потребностей культуры." },
  { id: "seed", icon: "🌱", title: "Рассада с нуля", description: "Ёмкости, посев, освещение и бережный уход за всходами.", intro: "Начни с подходящих семян и чистых ёмкостей.", steps: ["Проверь срок посева на упаковке и выбери сорт под климат и сезон.", "Используй чистые ёмкости с дренажными отверстиями и рыхлый субстрат для рассады.", "Посей на глубину, указанную производителем семян, и поддерживай равномерную влажность.", "После появления всходов обеспечь достаточное освещение и избегай переувлажнения.", "Перед пересадкой постепенно приучай растения к уличным условиям."], tip: "Календарь посева зависит от культуры, региона и условий выращивания." },
  { id: "compost", icon: "♻️", title: "Свой компост", description: "Превращай растительные остатки в полезную добавку для сада.", intro: "Компостирование возвращает органические вещества в почву.", steps: ["Выбери место с доступом воздуха и защитой от чрезмерного пересыхания.", "Чередуй зелёные материалы, например овощные очистки, с сухими листьями и измельчённым картоном.", "Поддерживай влажность как у отжатой губки и периодически перемешивай массу.", "Дай компосту созреть до тёмной рассыпчатой структуры с земляным запахом."], tip: "Не добавляй мясо, молочные продукты, фекалии домашних животных или больные растения в обычную домашнюю компостную кучу." },
  { id: "water", icon: "💧", title: "Умный полив", description: "Проверяй влажность и не расходуй воду впустую.", intro: "Поливай тогда, когда это действительно нужно растению.", steps: ["Проверь влажность почвы пальцем на небольшой глубине, а не только по сухой поверхности.", "Поливай медленно у основания растения, чтобы вода проникала к корням.", "По возможности поливай утром и учитывай дождь, тип почвы и погоду.", "Используй мульчу и собирай дождевую воду, если это безопасно и разрешено местными правилами."], tip: "Частота полива зависит от культуры, глубины корней, температуры и типа грунта." },
  { id: "pests", icon: "🐞", title: "Защита без лишней химии", description: "Наблюдение, профилактика и бережные методы защиты.", intro: "Сначала наблюдай, затем выбирай самый мягкий подходящий метод.", steps: ["Осматривай листья с обеих сторон и замечай ранние признаки повреждений.", "Уточни, кто именно повредил растение: не каждое насекомое — вредитель.", "Используй физические барьеры, если они подходят конкретной культуре.", "Поддерживай разнообразие растений и полезных насекомых.", "Если средство защиты необходимо, выбирай зарегистрированный продукт для конкретной культуры и вредителя, строго следуя этикетке."], tip: "Даже натуральные средства могут навредить опылителям. Соблюдай этикетку и местные правила применения." },
  { id: "farm", icon: "🚜", title: "Экологичная ферма", description: "Севооборот, покровные культуры и бережное использование ресурсов.", intro: "Начни с небольших изменений, которые можно измерить.", steps: ["Планируй севооборот с учётом семейств культур и местных условий.", "Используй покровные культуры там, где это подходит, чтобы уменьшить эрозию.", "Проверяй почву перед внесением удобрений и записывай результаты.", "Оптимизируй полив и сохраняй полезные элементы ландшафта.", "Начни с одного участка и сравни урожайность, расходы и состояние почвы за сезон."], tip: "Конкретный план зависит от климата, типа хозяйства, почвы и местного законодательства." }
];

const cart = new Map();
const productGrid = document.querySelector("#productGrid");
const cartCount = document.querySelector("#cartCount");
const cartDialog = document.querySelector("#cartDialog");
const guideDialog = document.querySelector("#guideDialog");
let toastTimer;

const CURRENCY_META = {
  EUR: { locale: "de-DE" },
  USD: { locale: "en-US" },
  RUB: { locale: "ru-RU" }
};

const FALLBACK_RATES = { EUR: 1, USD: 1.08, RUB: 98.5 };
const USE_LIVE_RATES = true;

let currentCurrency = document.documentElement.dataset.currency || "EUR";
let rates = { ...FALLBACK_RATES };

function money(eurValue) {
  const meta = CURRENCY_META[currentCurrency] || CURRENCY_META.EUR;
  const converted = eurValue * (rates[currentCurrency] ?? 1);
  return new Intl.NumberFormat(meta.locale, {
    style: "currency",
    currency: currentCurrency,
    maximumFractionDigits: 2
  }).format(converted);
}

async function loadRates() {
  if (!USE_LIVE_RATES) return;
  try {
    const res = await fetch("https://open.er-api.com/v6/latest/EUR");
    const data = await res.json();
    if (data && data.rates) {
      rates = {
        EUR: 1,
        USD: data.rates.USD ?? FALLBACK_RATES.USD,
        RUB: data.rates.RUB ?? FALLBACK_RATES.RUB
      };
      refreshPrices();
    }
  } catch (e) {
    console.warn("Курсы не загрузились, использую запасные", e);
  }
}

function refreshPrices() {
  renderProducts();
  if (cartDialog.open) renderCart();
  updateCartCount();
}

function setCurrency(currency) {
  if (!CURRENCY_META[currency]) return;
  currentCurrency = currency;
  document.documentElement.dataset.currency = currency;
  try { localStorage.setItem("greenora-currency", currency); } catch (e) {}
  document.querySelectorAll(".currency-switch [data-currency]").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.currency === currency);
  });
  refreshPrices();
}

function renderGuides() {
  document.querySelector("#guideGrid").innerHTML = guides.map(guide => `
    <article class="guide-card">
      <div class="guide-icon" aria-hidden="true">${guide.icon}</div>
      <h3>${guide.title}</h3>
      <p>${guide.description}</p>
      <button class="text-link" data-guide="${guide.id}">Читать инструкцию ↗</button>
    </article>
  `).join("");
}

function notify(message) {
  const toast = document.querySelector("#toast");
  toast.textContent = message;
  toast.classList.add("visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("visible"), 2500);
}

function updateCartCount() {
  const count = [...cart.values()].reduce((sum, item) => sum + item.quantity, 0);
  cartCount.textContent = count;
}

function addToCart(id) {
  const product = products.find(item => item.id === id);
  if (!product) return;
  const existing = cart.get(id);
  cart.set(id, { product, quantity: existing ? existing.quantity + 1 : 1 });
  updateCartCount();
  notify(`«${product.name}» добавлен в корзину`);
}

function renderCart() {
  const itemsContainer = document.querySelector("#cartItems");
  const entries = [...cart.values()];
  if (!entries.length) {
    itemsContainer.innerHTML = '<p class="empty-cart">В корзине пока пусто. Выбери товары для своего сада и возвращайся сюда.</p>';
  } else {
    itemsContainer.innerHTML = entries.map(({ product, quantity }) => `
      <div class="cart-row">
        <div><div class="cart-row-name">${product.name}</div><div class="cart-row-meta">${money(product.price)} за шт. · ${money(product.price * quantity)}</div></div>
        <div class="quantity-controls">
          <button data-quantity="${product.id}" data-change="-1" aria-label="Уменьшить количество">−</button>
          <span>${quantity}</span>
          <button data-quantity="${product.id}" data-change="1" aria-label="Увеличить количество">+</button>
        </div>
      </div>
    `).join("");
  }
  const total = entries.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  document.querySelector("#cartTotal").textContent = money(total);
}

function changeQuantity(id, change) {
  const entry = cart.get(id);
  if (!entry) return;
  entry.quantity += change;
  if (entry.quantity <= 0) cart.delete(id);
  updateCartCount();
  renderCart();
}

function openGuide(id) {
  const guide = guides.find(item => item.id === id);
  if (!guide) return;
  document.querySelector("#guideModalTitle").textContent = guide.title;
  document.querySelector("#guideModalBody").innerHTML = `
    <p>${guide.intro}</p>
    <ol>${guide.steps.map(step => `<li>${step}</li>`).join("")}</ol>
    <p class="guide-tip"><strong>Полезно знать:</strong> ${guide.tip}</p>
  `;
  guideDialog.showModal();
}

/* ===== СОСТОЯНИЕ КАТАЛОГА ===== */
let currentFilter = "all";
let currentSort = "default";
let priceMin = null;
let priceMax = null;
let searchQuery = "";
let visibleLimit = 8;
const WISHLIST_KEY = "greenora-wishlist";

/* ===== ИЗБРАННОЕ ===== */
function getWishlist() {
  try { return JSON.parse(localStorage.getItem(WISHLIST_KEY)) || []; }
  catch (e) { return []; }
}
function saveWishlist(ids) {
  try { localStorage.setItem(WISHLIST_KEY, JSON.stringify(ids)); } catch (e) {}
}
function toggleWishlist(productId) {
  const list = getWishlist();
  const idx = list.indexOf(productId);
  const added = idx === -1;
  if (added) list.push(productId);
  else list.splice(idx, 1);
  saveWishlist(list);
  document.querySelectorAll(".wishlist-btn").forEach(btn => {
    const id = Number(btn.dataset.wishlist);
    btn.classList.toggle("active", list.includes(id));
    btn.textContent = list.includes(id) ? "♥" : "♡";
  });
  notify(added ? "Добавлено в избранное" : "Убрано из избранного");
}

/* ===== ФИЛЬТРАЦИЯ И СОРТИРОВКА ===== */
function getFilteredProducts() {
  let result = products.slice();
  if (currentFilter !== "all") result = result.filter(p => p.category === currentFilter);
  if (searchQuery.trim()) {
    const q = searchQuery.trim().toLowerCase();
    result = result.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.categoryLabel.toLowerCase().includes(q)
    );
  }
  if (priceMin !== null) result = result.filter(p => p.price >= priceMin);
  if (priceMax !== null) result = result.filter(p => p.price <= priceMax);
  switch (currentSort) {
    case "price-asc": result.sort((a, b) => a.price - b.price); break;
    case "price-desc": result.sort((a, b) => b.price - a.price); break;
    case "name-asc": result.sort((a, b) => a.name.localeCompare(b.name, "ru")); break;
  }
  return result;
}

/* ===== РЕНДЕР КАТАЛОГА ===== */
function renderProducts() {
  const filtered = getFilteredProducts();
  const visible = filtered.slice(0, visibleLimit);

  const countEl = document.querySelector("#visibleCount");
  if (countEl) countEl.textContent = `Показано ${visible.length} из ${filtered.length} товаров`;

  const loadMoreBtn = document.querySelector("#loadMoreBtn");
  if (loadMoreBtn) loadMoreBtn.style.display = filtered.length > visibleLimit ? "inline-flex" : "none";

  productGrid.innerHTML = visible.map(product => {
    const inWishlist = getWishlist().includes(product.id);
    return `
      <article class="product-card">
        <div class="product-photo">
          <img src="${product.image}" alt="${product.alt}" loading="lazy">
          <span class="product-tag">${product.tag}</span>
          <button class="wishlist-btn ${inWishlist ? "active" : ""}"
                  data-wishlist="${product.id}"
                  aria-label="${inWishlist ? "Убрать из избранного" : "Добавить в избранное"}">
            ${inWishlist ? "♥" : "♡"}
          </button>
          <button class="quick-view-btn" data-quickview="${product.id}">Быстрый просмотр</button>
        </div>
        <h3>${product.name}</h3>
        <p class="product-description">${product.description}</p>
        <div class="product-bottom">
          <span class="product-price">${money(product.price)}</span>
          <button class="add-button" data-add="${product.id}" aria-label="Добавить: ${product.name}">+</button>
        </div>
      </article>
    `;
  }).join("");
}

/* ===== БЫСТРЫЙ ПРОСМОТР ===== */
function openQuickView(productId) {
  const product = products.find(p => p.id === productId);
  if (!product) return;

  let qvModal = document.querySelector("#quickViewModal");
  if (!qvModal) {
    qvModal = document.createElement("dialog");
    qvModal.id = "quickViewModal";
    qvModal.className = "modal quick-view-modal";
    document.body.appendChild(qvModal);
  }

  qvModal.innerHTML = `
    <div class="modal-heading">
      <div><p class="eyebrow">QUICK VIEW</p><h2>${product.name}</h2></div>
      <button class="icon-button" data-close-qv aria-label="Закрыть">×</button>
    </div>
    <div class="modal-body">
      <img class="modal-img" src="${product.image}" alt="${product.alt}">
      <div class="modal-info">
        <div class="qv-price">${money(product.price)}</div>
        <p class="qv-desc">${product.description}</p>
        <p class="qv-desc"><strong>Категория:</strong> ${product.categoryLabel}</p>
        <button class="button button-dark qv-add" data-add="${product.id}">Добавить в корзину</button>
      </div>
    </div>
  `;

  qvModal.showModal();

  qvModal.querySelector("[data-close-qv]").addEventListener("click", () => qvModal.close());
  qvModal.querySelector("[data-add]").addEventListener("click", (e) => {
    addToCart(Number(e.target.dataset.add));
    qvModal.close();
  });
}

/* ===== ОБРАБОТЧИКИ КАТАЛОГА ===== */
productGrid.addEventListener("click", (event) => {
  const addBtn = event.target.closest("[data-add]");
  if (addBtn) { addToCart(Number(addBtn.dataset.add)); return; }

  const wishBtn = event.target.closest("[data-wishlist]");
  if (wishBtn) { toggleWishlist(Number(wishBtn.dataset.wishlist)); return; }

  const qvBtn = event.target.closest("[data-quickview]");
  if (qvBtn) { openQuickView(Number(qvBtn.dataset.quickview)); return; }
});

document.querySelector("#filters").addEventListener("click", (event) => {
  const button = event.target.closest("[data-filter]");
  if (!button) return;
  document.querySelectorAll(".filter").forEach(f => f.classList.toggle("active", f === button));
  currentFilter = button.dataset.filter;
  visibleLimit = 8;
  renderProducts();
});

const sortSelect = document.querySelector("#sortSelect");
if (sortSelect) {
  sortSelect.addEventListener("change", (e) => {
    currentSort = e.target.value;
    renderProducts();
  });
}

const applyPriceBtn = document.querySelector("#applyPriceFilter");
const resetPriceBtn = document.querySelector("#resetPriceFilter");
const priceMinInput = document.querySelector("#priceMin");
const priceMaxInput = document.querySelector("#priceMax");

if (applyPriceBtn) {
  applyPriceBtn.addEventListener("click", () => {
    const min = parseFloat(priceMinInput.value);
    const max = parseFloat(priceMaxInput.value);
    priceMin = Number.isFinite(min) ? min : null;
    priceMax = Number.isFinite(max) ? max : null;
    visibleLimit = 8;
    renderProducts();
  });
}

if (resetPriceBtn) {
  resetPriceBtn.addEventListener("click", () => {
    priceMinInput.value = "";
    priceMaxInput.value = "";
    priceMin = null;
    priceMax = null;
    visibleLimit = 8;
    renderProducts();
  });
}

const searchInput = document.querySelector("#catalogSearch");
if (searchInput) {
  let searchTimer;
  searchInput.addEventListener("input", (e) => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => {
      searchQuery = e.target.value;
      visibleLimit = 8;
      renderProducts();
    }, 250);
  });
}

const loadMoreBtn = document.querySelector("#loadMoreBtn");
if (loadMoreBtn) {
  loadMoreBtn.addEventListener("click", () => {
    visibleLimit += 8;
    renderProducts();
  });
}

/* ===== ОСТАЛЬНЫЕ ОБРАБОТЧИКИ ===== */
document.querySelector("#guideGrid").addEventListener("click", event => {
  const button = event.target.closest("[data-guide]");
  if (button) openGuide(button.dataset.guide);
});

document.querySelector("#cartItems").addEventListener("click", event => {
  const button = event.target.closest("[data-quantity]");
  if (button) changeQuantity(Number(button.dataset.quantity), Number(button.dataset.change));
});

document.querySelector("#openCart").addEventListener("click", () => {
  renderCart();
  cartDialog.showModal();
});

document.querySelectorAll("[data-close]").forEach(button => {
  button.addEventListener("click", () => document.getElementById(button.dataset.close).close());
});

document.querySelector("#newsletterForm").addEventListener("submit", event => {
  event.preventDefault();
  const emailInput = document.querySelector("#emailInput");
  document.querySelector("#formMessage").textContent =
    `Спасибо! Форма работает в деморежиме. Для подписки ${emailInput.value} подключи сервис рассылок.`;
  emailInput.value = "";
});

const menuToggle = document.querySelector("#menuToggle");
const navigation = document.querySelector("#navigation");
menuToggle.addEventListener("click", () => {
  const open = navigation.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Закрыть меню" : "Открыть меню");
});
navigation.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  navigation.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));

document.querySelector("#year").textContent = new Date().getFullYear();
const themeToggle = document.querySelector("#themeToggle");

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  themeToggle.textContent = theme === "dark" ? "☀️" : "🌙";
  themeToggle.setAttribute("aria-label",
    theme === "dark" ? "Включить светлую тему" : "Включить тёмную тему");
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", theme === "dark" ? "#0e1611" : "#203d2e");
  try { localStorage.setItem("greenora-theme", theme); } catch (e) {}
}

themeToggle.addEventListener("click", () => {
  applyTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
});

document.querySelector(".currency-switch").addEventListener("click", event => {
  const btn = event.target.closest("[data-currency]");
  if (btn) setCurrency(btn.dataset.currency);
});
applyTheme(document.documentElement.dataset.theme === "dark" ? "dark" : "light");
setCurrency(currentCurrency);
renderProducts();
renderGuides();
/* ===== Hero-слайдер ===== */
const heroSlider = document.querySelector("#heroSlider");
if (heroSlider) {
  const slides = [...heroSlider.querySelectorAll(".slide")];
  const dots = [...heroSlider.querySelectorAll(".dot")];
  const counter = document.querySelector("#heroCounter");
  const captions = [
    "Искусство выращивать",
    "Теплица и рост",
    "Сезон урожая",
    "Забота о растениях"
  ];
  const captionEl = document.querySelector("#heroCaption");
  let index = 0;
  let timer;

  function goTo(next) {
    index = (next + slides.length) % slides.length;
    slides.forEach((s, i) => s.classList.toggle("active", i === index));
    dots.forEach((d, i) => d.classList.toggle("active", i === index));
    counter.textContent = String(index + 1).padStart(2, "0") + " / " + String(slides.length).padStart(2, "0");
    captionEl.textContent = captions[index];
  }

  function start() {
    stop();
    timer = setInterval(() => goTo(index + 1), 6000);
  }
  function stop() { clearInterval(timer); }

  document.querySelector("#heroNext").addEventListener("click", () => { goTo(index + 1); start(); });
  document.querySelector("#heroPrev").addEventListener("click", () => { goTo(index - 1); start(); });
  dots.forEach(dot => dot.addEventListener("click", () => {
    goTo(Number(dot.dataset.slide));
    start();
  }));
  heroSlider.addEventListener("mouseenter", stop);
  heroSlider.addEventListener("mouseleave", start);
  heroSlider.addEventListener("focusin", stop);
  heroSlider.addEventListener("focusout", start);

  let startX = null;
  heroSlider.addEventListener("touchstart", e => { startX = e.touches[0].clientX; }, { passive: true });
  heroSlider.addEventListener("touchend", e => {
    if (startX === null) return;
    const dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 40) goTo(index + (dx < 0 ? 1 : -1));
    startX = null;
    start();
  });

  start();
}
/* ===== Личный кабинет ===== */
const USER_KEY = "greenora-user";
const ORDERS_KEY = "greenora-orders";

const authDialog = document.querySelector("#authDialog");
const accountDialog = document.querySelector("#accountDialog");
const accountButton = document.querySelector("#openAccount");
const authForm = document.querySelector("#authForm");
const authTitle = document.querySelector("#authTitle");
const authSubmit = document.querySelector("#authSubmit");
const authError = document.querySelector("#authError");
const nameField = document.querySelector("#nameField");
const tabLogin = document.querySelector("#tabLogin");
const tabRegister = document.querySelector("#tabRegister");
let authMode = "login";

function readJSON(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
  catch (e) { return fallback; }
}

function writeJSON(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); }
  catch (e) { console.warn("Не удалось сохранить", key, e); }
}

function hashPassword(pwd) {
  let h = 0;
  for (let i = 0; i < pwd.length; i++) {
    h = (h << 5) - h + pwd.charCodeAt(i);
    h |= 0;
  }
  return String(h);
}

function getAccounts() { return readJSON("greenora-accounts", {}); }
function saveAccounts(accounts) { writeJSON("greenora-accounts", accounts); }
function getSession() { return readJSON(USER_KEY, null); }
function setSession(user) {
  writeJSON(USER_KEY, user);
  if (user) document.documentElement.dataset.user = "1";
  else delete document.documentElement.dataset.user;
  updateAccountButton();
}
function getOrders() { return readJSON(ORDERS_KEY, []); }

function updateAccountButton() {
  const user = getSession();
  accountButton.textContent = user ? (user.name || user.email.split("@")[0]) : "Войти";
  accountButton.classList.toggle("logged-in", Boolean(user));
  accountButton.setAttribute("aria-label", user ? "Открыть личный кабинет" : "Войти в аккаунт");
}

function setAuthMode(mode) {
  authMode = mode;
  const isRegister = mode === "register";
  authTitle.textContent = isRegister ? "Создать аккаунт" : "Вход в аккаунт";
  authSubmit.textContent = isRegister ? "Создать аккаунт" : "Войти";
  nameField.hidden = !isRegister;
  tabLogin.classList.toggle("active", !isRegister);
  tabRegister.classList.toggle("active", isRegister);
  authError.textContent = "";
  document.querySelector("#authEyebrow").textContent = isRegister ? "Добро пожаловать" : "С возвращением";
  document.querySelector("#authSubtitle").textContent = isRegister
    ? "Создайте аккаунт, чтобы хранить заказы и подборки."
    : "Войдите, чтобы сохранять заказы и получать советы.";
  document.querySelector("#authPassword").setAttribute(
    "autocomplete", isRegister ? "new-password" : "current-password"
  );
  const strength = document.querySelector("#passwordStrength");
  strength.classList.toggle("visible", isRegister);
  if (!isRegister) strength.removeAttribute("data-level");
}

function openAuth() {
  setAuthMode("login");
  authForm.reset();
  authDialog.showModal();
}

function renderAccount() {
  const user = getSession();
  if (!user) return;
  document.querySelector("#accountName").textContent = user.name || "Профиль";
  document.querySelector("#accountEmail").textContent = user.email;

  const orders = getOrders().filter(o => o.email === user.email);
  const items = orders.reduce((sum, o) => sum + o.items.reduce((s, i) => s + i.quantity, 0), 0);
  const spent = orders.reduce((sum, o) => sum + o.total, 0);
  document.querySelector("#statOrders").textContent = orders.length;
  document.querySelector("#statItems").textContent = items;
  document.querySelector("#statSpent").textContent = money(spent);

  const history = document.querySelector("#orderHistory");
  if (!orders.length) {
    history.innerHTML = '<p class="order-empty">Заказов пока нет. Загляните в магазин — там есть полезные вещи для сада и дома.</p>';
    return;
  }
  history.innerHTML = orders.slice().reverse().map(order => `
    <div class="order-item">
      <div class="order-item-head">
        <strong>Заказ от ${new Date(order.date).toLocaleDateString("ru-RU")}</strong>
        <span>${money(order.total)}</span>
      </div>
      <div class="order-item-meta">
        ${order.items.map(i => `${i.name} × ${i.quantity}`).join(", ")}
      </div>
    </div>
  `).join("");
}

accountButton.addEventListener("click", () => {
  const user = getSession();
  if (user) { renderAccount(); accountDialog.showModal(); }
  else openAuth();
});

tabLogin.addEventListener("click", () => setAuthMode("login"));
tabRegister.addEventListener("click", () => setAuthMode("register"));

authForm.addEventListener("submit", event => {
  event.preventDefault();
  authError.textContent = "";
  const name = document.querySelector("#authName").value.trim();
  const email = document.querySelector("#authEmail").value.trim().toLowerCase();
  const password = document.querySelector("#authPassword").value;

  if (!email || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    authError.textContent = "Введите корректный e-mail.";
    return;
  }
  if (password.length < 6) {
    authError.textContent = "Пароль должен быть не короче 6 символов.";
    return;
  }

  const accounts = getAccounts();
  const passHash = hashPassword(password);

  if (authMode === "register") {
    if (!name) { authError.textContent = "Укажите имя."; return; }
    if (accounts[email]) { authError.textContent = "Аккаунт с таким e-mail уже существует."; return; }
    accounts[email] = { name, email, passHash, created: Date.now() };
    saveAccounts(accounts);
    setSession({ name, email });
    authDialog.close();
    notify(`Добро пожаловать, ${name}!`);
    return;
  }

  const account = accounts[email];
  if (!account || account.passHash !== passHash) {
    authError.textContent = "Неверный e-mail или пароль.";
    return;
  }
  setSession({ name: account.name, email: account.email });
  authDialog.close();
  notify(`С возвращением, ${account.name || email}!`);
});

document.querySelector("#accountLogout").addEventListener("click", () => {
  setSession(null);
  accountDialog.close();
  notify("Вы вышли из аккаунта");
});

/* ===== Единый обработчик оформления заказа ===== */
document.querySelector("#checkoutButton").addEventListener("click", () => {
  if (!cart.size) {
    cartDialog.close();
    document.querySelector("#shop").scrollIntoView({ behavior: "smooth" });
    notify("Добавь товары, чтобы продолжить");
    return;
  }

  const user = getSession();
  if (!user) {
    cartDialog.close();
    notify("Войдите, чтобы сохранить заказ");
    openAuth();
    return;
  }

  const items = [...cart.values()].map(({ product, quantity }) => ({
    id: product.id, name: product.name, quantity, price: product.price
  }));
  const total = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const orders = getOrders();
  orders.push({ email: user.email, date: Date.now(), items, total });
  writeJSON(ORDERS_KEY, orders);

  cart.clear();
  updateCartCount();
  renderCart();
  cartDialog.close();
  notify("Заказ сохранён в личном кабинете (демо)");
});

updateAccountButton();

/* ===== Показ пароля и индикатор надёжности ===== */
const passwordInput = document.querySelector("#authPassword");
const togglePassword = document.querySelector("#togglePassword");
const strengthBox = document.querySelector("#passwordStrength");

togglePassword.addEventListener("click", () => {
  const isPassword = passwordInput.type === "password";
  passwordInput.type = isPassword ? "text" : "password";
  togglePassword.textContent = isPassword ? "🙈" : "👁";
  togglePassword.setAttribute("aria-label", isPassword ? "Скрыть пароль" : "Показать пароль");
});

passwordInput.addEventListener("input", () => {
  if (authMode !== "register") return;
  const value = passwordInput.value;
  let score = 0;
  if (value.length >= 6) score++;
  if (value.length >= 10) score++;
  if (/[A-ZА-Я]/.test(value) && /[0-9]/.test(value) && /[^A-Za-zА-Яа-я0-9]/.test(value)) score++;
  if (!value) score = 0;
  strengthBox.dataset.level = String(score);
});
loadRates();

