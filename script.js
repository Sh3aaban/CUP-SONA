// رقم الواتساب بالكود الدولي
const WHATSAPP = "201274183333";

// كل كوباية قطعة واحدة: عدّل الأسماء والأسعار والألوان براحتك
const cups = [
  { id: 1, en: "Nile Sunset", name: "غروب النيل",  type: "ملون",  price: 250, color: "#e8734a", deco: "#ffd166", shape: "classic", art: "sun" },
  { id: 2, en: "Desert Night", name: "ليل الصحرا",  type: "غامق",  price: 280, color: "#27314f", deco: "#f4e9cd", shape: "tall",    art: "dots" },
  { id: 3, en: "Alexandria Waves", name: "موج إسكندرية", type: "ملون",  price: 260, color: "#2a9d8f", deco: "#e9f5f2", shape: "round",   art: "waves" },
  { id: 4, en: "White Cotton", name: "قطن أبيض",    type: "هادي",  price: 220, color: "#eae2d6", deco: "#8d6e5c", shape: "classic", art: "stripes" },
  { id: 5, en: "Pomegranate", name: "رمانة",       type: "غامق",  price: 300, color: "#8e2740", deco: "#f6bd60", shape: "round",   art: "dots" },
  { id: 6, en: "Mint", name: "نعناع",       type: "هادي",  price: 230, color: "#b7d8b0", deco: "#2f5d3a", shape: "tall",    art: "waves" },
  { id: 7, en: "Winter Sun", name: "شمس طوبة",    type: "ملون",  price: 270, color: "#f2b134", deco: "#8a3b12", shape: "tall",    art: "sun" },
  { id: 8, en: "Charcoal", name: "فحم",         type: "غامق",  price: 290, color: "#333333", deco: "#c8553d", shape: "classic", art: "stripes" }
];

const shapes = {
  classic: "M45 55 H145 V150 Q145 175 120 175 H70 Q45 175 45 150 Z",
  tall:    "M55 30 H135 L128 175 H62 Z",
  round:   "M40 65 H150 Q160 175 95 175 Q30 175 40 65 Z"
};

const arts = {
  sun: d => `<circle cx="95" cy="115" r="22" fill="${d}"/><path d="M60 140H130M70 150H120" stroke="${d}" stroke-width="4"/>`,
  dots: d => [[70,90],[110,85],[92,115],[68,140],[118,135],[95,158]]
    .map(([x,y]) => `<circle cx="${x}" cy="${y}" r="7" fill="${d}"/>`).join(""),
  waves: d => [95,118,141].map(y => `<path d="M40 ${y}q14-14 28 0t28 0t28 0t28 0" fill="none" stroke="${d}" stroke-width="6"/>`).join(""),
  stripes: d => [90,110,130].map(y => `<rect x="30" y="${y}" width="135" height="8" fill="${d}"/>`).join("")
};

let lang = "ar";
try { if (localStorage.getItem("cupsonaLang") === "en") lang = "en"; } catch (e) {}
const t = (ar, en) => lang === "ar" ? ar : en;
const cupName = c => t(c.name, c.en);
const typeNames = { "الكل": "All", "ملون": "Colorful", "غامق": "Dark", "هادي": "Calm" };

const drawCup = c => `
<svg viewBox="0 0 200 200" role="img" aria-label="${t("كوباية " + c.name, c.en + " cup")}">
  <ellipse cx="96" cy="184" rx="65" ry="7" fill="#0001"/>
  <path d="M138 80 C192 75 185 150 132 142" fill="none" stroke="${c.color}" stroke-width="14"/>
  <clipPath id="clip${c.key || c.id}"><path d="${shapes[c.shape]}"/></clipPath>
  <path d="${shapes[c.shape]}" fill="${c.color}"/>
  <g clip-path="url(#clip${c.key || c.id})">${arts[c.art](c.deco)}</g>
</svg>`;

