const normalize = text => text.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLocaleLowerCase("pt-BR").trim();
const products = [
  {
    "name": "Picanha Friboi tradicional peça a vácuo",
    "cents": 5799,
    "category": "Carnes e Frangos"
  },
  {
    "name": "Fraldinha Friboi peça kg",
    "cents": 3699,
    "category": "Carnes e Frangos"
  },
  {
    "name": "Contrafilé pedaço",
    "cents": 4199,
    "category": "Carnes e Frangos"
  },
  {
    "name": "Paleta de cordeiro Do Chef congelada peça",
    "cents": 4599,
    "category": "Carnes e Frangos"
  },
  {
    "name": "Cupim Friboi pedaço",
    "cents": 3699,
    "category": "Carnes e Frangos"
  },
  {
    "name": "Picanha suína Pamplona temperada resfriada peça",
    "cents": 2699,
    "category": "Carnes e Frangos"
  },
  {
    "name": "Costela suína Perdigão a granel",
    "cents": 2199,
    "category": "Carnes e Frangos"
  },
  {
    "name": "Bisteca suína Sadia a granel",
    "cents": 1799,
    "category": "Carnes e Frangos"
  },
  {
    "name": "Coxinha da asa de frango a granel",
    "cents": 1499,
    "category": "Carnes e Frangos"
  },
  {
    "name": "Linguiça toscana Seara a granel",
    "cents": 1529,
    "category": "Carnes e Frangos"
  },
  {
    "name": "Linguiça calabresa defumada Seara a granel",
    "cents": 1859,
    "category": "Carnes e Frangos"
  },
  {
    "name": "Margarina Qualy  tradicional 500 g",
    "cents": 499,
    "category": "Margarina"
  },
  {
    "name": "Arroz branco  Blue Ville tipo 1 5 kg",
    "cents": 2298,
    "category": "Graos"
  },
  {
    "name": "Azeite de oliva Gallo clássico extra virgem vidro 500 ml",
    "cents": 1999,
    "category": "Temperos"
  },
  {
    "name": "Leite condensado Moça semidesnatado TP 395 g",
    "cents": 469,
    "category": "Doces"
  },
  {
    "name": "Chocolate em tablete Lacta sabores 90 g",
    "cents": 419,
    "category": "Doces"
  },
  {
    "name": "Chocolate Lindt Lindor Milk ou Swiss Classic 100 g",
    "cents": 1990,
    "category": "Doces"
  },
  {
    "name": "Refrigerante H2OH! sabores pet 1,5 L",
    "cents": 499,
    "category": "Bebidas"
  },
  {
    "name": "Cerveja Bohemia puro malte lata 350 ml",
    "cents": 249,
    "category": "Bebidas"
  },
  {
    "name": "Vinho Espumante Casa Perini moscatel branco 750 ml",
    "cents": 4699,
    "category": "Bebidas"
  },
  {
    "name": "Vinho Espumante Salton moscatel branco 750 ml",
    "cents": 2990,
    "category": "Bebidas"
  },
  {
    "name": "Vinho Salton Intenso merlot tinto 750 ml",
    "cents": 3190,
    "category": "Bebidas"
  },
  {
    "name": "Vinho Frisante Mioranza suave rosé 750 ml",
    "cents": 1990,
    "category": "Bebidas"
  },
  {
    "name": "Vinho Frances Bois Mirail Rouge tinto 750 ml",
    "cents": 3190,
    "category": "Bebidas"
  },
  {
    "name": "Vinho Chileno Tres Toros cabernet sauvignon tinto 750 ml",
    "cents": 2990,
    "category": "Bebidas"
  },
  {
    "name": "Vinho Português Terra Mãe tinto 750 ml",
    "cents": 3090,
    "category": "Bebidas"
  },
  {
    "name": "Kit enxaguante bucal Colgate Plax Total 12 500 ml + Plax 250 ml",
    "cents": 1669,
    "category": "Higiene e limpeza"
  },
  {
    "name": "Kit toalha umedecida Johnson’s c/ 48 unidades Leve 4 Pague 3",
    "cents": 3289,
    "category": "Higiene e limpeza"
  },
  {
    "name": "Lava roupas concentrado Ariel fragrâncias 1,2 L",
    "cents": 1790,
    "category": "Higiene e limpeza"
  },
  {
    "name": "Limpador Veja Gold multiuso original 500 ml com 10% de desconto",
    "cents": 299,
    "category": "Higiene e limpeza"
  },
  {
    "name": "Papel higiênico Neve folha dupla ou tripla 20/30 metros com 4 unidades",
    "cents": 699,
    "category": "Higiene e limpeza"
  },
  {
    "name": "Abobrinha italiana kg",
    "cents": 199,
    "category": "Verduras e Legumes"
  },
  {
    "name": "Alho Roxo cada 100g",
    "cents": 289,
    "category": "Verduras e Legumes"
  },
  {
    "name": "Batata doce rosada kg",
    "cents": 199,
    "category": "Verduras e Legumes"
  },
  {
    "name": "Berinjela kg",
    "cents": 389,
    "category": "Verduras e Legumes"
  },
  {
    "name": "Cebola kg",
    "cents": 449,
    "category": "Verduras e Legumes"
  },
  {
    "name": "Cenoura kg",
    "cents": 229,
    "category": "Verduras e Legumes"
  },
  {
    "name": "Mandioquinha kg",
    "cents": 699,
    "category": "Verduras e Legumes"
  },
  {
    "name": "Pepino japonês kg",
    "cents": 299,
    "category": "Verduras e Legumes"
  },
  {
    "name": "Pimentão verde kg",
    "cents": 379,
    "category": "Verduras e Legumes"
  },
  {
    "name": "Tomate carmem kg",
    "cents": 399,
    "category": "Verduras e Legumes"
  },
  {
    "name": "Tomate Grape Mel Trebeschi 180 g",
    "cents": 239,
    "category": "Verduras e Legumes"
  },
  {
    "name": "Manga tommy kg",
    "cents": 399,
    "category": "Frutas"
  },
  {
    "name": "Maracujá azedo kg",
    "cents": 599,
    "category": "Frutas"
  },
  {
    "name": "Mexerica ponkan kg",
    "cents": 289,
    "category": "Frutas"
  },
  {
    "name": "Pera williams kg",
    "cents": 399,
    "category": "Frutas"
  },
  {
    "name": "Uva branca bandeja 500 g",
    "cents": 599,
    "category": "Frutas"
  },
  {
    "name": "Uva preta bandeja 500 g",
    "cents": 649,
    "category": "Frutas"
  },
  {
    "name": "Abacate kg",
    "cents": 459,
    "category": "Frutas"
  },
  {
    "name": "Caqui fuyu kg",
    "cents": 499,
    "category": "Frutas"
  },
  {
    "name": "Goiaba vermelha kg",
    "cents": 399,
    "category": "Frutas"
  },
  {
    "name": "Laranja pera kg",
    "cents": 279,
    "category": "Frutas"
  },
  {
    "name": "Limão taiti kg",
    "cents": 199,
    "category": "Frutas"
  },
  {
    "name": "Maçã Fuji kg",
    "cents": 499,
    "category": "Frutas"
  },
  {
    "name": "Maçã Senninha pacote 1kg",
    "cents": 449,
    "category": "Frutas"
  },
  {
    "name": "Mamão papaya unid",
    "cents": 299,
    "category": "Frutas"
  },
  {
    "name": "Abacaxi pérola unid.",
    "cents": 599,
    "category": "Frutas"
  },
  {
    "name": "Tilápia inteira fresca kg",
    "cents": 1799,
    "category": "Peixe e derivados"
  },
  {
    "name": "Tambaqui de cativeiro inteiro fresco kg",
    "cents": 2179,
    "category": "Peixe e derivados"
  },
  {
    "name": "Pintado de cativeiro inteiro fresco kg",
    "cents": 2899,
    "category": "Peixe e derivados"
  },
  {
    "name": "Camarão Oceani descascado cozido congelado 400 g",
    "cents": 3999,
    "category": "Peixe e derivados"
  }
];
const search = document.querySelector("#search");
const category = document.querySelector("#category");
const count = document.querySelector("#count");
const grid = document.querySelector(".grid");
const cart = document.querySelector("#cart");
const items = document.querySelector("#items");
const money = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
const quantities = new Map();
let noticeTimer;

