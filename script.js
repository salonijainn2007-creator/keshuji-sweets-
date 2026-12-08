// CHANGE THIS to the shop's WhatsApp number (country code, no + or spaces)
const SHOP_PHONE = "919829409477";
// Fill these from the shop's real Justdial/Google rating (leave score empty to hide it)
const RATING = { score: "", count: "", source: "Justdial" };

const MENU = {
  "Hot Snacks": [["Khaman Dhokla","",16],["Keshuji Special Samosa","per piece",25],["Pyaj Kachori","per piece",30],["Mawa Kachori","per piece, Rs 45-55",45]],
  "Namkeen & Packaged": [["Sada Namkeen / Mix Namkeen","500 Grams",150],["Sada Namkeen / Mix Namkeen","1 Kg",300],["Channa Toast","500 Grams",220],["Channa Toast","1 Kg",440],["Kesar Bati","500 Grams",180],["Bikaji / Bikano packs","from",155]],
  "Signature Mithai": [["Peda / Salasar Peda","",275],["Gajar ka Halwa","",275],["Jalebi","",231],["Gujiya","",275]],
  "Laddu & Dry Fruit": [["Besan Laddu","",264],["Motichoor Laddu","",265],["Dry Fruit Laddu","",550],["Sugar Free Dry Fruit Barfi","",550],["Bournvita Barfi","",275],["Akhrot Barfi","",330]],
  "Bengali & Specialties": [["Raj Bhog","per piece",33],["Rasgulla","500 Grams",150],["Feeni Kesar","",341],["Khurmani","",220],["Soan Papdi (Bikaji)","450 Grams",264]],
  "Cakes, Rolls & Sandwiches": [["Milk Cake","500 Grams",230],["Milk Cake","1 Kg",460],["Channa Roll","500 Grams",230],["Channa Roll","1 Kg",460],["Sandwich","500 Grams",230],["Sandwich","1 Kg",460]]
};
const ALSO = ["Gupchup","Moong Dal Barfi","Chakki","Moong Dal Halwa","Kalakand","Kesar Kalakand","Gulab Halwa Barfi","Anjeer Dry Fruit Halwa","Kheer Kadam","Chenna Rasbhari","Fruit Sandesh Cups","Plain Ghevar","Rabri Ghevar","Malai Rabri Ghevar"];
const REVIEWS = [
  {n:"Customer review", t:"One of the oldest and most trusted sweet shops in Kuchaman. Their quality has been consistently outstanding over the years. For festive gifting during Diwali, Holi or Eid, and everyday needs at home, they have never disappointed. Highly recommended!"},
  {n:"Customer review", t:"Famous Kesuji Sweets is a local landmark, an institution known for authentic Rajasthani flavours. The Pede are the undeniable stars: a rich, slightly grainy texture that melts in your mouth, with slow-cooked khoya and pure ghee."},
  {n:"Customer review", t:"Their sweets taste so fresh, rich and made with genuine care. One of the oldest shops in town. You can't leave Kuchaman without trying the authentic Peda. All sweets are very good, and they serve snacks too."}
];
const $ = id => document.getElementById(id);
const rs = n => "\u20B9" + n;

// header, back-to-top, mobile menu
addEventListener("scroll", () => { $("nav").classList.toggle("solid", scrollY > 40); $("top").classList.toggle("show", scrollY > 500); });
$("top").onclick = () => scrollTo({ top: 0 });
$("menuBtn").onclick = () => $("links").classList.toggle("open");
$("links").addEventListener("click", () => $("links").classList.remove("open"));

// falling petals
for (let i = 0; i < 16; i++) { const s = document.createElement("span"); s.style.left = Math.random() * 100 + "%"; s.style.animationDuration = 8 + Math.random() * 10 + "s"; s.style.animationDelay = -Math.random() * 12 + "s"; s.style.width = s.style.height = 7 + Math.random() * 9 + "px"; $("petals").appendChild(s); }

// scroll reveal + counters
const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  e.target.classList.add("in");
  e.target.querySelectorAll("[data-n]").forEach(el => { const n = +el.dataset.n; let i = 0; const t = setInterval(() => { i += Math.ceil(n / 40); if (i >= n) { i = n; clearInterval(t); } el.textContent = i; }, 30); });
  io.unobserve(e.target);
}), { threshold: .12 });
document.querySelectorAll(".reveal").forEach(el => io.observe(el));

