// رقم الواتساب بالكود الدولي
const WHATSAPP = "201274183333";

// كل كوباية قطعة واحدة: عدّل الأسماء والأسعار والألوان براحتك
const cups = [
  { id: 1, name: "غروب النيل",  type: "ملون",  price: 250, color: "#e8734a", deco: "#ffd166", shape: "classic", art: "sun" },
  { id: 2, name: "ليل الصحرا",  type: "غامق",  price: 280, color: "#27314f", deco: "#f4e9cd", shape: "tall",    art: "dots" },
  { id: 3, name: "موج إسكندرية", type: "ملون",  price: 260, color: "#2a9d8f", deco: "#e9f5f2", shape: "round",   art: "waves" },
  { id: 4, name: "قطن أبيض",    type: "هادي",  price: 220, color: "#eae2d6", deco: "#8d6e5c", shape: "classic", art: "stripes" },
  { id: 5, name: "رمانة",       type: "غامق",  price: 300, color: "#8e2740", deco: "#f6bd60", shape: "round",   art: "dots" },
  { id: 6, name: "نعناع",       type: "هادي",  price: 230, color: "#b7d8b0", deco: "#2f5d3a", shape: "tall",    art: "waves" },
  { id: 7, name: "شمس طوبة",    type: "ملون",  price: 270, color: "#f2b134", deco: "#8a3b12", shape: "tall",    art: "sun" },
  { id: 8, name: "فحم",         type: "غامق",  price: 290, color: "#333333", deco: "#c8553d", shape: "classic", art: "stripes" }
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

const drawCup = c => `
<svg viewBox="0 0 200 200" role="img" aria-label="كوباية ${c.name}">
  <ellipse cx="96" cy="184" rx="65" ry="7" fill="#0001"/>
  <path d="M138 80 C192 75 185 150 132 142" fill="none" stroke="${c.color}" stroke-width="14"/>
  <clipPath id="clip${c.key || c.id}"><path d="${shapes[c.shape]}"/></clipPath>
  <path d="${shapes[c.shape]}" fill="${c.color}"/>
  <g clip-path="url(#clip${c.key || c.id})">${arts[c.art](c.deco)}</g>
</svg>`;

const $ = id => document.getElementById(id);
const money = n => `${n} ج.م`;
let filter = "الكل";
let cart = [];
try {
  const saved = JSON.parse(localStorage.getItem("cupsona")) || [];
  cart = saved.filter(id => cups.some(c => c.id === id));
} catch (e) {}

function renderFilters() {
  const types = ["الكل", ...new Set(cups.map(c => c.type))];
  $("filters").innerHTML = types.map(t =>
    `<button type="button" data-type="${t}" class="${t === filter ? "active" : ""}">${t}</button>`).join("");
}

function renderGrid() {
  $("grid").innerHTML = cups
    .filter(c => filter === "الكل" || c.type === filter)
    .map(c => {
      const taken = cart.includes(c.id);
      return `<article class="card" style="--c:${c.color}">${drawCup(c)}
        <h3>${c.name}</h3><small>قطعة واحدة فقط</small>
        <p class="price">${money(c.price)}</p>
        <button type="button" class="btn" data-add="${c.id}" ${taken ? "disabled" : ""}>${taken ? "في سلتك ✓" : "أضف للسلة"}</button>
      </article>`;
    }).join("");
}

function renderCart() {
  const items = cups.filter(c => cart.includes(c.id));
  $("cartItems").innerHTML = items.length
    ? items.map(c => `<li><span>${c.name} — ${money(c.price)}</span><button type="button" data-remove="${c.id}">حذف</button></li>`).join("")
    : "<li>السلة فاضية، روح اختار كوبايتك ☕</li>";
  $("total").textContent = money(items.reduce((sum, c) => sum + c.price, 0));
  $("cartCount").textContent = items.length;
  $("checkout").disabled = !items.length;
  $("orderItems").innerHTML = items.length
    ? items.map(c => `<li>${c.name} — ${money(c.price)}</li>`).join("") + `<li><b>الإجمالي: ${$("total").textContent}</b></li>`
    : `<li><a href="#shop">اختار كوباية الأول ☕</a></li>`;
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
  if (cart.includes(id)) return toast("الكوباية دي في سلتك بالفعل");
  cart.push(id);
  update();
  toast("اتضافت للسلة ✓");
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
  if (!free.length) return toast("كل الكوبايات في سلتك!");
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
    .then(() => toast("الرقم اتنسخ ✓"), () => toast("انسخ الرقم يدوي"));
};

$("orderForm").onsubmit = e => {
  e.preventDefault();
  const items = cups.filter(c => cart.includes(c.id));
  if (!items.length) return toast("اختار كوباية الأول");
  const f = new FormData(e.target);
  const text = [
    "أهلاً CUPSONA، عاوز أطلب:",
    ...items.map(c => `- كوباية ${c.name} (كود ${c.id}) — ${money(c.price)}`),
    `الإجمالي: ${$("total").textContent}`,
    "",
    `الاسم: ${f.get("name")}`,
    `الموبايل: ${f.get("phone")}`,
    `العنوان: ${f.get("address")}`,
    `الدفع: ${f.get("pay")}`,
    f.get("notes") ? `ملاحظات: ${f.get("notes")}` : ""
  ].join("\n").trim();
  location.href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;
};

$("heroCup").innerHTML = drawCup({ ...cups[0], key: "hero" });
renderFilters();
update();

// كل قسم صفحة لوحده، والتنقل من التاسك بار
function showPage() {
  const page = ["#shop", "#order"].includes(location.hash) ? location.hash.slice(1) : "story";
  ["story", "shop", "order"].forEach(id => $(id).hidden = id !== page);
  document.querySelectorAll(".taskbar a").forEach(link =>
    link.classList.toggle("active", link.getAttribute("href") === "#" + page));
  toggleCart(false);
  window.scrollTo(0, 0);
}
window.addEventListener("hashchange", showPage);
showPage();