const $ = id => document.getElementById(id);
const money = n => t(`${n} ج.م`, `${n} EGP`);
let filter = "الكل";
let cart = [];
try {
  const saved = JSON.parse(localStorage.getItem("cupsona")) || [];
  cart = saved.filter(id => cups.some(c => c.id === id));
} catch (e) {}

function renderFilters() {
  const types = ["الكل", ...new Set(cups.map(c => c.type))];
  $("filters").innerHTML = types.map(type =>
    `<button type="button" data-type="${type}" class="${type === filter ? "active" : ""}">${t(type, typeNames[type])}</button>`).join("");
}

function renderGrid() {
  $("grid").innerHTML = cups
    .filter(c => (filter === "الكل" || c.type === filter) && cupName(c).toLowerCase().includes($("search").value.trim().toLowerCase()))
    .map(c => {
      const taken = cart.includes(c.id);
      return `<article class="card" style="--c:${c.color}">${drawCup(c)}
        <h3>${cupName(c)}</h3><small>${t("قطعة واحدة فقط", "One piece only")}</small>
        <p class="price">${money(c.price)}</p>
        <button type="button" class="btn" data-add="${c.id}" ${taken ? "disabled" : ""}>${taken ? t("في سلتك ✓", "In your cart ✓") : t("أضف للسلة", "Add to cart")}</button>
      </article>`;
    }).join("");
}

function renderCart() {
  const items = cups.filter(c => cart.includes(c.id));
  $("cartItems").innerHTML = items.length
    ? items.map(c => `<li><span>${cupName(c)} — ${money(c.price)}</span><button type="button" data-remove="${c.id}">${t("حذف", "Remove")}</button></li>`).join("")
    : `<li>${t("السلة فاضية، روح اختار كوبايتك ☕", "Your cart is empty, go pick a cup ☕")}</li>`;
  $("total").textContent = money(items.reduce((sum, c) => sum + c.price, 0));
  $("cartCount").textContent = items.length;
  $("checkout").disabled = !items.length;
  $("orderItems").innerHTML = items.length
    ? items.map(c => `<li>${cupName(c)} — ${money(c.price)}</li>`).join("") + `<li><b>${t("الإجمالي", "Total")}: ${$("total").textContent}</b></li>`
    : `<li><a href="#shop">${t("اختار كوباية الأول ☕", "Pick a cup first ☕")}</a></li>`;
}

function update() {
  try { localStorage.setItem("cupsona", JSON.stringify(cart)); } catch (e) {}
  renderGrid();
  renderCart();
}

let toastTimer;
function toast(msg) {
  $("toast").textContent = msg;
  $("toast").classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => $("toast").classList.remove("show"), 2000);
}

function add(id) {
  if (cart.includes(id)) return toast(t("الكوباية دي في سلتك بالفعل", "This cup is already in your cart"));
  cart.push(id);
  update();
  toast(t("اتضافت للسلة ✓", "Added to cart ✓"));
}

function toggleCart(open) {
  $("cart").classList.toggle("open", open);
  $("overlay").hidden = !open;
}

$("filters").onclick = e => {
  if (!e.target.dataset.type) return;
  filter = e.target.dataset.type;
  renderFilters();
  renderGrid();
};
$("grid").onclick = e => { if (e.target.dataset.add) add(Number(e.target.dataset.add)); };
$("cartItems").onclick = e => {
  if (!e.target.dataset.remove) return;
  cart = cart.filter(id => id !== Number(e.target.dataset.remove));
  update();
};
$("openCart").onclick = () => toggleCart(true);
$("closeCart").onclick = $("overlay").onclick = () => toggleCart(false);

$("surprise").onclick = () => {
  const free = cups.filter(c => !cart.includes(c.id));
  if (!free.length) return toast(t("كل الكوبايات في سلتك!", "All cups are in your cart!"));
  add(free[Math.floor(Math.random() * free.length)].id);
  toggleCart(true);
};