function filter() {
  let matches = 0;
  for (const card of grid.children) {
    const product = products[card.dataset.product];
    card.hidden = !normalize(product.name).includes(normalize(search.value))
      || Boolean(category.value && product.category !== category.value);
    matches += Number(!card.hidden);
  }
  count.textContent = matches ? matches + (matches === 1 ? " produto" : " produtos") : "Nenhum produto encontrado.";
}
function adjust(id, delta) {
  const quantity = (quantities.get(id) || 0) + delta;
  if (quantity > 0) quantities.set(id, quantity);
  else quantities.delete(id);
  renderCart();
}
function renderCart() {
  const focused = document.activeElement;
  const focusedId = focused.dataset?.id;
  const focusedDelta = focused.dataset?.delta;
  items.replaceChildren();
  let cents = 0;
  let total = 0;
  for (const [id, quantity] of quantities) {
    const product = products[id];
    const li = document.createElement("li");
    const row = document.createElement("div");
    row.className = "row";
    row.append(product.name + " × " + quantity + " · " + money.format(product.cents * quantity / 100));
    for (const delta of [-1, 1]) {
      const control = document.createElement("button");
      control.type = "button";
      control.textContent = delta < 0 ? "−" : "+";
      control.setAttribute("aria-label", (delta < 0 ? "Diminuir " : "Aumentar ") + product.name);
      control.dataset.id = id;
      control.dataset.delta = delta;
      row.append(control);
    }
    li.append(row);
    items.append(li);
    cents += quantity * product.cents;
    total += quantity;
  }
  if (!total) {
    const empty = document.createElement("li");
    empty.textContent = "Seu carrinho está vazio.";
    items.append(empty);
  }
  document.querySelector("#cart-count").textContent = "(" + total + ")";
  document.querySelector("#subtotal").value = money.format(cents / 100);
  if (focusedId !== undefined) {
    const replacement = [...items.querySelectorAll("button")].find(button =>
      button.dataset.id === focusedId && button.dataset.delta === focusedDelta);
    (replacement || items.querySelector("button") || cart.querySelector("button")).focus();
  }
}
grid.addEventListener("click", event => {
  const detail = event.target.closest("[data-details]");
  if (detail) {
    const card = detail.closest(".card");
    const flipped = card.classList.toggle("is-flipped");
    const product = products[card.dataset.product];
    detail.textContent = flipped ? "Voltar" : "Detalhes";
    detail.setAttribute("aria-label", (flipped ? "Fechar detalhes de " : "Detalhes de ") + product.name);
    detail.setAttribute("aria-expanded", String(flipped));
    for (const [selector, visible] of [[".product-front", !flipped], [".product-back", flipped]]) {
      const face = card.querySelector(selector);
      face.inert = !visible;
      face.setAttribute("aria-hidden", String(!visible));
    }
    return;
  }
  const control = event.target.closest("[data-add]");
  if (!control) return;
  const id = Number(control.dataset.add);
  adjust(id, 1);
  flyToCart(control.closest(".card"));
  const notice = document.querySelector("#notice");
  notice.textContent = products[id].name + " adicionado ao carrinho.";
  clearTimeout(noticeTimer);
  noticeTimer = setTimeout(() => { notice.textContent = ""; }, 2500);
});
items.addEventListener("click", event => {
  const control = event.target.closest("[data-delta]");
  if (control) adjust(Number(control.dataset.id), Number(control.dataset.delta));
});
document.querySelector("#open-cart").addEventListener("click", () => cart.showModal());
search.addEventListener("input", filter);
category.addEventListener("change", filter);
filter();
renderCart();

