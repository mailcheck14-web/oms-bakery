// EDIT PRODUCTS HERE. Replace every [bracketed] value once confirmed.
const TBC = { weights: "[Add weights]", price: "₹ [Add price]", stock: "Ask to confirm", ingredients: "[Add ingredients]", shelf: "[Add shelf life]" };
const PRODUCTS = [
  { name: "Traditional Christmas Fruit Cake", type: "fruit", img: "christmas", text: "A festive homemade fruit cake for the season." },
  { name: "Rich Plum Cake", type: "fruit", img: "plum", text: "A plum cake option for festive tables." },
  { name: "Walnut Cake", type: "classic", img: "walnut", text: "A homemade cake featuring walnuts." },
  { name: "Chocolate Cake", type: "classic", img: "chocolate", text: "For those who love chocolate." },
  { name: "Homemade Plain Cake", type: "classic", img: "plain", text: "A simple cake for tea time." },
  { name: "Mini Celebration Cakes", type: "celebration", img: "mini", text: "Small cakes for small celebrations." },
  { name: "Cake Gift Hampers", type: "gift", img: "gift", text: "A cake gift, packed to share." }
].map(p => ({ ...TBC, ...p })); // to override: add e.g. price: "₹450" to a product

const NUMBER = "919831553716";
const send = lines => { location.href = `https://wa.me/${NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`; };
const select = document.querySelector("select[name=cake]");

document.querySelectorAll("[data-products]").forEach(grid => {
  const want = grid.dataset.products;
  const list = want === "gift" ? PRODUCTS.filter(p => p.type === "gift") : want === "3" ? PRODUCTS.slice(0, 3) : PRODUCTS;
  grid.innerHTML = list.map(p => `<article class="card" data-type="${p.type}">
    <img src="assets/images/${p.img}.svg" alt="${p.name} photo placeholder" width="800" height="600" loading="lazy">
    <div><h3>${p.name}</h3><p>${p.text}</p><dl>
    <dt>Weights</dt><dd>${p.weights}</dd><dt>Price</dt><dd>${p.price}</dd><dt>Availability</dt><dd>${p.stock}</dd>
    <dt>Ingredients</dt><dd>${p.ingredients}</dd><dt>Shelf life</dt><dd>${p.shelf}</dd></dl>
    <a class="btn" href="cakes.html?cake=${encodeURIComponent(p.name)}#order" data-cake="${p.name}">Order this cake</a></div></article>`).join("");
});

const params = new URLSearchParams(location.search);
if (select) {
  select.innerHTML = '<option value="">Choose a cake</option>' + PRODUCTS.map(p => `<option>${p.name}</option>`).join("");
  if (document.querySelector('[data-products="gift"]')) select.value = "Cake Gift Hampers";
  if (params.get("cake")) select.value = params.get("cake");
}

document.addEventListener("click", e => {
  const order = e.target.closest("[data-cake]");
  if (order && select) { e.preventDefault(); select.value = order.dataset.cake; document.getElementById("order").scrollIntoView(); }
  if (e.target.closest('[data-review][href="#"]')) e.preventDefault();
});

const filters = document.querySelectorAll("[data-f]");
const filter = type => {
  filters.forEach(b => b.setAttribute("aria-pressed", b.dataset.f === type));
  document.querySelectorAll(".card").forEach(c => c.hidden = type !== "all" && c.dataset.type !== type);
};
filters.forEach(b => b.onclick = () => filter(b.dataset.f));
if (filters.length && params.get("type")) filter(params.get("type"));
// .card sets display:flex, so hidden cards need this
document.head.insertAdjacentHTML("beforeend", "<style>.card[hidden]{display:none}</style>");

const date = document.querySelector("input[type=date]");
if (date) date.min = new Date().toLocaleDateString("en-CA");

document.getElementById("orderForm")?.addEventListener("submit", e => {
  e.preventDefault();
  const d = Object.fromEntries(new FormData(e.target));
  send(["Hello OMS Oven & Sweet, I have an order enquiry.", `Name: ${d.name}`, `Cake: ${d.cake}`, `Size: ${d.size}`,
    `Quantity: ${d.qty}`, `Delivery date: ${d.date}`, `Locality: ${d.locality}`, `Message: ${d.note || "-"}`,
    "Please confirm availability, price and delivery."]);
});
document.getElementById("contactForm")?.addEventListener("submit", e => {
  e.preventDefault();
  const d = Object.fromEntries(new FormData(e.target));
  send(["Hello OMS Oven & Sweet,", `Name: ${d.name}`, `Phone: ${d.phone}`, d.note]);
});

const menu = document.getElementById("menu");
menu.onclick = () => menu.setAttribute("aria-expanded", document.getElementById("nav").classList.toggle("open"));