$("checkout").onclick = () => {
  toggleCart(false);
  location.hash = "order";
};

$("copyNum").onclick = () => {
  Promise.resolve()
    .then(() => navigator.clipboard.writeText("01274183333"))
    .then(() => toast(t("الرقم اتنسخ ✓", "Number copied ✓")), () => toast(t("انسخ الرقم يدوي", "Please copy the number manually")));
};

$("orderForm").onsubmit = e => {
  e.preventDefault();
  const items = cups.filter(c => cart.includes(c.id));
  if (!items.length) return toast(t("اختار كوباية الأول", "Pick a cup first"));
  const f = new FormData(e.target);
  const text = [
    t("أهلاً CUPSONA، عاوز أطلب:", "Hello CUPSONA, I would like to order:"),
    ...items.map(c => `- ${t("كوباية", "Cup")} ${cupName(c)} (${t("كود", "code")} ${c.id}) — ${money(c.price)}`),
    `${t("الإجمالي", "Total")}: ${$("total").textContent}`,
    "",
    `${t("الاسم", "Name")}: ${f.get("name")}`,
    `${t("الموبايل", "Mobile")}: ${f.get("phone")}`,
    `${t("العنوان", "Address")}: ${f.get("address")}`,
    `${t("الدفع", "Payment")}: ${f.get("pay")}`,
    f.get("notes") ? `${t("ملاحظات", "Notes")}: ${f.get("notes")}` : ""
  ].join("\n").trim();
  let link = $("waLink");
  if (!link) {
    link = Object.assign(document.createElement("a"), { id: "waLink", target: "_blank", rel: "noopener", className: "btn ghost" });
    $("orderForm").append(link);
  }
  link.href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;
  link.textContent = t("لو واتساب مفتحش، دوس هنا", "If WhatsApp did not open, tap here");
  link.click();
};

// تبديل اللغة
function applyLang() {
  document.documentElement.lang = lang;
  document.documentElement.dir = t("rtl", "ltr");
  document.title = t("CUPSONA | كوبايات مفيش منها اتنين", "CUPSONA | One of a kind cups");
  document.querySelectorAll("[data-en]").forEach(el => {
    if (!el.dataset.ar) el.dataset.ar = el.textContent;
    el.textContent = t(el.dataset.ar, el.dataset.en);
  });
  $("orderForm").elements.phone.title = t("رقم مصري من 11 رقم بيبدأ بـ 01", "11-digit Egyptian number starting with 01");
  $("closeCart").setAttribute("aria-label", t("إغلاق", "Close"));
  $("cart").setAttribute("aria-label", t("سلة المشتريات", "Shopping cart"));
  $("langLabel").textContent = t("English", "عربي");
  $("heroCup").innerHTML = drawCup({ ...cups[0], key: "hero" });
  renderFilters();
  update();
  $("search").placeholder = t("دوّر على كوباية...", "Search cups...");
  $("rail").innerHTML = cups.map(c =>
    `<a href="#shop" style="--c:${c.color}">${drawCup({ ...c, key: "r" + c.id })}<b>${cupName(c)}</b><span>${money(c.price)}</span></a>`).join("");
}

$("langBtn").onclick = () => {
  lang = t("en", "ar");
  try { localStorage.setItem("cupsonaLang", lang); } catch (e) {}
  applyLang();
};

applyLang();

// كل قسم صفحة لوحده، والتنقل من التاسك بار
function showPage() {
  const page = ["#shop", "#order", "#account"].includes(location.hash) ? location.hash.slice(1) : "story";
  ["story", "shop", "order", "account"].forEach(id => $(id).hidden = id !== page);
  document.querySelectorAll(".taskbar a").forEach(link =>
    link.classList.toggle("active", link.getAttribute("href") === "#" + page));
  toggleCart(false);
  window.scrollTo(0, 0);
}
window.addEventListener("hashchange", showPage);
showPage();