const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
const cartButton = document.querySelector("#open-cart");
const badge = document.querySelector("#cart-count");
const flights = new Set();
let pulse;
reduceMotion.addEventListener("change", () => {
  if (!reduceMotion.matches) return;
  for (const flight of flights) flight.cancel();
  pulse?.cancel();
});
function flyToCart(card) {
  if (reduceMotion.matches || flights.size >= 8) return;
  const source = card.querySelector("img");
  const from = (card.classList.contains("is-flipped") ? card : source).getBoundingClientRect();
  const destination = cartButton.getBoundingClientRect();
  const flyer = source.cloneNode();
  flyer.removeAttribute("loading");
  flyer.className = "cart-flight";
  flyer.setAttribute("aria-hidden", "true");
  const size = Math.min(88, from.width, from.height);
  const x = from.left + from.width / 2;
  const y = Math.max(12, Math.min(innerHeight - 12, from.top + from.height / 2));
  const targetX = Math.max(12, Math.min(innerWidth - 12, destination.left + destination.width / 2));
  const targetY = Math.max(12, Math.min(innerHeight - 12, destination.top + destination.height / 2));
  Object.assign(flyer.style, { width:size + "px", height:size + "px", left:(x - size / 2) + "px", top:(y - size / 2) + "px" });
  document.body.append(flyer);
  const dx = targetX - x;
  const dy = targetY - y;
  const arc = Math.min(115, innerHeight * .16);
  const flight = flyer.animate([
    { transform:"translate(0,0) scale(1)", offset:0 },
    { transform:`translate(${dx * .22}px,${dy * .18 - arc}px) rotate(-16deg) scale(.94)`, offset:.35 },
    { transform:`translate(${dx * .82}px,${dy * .75 - arc * .48}px) rotate(12deg) scale(.48)`, offset:.72 },
    { transform:`translate(${dx}px,${dy}px) scale(.09)`, opacity:0, offset:1 }
  ], { duration:650, easing:"cubic-bezier(.21,.75,.39,1)" });
  flights.add(flight);
  function clean() { flights.delete(flight); flyer.remove(); }
  flight.oncancel = clean;
  flight.onfinish = () => {
    clean();
    pulse?.cancel();
    pulse = badge.animate([
      { transform:"scale(1)" }, { transform:"scale(1.48)" },
      { transform:"scale(.86)" }, { transform:"scale(1.12)" }, { transform:"scale(1)" }
    ], { duration:410, easing:"ease-out" });
  };
}