// menu + cart
const cart = {}; let cat = "All";
function renderMenu() {
  const q = $("search").value.toLowerCase();
  $("catf").innerHTML = ["All", ...Object.keys(MENU)].map(k => `<button class="${k === cat ? "on" : ""}" data-k="${k}">${k}</button>`).join("");
  $("menuList").innerHTML = Object.entries(MENU).filter(([k]) => cat === "All" || cat === k).map(([k, items]) => {
    const rows = items.filter(i => (i[0] + k).toLowerCase().includes(q)).map(i => `<div class="mrow"><span>${i[0]} ${i[1] ? `<small>[${i[1]}]</small>` : ""}</span><span><b>${rs(i[2])}</b><button class="add" data-id="${i[0]}${i[1] ? " [" + i[1] + "]" : ""}|${i[2]}">Add</button></span></div>`).join("");
    return rows ? `<h3 class="mcat">${k}</h3>${rows}` : "";
  }).join("") || "<p class='note c'>No items found.</p>";
  if (cat === "All" && !q) $("menuList").innerHTML += `<h3 class="mcat">Also available (ask at the shop)</h3><div class="chips">${ALSO.map(x => `<span>${x}</span>`).join("")}</div>`;
}
$("search").oninput = renderMenu;
$("catf").onclick = e => { if (e.target.dataset.k) { cat = e.target.dataset.k; renderMenu(); } };
document.addEventListener("click", e => { const d = e.target.dataset && e.target.dataset.id; if (d) { cart[d] = (cart[d] || 0) + 1; renderCart(); const o = e.target.textContent; e.target.textContent = "Added \u2713"; setTimeout(() => e.target.textContent = o, 700); } });
function renderCart() {
  let n = 0, t = 0;
  $("cartItems").innerHTML = Object.entries(cart).map(([k, q]) => { const p = +k.split("|")[1]; n += q; t += p * q; return `<div class="ci"><span>${k.split("|")[0]}</span><span><button data-m="${k}">-</button>${q}<button data-p="${k}">+</button> ${rs(p * q)}</span></div>`; }).join("") || "<p class='note'>Your order is empty.</p>";
  $("cartN").textContent = n; $("cartN2").textContent = n; $("total").textContent = rs(t);
}
$("cartItems").onclick = e => { const m = e.target.dataset.m, p = e.target.dataset.p; if (m && --cart[m] <= 0) delete cart[m]; if (p) cart[p]++; renderCart(); };
const drawer = on => { $("drawer").classList.toggle("open", on); $("shade").classList.toggle("on", on); };
[$("cartBtn"), $("cartBtn2")].forEach(b => b.onclick = e => { e.preventDefault(); drawer(true); });
$("closeCart").onclick = $("shade").onclick = () => drawer(false);
$("sendWA").onclick = () => {
  if (!Object.keys(cart).length) return alert("Please add something to your order first.");
  if (!$("cn").value || !$("ca").value) return alert("Please enter your name and address.");
  let t = 0;
  const lines = Object.entries(cart).map(([k, q]) => { const p = +k.split("|")[1]; t += p * q; return `${q} x ${k.split("|")[0]} = ${rs(p * q)}`; });
  open(`https://wa.me/${SHOP_PHONE}?text=${encodeURIComponent(`Namaste Shree Keshuji Sweets!\nOrder from ${$("cn").value} (${$("cm").value}):\n${lines.join("\n")}\nTotal: ${rs(t)}\nAddress: ${$("ca").value}`)}`, "_blank");
};

// reviews slider
const stars = n => "\u2605".repeat(n) + "\u2606".repeat(5 - n);
$("rate").innerHTML = RATING.score ? `<div class="big">${RATING.score}</div><div class="stars">${stars(Math.round(+RATING.score))}</div><p>${RATING.count ? RATING.count + " ratings on " : "Rated on "}${RATING.source}</p>` : `<div class="stars">\u2665 \u2665 \u2665 \u2665 \u2665</div><p>What our customers say</p>`;
$("track").innerHTML = REVIEWS.map(r => `<div class="rv"><p>${r.t}</p><small>${r.r ? stars(r.r) + " " : ""}${r.n}</small></div>`).join("");
$("dots").innerHTML = REVIEWS.map((_, i) => `<button data-i="${i}" aria-label="Review ${i + 1}"></button>`).join("");
let ri = 0, rt;
function showRev(i) { ri = (i + REVIEWS.length) % REVIEWS.length; $("track").style.transform = `translateX(-${ri * 100}%)`; [...$("dots").children].forEach((d, k) => d.classList.toggle("on", k === ri)); }
$("dots").onclick = e => { if (e.target.dataset.i) { showRev(+e.target.dataset.i); clearInterval(rt); } };
showRev(0); rt = setInterval(() => showRev(ri + 1), 5000);

// gallery lightbox
document.querySelectorAll(".masonry img").forEach(i => i.onclick = () => { $("lb").querySelector("img").src = i.src; $("lb").classList.add("on"); });
$("lb").onclick = () => $("lb").classList.remove("on");

// open/closed badge (7:00 AM to 10:30 PM India time)
(() => { const d = new Date(new Date().toLocaleString("en-US", { timeZone: "Asia/Kolkata" })), m = d.getHours() * 60 + d.getMinutes(), o = m >= 420 && m < 1350;
  $("openNow").textContent = o ? "\u2022 Open now" : "\u2022 Closed now"; $("openNow").style.color = o ? "#2E7D32" : "#B3261E"; })();
renderMenu(); renderCart();