// المنيو والبحث
function toggleMenu(open) {
  document.querySelector(".taskbar").classList.toggle("open", open);
  $("menuBtn").setAttribute("aria-expanded", open);
}
$("menuBtn").onclick = () => toggleMenu(!document.querySelector(".taskbar").classList.contains("open"));
document.querySelector(".taskbar").addEventListener("click", () => toggleMenu(false));
$("searchBtn").onclick = () => {
  $("search").hidden = !$("search").hidden;
  if (!$("search").hidden) { location.hash = "shop"; $("search").focus(); }
  else { $("search").value = ""; renderGrid(); }
};
$("search").oninput = () => { location.hash = "shop"; renderGrid(); };

// الحساب: بيانات العميل محفوظة على جهازه
function fillProfile(profile) {
  for (const key of ["name", "phone", "address"]) {
    $("accountForm").elements[key].value = profile[key] || "";
    $("orderForm").elements[key].value = profile[key] || "";
  }
}
try { fillProfile(JSON.parse(localStorage.getItem("cupsonaProfile")) || {}); } catch (e) {}
$("accountForm").onsubmit = e => {
  e.preventDefault();
  const profile = Object.fromEntries(new FormData(e.target));
  fillProfile(profile);
  try {
    localStorage.setItem("cupsonaProfile", JSON.stringify(profile));
    toast(t("بياناتك اتحفظت ✓", "Saved ✓"));
  } catch (err) {
    toast(t("المتصفح مش سامح بالحفظ", "Your browser blocked saving"));
  }
};

// حسابات العملاء: محفوظة على جهاز العميل نفسه
const load = (key, empty) => { try { return JSON.parse(localStorage.getItem(key)) || empty; } catch (e) { return empty; } };
const save = (key, value) => localStorage.setItem(key, JSON.stringify(value));

async function hashPass(pass, salt) {
  const data = new TextEncoder().encode(salt + pass);
  const buffer = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(buffer), b => b.toString(16).padStart(2, "0")).join("");
}

const currentUser = () => load("cupsonaSession", null);

function showUser() {
  const user = currentUser();
  $("authForm").hidden = !!user;
  $("userBox").hidden = !user;
  if (user) $("userName").textContent = t("أهلاً ", "Hello ") + user;
}

function signIn(name, profile) {
  save("cupsonaSession", name);
  save("cupsonaProfile", profile);
  fillProfile(profile);
  showUser();
}

$("authForm").onsubmit = async e => {
  e.preventDefault();
  const form = e.target;
  const signup = e.submitter && e.submitter.value === "signup";
  const name = form.elements.user.value.trim().toLowerCase();
  const pass = form.elements.pass.value;
  try {
    const users = load("cupsonaUsers", {});
    const found = Object.prototype.hasOwnProperty.call(users, name) ? users[name] : null;
    if (signup) {
      if (found) return toast(t("الاسم ده متاخد", "That username is taken"));
      const salt = String(crypto.getRandomValues(new Uint32Array(1))[0]);
      users[name] = { salt, hash: await hashPass(pass, salt), profile: load("cupsonaProfile", {}) };
      save("cupsonaUsers", users);
    } else if (!found || found.hash !== await hashPass(pass, found.salt)) {
      return toast(t("الاسم أو الباسورد غلط", "Wrong username or password"));
    }
    signIn(name, users[name].profile);
    form.reset();
    toast(signup ? t("الحساب اتعمل ✓", "Account created ✓") : t("أهلاً بيك ✓", "Welcome ✓"));
  } catch (err) {
    toast(t("المتصفح مش سامح بالحفظ", "Your browser blocked saving"));
  }
};

$("accountForm").addEventListener("submit", () => {
  const name = currentUser();
  const users = load("cupsonaUsers", {});
  if (!name || !users[name]) return;
  users[name].profile = load("cupsonaProfile", {});
  try { save("cupsonaUsers", users); } catch (e) {}
});

$("logout").onclick = () => {
  localStorage.removeItem("cupsonaSession");
  localStorage.removeItem("cupsonaProfile");
  fillProfile({});
  showUser();
};
$("langBtn").addEventListener("click", showUser);
showUser();

// ===== الحركات =====
const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const colors = ["#ff4d6d", "#ffc857", "#2ec4b6", "#7b5cff"];

// حروف CUPSONA بتنط
const bigName = document.querySelector(".banner h1");
bigName.setAttribute("aria-label", "CUPSONA");
bigName.innerHTML = [..."CUPSONA"].map((ch, i) => `<i aria-hidden="true" style="--i:${i}">${ch}</i>`).join("");

// الكوباية الكبيرة بتتغير كل شوية
let heroIndex = 0;
if (!calm) setInterval(() => {
  if ($("story").hidden || document.hidden) return;
  heroIndex = (heroIndex + 1) % cups.length;
  const box = $("heroCup");
  box.classList.remove("swap");
  box.innerHTML = drawCup({ ...cups[heroIndex], key: "hero" });
  void box.offsetWidth;
  box.classList.add("swap");
}, 2800);

// العناصر بتطلع وإنت نازل
const watcher = "IntersectionObserver" in window && new IntersectionObserver(entries => entries.forEach(entry => {
  if (!entry.isIntersecting) return;
  entry.target.classList.add("reveal");
  watcher.unobserve(entry.target);
}), { threshold: .15 });
function watch() {
  if (!watcher) return;
  document.querySelectorAll(".card, .rail a, .title, .about, .box").forEach(el => watcher.observe(el));
}
new MutationObserver(watch).observe($("grid"), { childList: true });
watch();

// فرقعة ألوان لما تضيف للسلة
function burst(x, y) {
  if (calm) return;
  for (let i = 0; i < 24; i++) {
    const bit = document.createElement("span");
    bit.className = "bit";
    bit.style.cssText = `left:${x}px;top:${y}px;background:${colors[i % 4]}`;
    document.body.append(bit);
    const angle = Math.random() * Math.PI * 2, far = 50 + Math.random() * 90;
    bit.animate([
      { transform: "none", opacity: 1 },
      { transform: `translate(${Math.cos(angle) * far}px,${Math.sin(angle) * far + 60}px) rotate(${far * 4}deg)`, opacity: 0 }
    ], { duration: 900, easing: "cubic-bezier(.2,.7,.4,1)" }).onfinish = () => bit.remove();
  }
}
document.addEventListener("click", e => {
  if (e.target.closest("[data-add], #surprise")) burst(e.clientX, e.clientY);
}, true);

// بعد الحساب الجديد: روح على خانة البيانات
$("authForm").addEventListener("submit", e => {
  if (!e.submitter || e.submitter.value !== "signup") return;
  let tries = 0;
  const wait = setInterval(() => {
    if (currentUser()) {
      clearInterval(wait);
      $("accountForm").scrollIntoView({ behavior: "smooth", block: "center" });
      $("accountForm").elements.name.focus({ preventScroll: true });
    } else if (++tries > 20) clearInterval(wait);
  }, 100);
});



// ===== ستايل روش =====
const ticker = document.createElement("div");
ticker.className = "ticker";
ticker.setAttribute("aria-hidden", "true");
document.querySelector(".banner").after(ticker);
function fillTicker() {
  const line = t("قطعة واحدة ★ مفيش منها اتنين ★ خليك مختلف ★ ", "ONE OF ONE ★ NEVER REPEATED ★ BE DIFFERENT ★ ");
  ticker.innerHTML = `<div><span>${line.repeat(3)}</span><span>${line.repeat(3)}</span></div>`;
}
$("langBtn").addEventListener("click", fillTicker);
fillTicker();
