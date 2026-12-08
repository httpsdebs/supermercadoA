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


const reduceMotion = window.studio.motion;
const cartButton = document.querySelector("#open-cart");
const badge = document.querySelector("#cart-count");
const trail = document.querySelector("#market-trail");
const trailCtx = trail.getContext("2d");
const flights = [];
const sparks = [];
let frame = 0;
let lastTime = 0;
let spring = 0;
let springSpeed = 0;
let tilted;
let tiltPoint;
let receiptAnimation;

function resetTilt(card) {
  if (!card) return;
  for (const prop of ["--rx", "--ry", "--shine"]) card.style.removeProperty(prop);
}
grid.addEventListener("pointermove", event => {
  if (reduceMotion.matches || event.pointerType !== "mouse") return;
  const card = event.target.closest(".card");
  if (tilted !== card) resetTilt(tilted);
  tilted = card;
  tiltPoint = card && { x:event.clientX, y:event.clientY };
  requestFrame();
});
grid.addEventListener("pointerleave", () => { resetTilt(tilted); tilted = tiltPoint = undefined; });

function syncTrail() {
  if (!trailCtx) return;
  const dpr = Math.min(devicePixelRatio || 1, 1.5);
  trail.width = Math.round(innerWidth * dpr);
  trail.height = Math.round(innerHeight * dpr);
  trailCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
window.addEventListener("resize", syncTrail);
syncTrail();

function requestFrame() {
  if (!frame && !document.hidden && !reduceMotion.matches) frame = requestAnimationFrame(tick);
}
function stopMotion() {
  if (frame) cancelAnimationFrame(frame);
  frame = lastTime = spring = springSpeed = 0;
  flights.splice(0).forEach(flight => flight.image.remove());
  sparks.length = 0;
  badge.style.transform = "";
  resetTilt(tilted);
  tilted = tiltPoint = undefined;
  trailCtx?.clearRect(0, 0, innerWidth, innerHeight);
  receiptAnimation?.cancel();
}
document.addEventListener("visibilitychange", () => { if (document.hidden) stopMotion(); });
reduceMotion.addEventListener("change", () => { if (reduceMotion.matches) stopMotion(); });
function tick(now) {
  frame = 0;
  if (document.hidden || reduceMotion.matches) return;
  const dt = lastTime ? Math.min(.034, (now - lastTime) / 1000) : 1 / 60;
  lastTime = now;
  if (tilted && tiltPoint) {
    const rect = tilted.getBoundingClientRect();
    const x = (tiltPoint.x - rect.left) / rect.width - .5;
    const y = (tiltPoint.y - rect.top) / rect.height - .5;
    tilted.style.setProperty("--rx", (-y * 11).toFixed(2) + "deg");
    tilted.style.setProperty("--ry", (x * 15).toFixed(2) + "deg");
    tilted.style.setProperty("--px", (x + .5) * 100 + "%");
    tilted.style.setProperty("--py", (y + .5) * 100 + "%");
    tilted.style.setProperty("--shine", ".65");
    tiltPoint = undefined;
  }
  for (let i = flights.length - 1; i >= 0; i--) {
    const f = flights[i];
    const t = Math.min(1, Math.max(0, (now - f.start) / 640));
    const x = f.x + f.dx * t;
    const y = f.y + f.dy * t - f.arc * 4 * t * (1 - t);
    f.image.style.transform = `translate3d(${x}px,${y}px,0) rotate(${t * 37}deg) scale(${1 - .91 * t})`;
    if (trailCtx && sparks.length < 100) sparks.push({ x,y,vx:(Math.random() - .5) * 110,vy:-32-Math.random()*55,life:.34 });
    if (t < 1) continue;
    f.image.remove();
    flights.splice(i, 1);
    springSpeed += 8.8;
  }
  trailCtx?.clearRect(0, 0, innerWidth, innerHeight);
  for (let i = sparks.length - 1; i >= 0; i--) {
    const spark = sparks[i];
    spark.life -= dt;
    if (spark.life <= 0) { sparks.splice(i, 1); continue; }
    spark.x += spark.vx * dt;
    spark.y += spark.vy * dt;
    spark.vy += 220 * dt;
    trailCtx.globalAlpha = spark.life / .34;
    trailCtx.fillStyle = i % 2 ? "#ea580c" : "#547f4a";
    trailCtx.fillRect(spark.x, spark.y, 3, 3);
  }
  if (trailCtx) trailCtx.globalAlpha = 1;
  springSpeed += (-135 * spring - 14 * springSpeed) * dt;
  spring += springSpeed * dt;
  badge.style.transform = `scale(${1 + Math.max(-.15,Math.min(.65,spring))})`;
  if (flights.length || sparks.length || Math.abs(spring) + Math.abs(springSpeed) > .012) requestFrame();
  else { lastTime = spring = springSpeed = 0; badge.style.transform = ""; }
}
function flyToCart(card,button) {
  if (reduceMotion.matches || document.hidden || flights.length >= 8) return;
  const source = card.querySelector("img");
  const actual=(card.classList.contains("is-flipped")?card:source).getBoundingClientRect();
  const origin=button&&(!actual.width||actual.bottom<0||actual.top>innerHeight)?button.getBoundingClientRect():actual;
  const end = cartButton.getBoundingClientRect();
  const size = Math.min(82,origin.width,origin.height);
  const x = origin.left + origin.width / 2;
  const y = Math.max(14, Math.min(innerHeight - 14, origin.top + origin.height / 2));
  const image = source.cloneNode();
  image.removeAttribute("loading");
  image.className = "cart-flight";
  image.setAttribute("aria-hidden","true");
  Object.assign(image.style, { left:-size / 2 + "px", top:-size / 2 + "px", width:size + "px", height:size + "px", transform:`translate(${x}px,${y}px)` });
  document.body.append(image);
  flights.push({ image,x,y,dx:end.left + end.width / 2 - x,dy:end.top + end.height / 2 - y,arc:Math.min(90,innerHeight * .16),start:performance.now() });
  requestFrame();
}

const ingredients = [
  [[/^Tomate carmem/i,.15],[/^Cebola/i,.07],[/^Limão taiti/i,.06]],
  [[/^Coxinha da asa/i,.24],[/^Arroz branco/i,.11]]
].map(recipe => recipe.map(([name, amount]) => ({ id:products.findIndex(product => name.test(product.name)), amount })));
const recipe = document.querySelector("#recipe");
const servings = document.querySelector("#servings");
const recipeTotal = document.querySelector("#recipe-total");
function combo() {
  const count = Math.max(1, Math.min(24, Math.floor(Number(servings.value)) || 1));
  return ingredients[Number(recipe.value) || 0].filter(item => item.id !== -1).map(item => {
    const packageSize = /^Arroz branco/i.test(products[item.id].name) ? 5 : 1;
    return { id:item.id, quantity:Math.ceil(item.amount * count / packageSize) };
  });
}
function updateEstimate() {
  const estimate = combo().reduce((sum,item) => sum + products[item.id].cents * item.quantity, 0);
  recipeTotal.value = "Estimativa por unidades do encarte: " + money.format(estimate / 100);
}
recipe.addEventListener("change", updateEstimate);
servings.addEventListener("input", updateEstimate);
document.querySelector("#add-combo").addEventListener("click", () => {
  for (const { id, quantity } of combo()) quantities.set(id, (quantities.get(id) || 0) + quantity);
  renderCart();
  document.querySelector("#checkout-status").textContent = "Combo adicionado.";
  window.studio.play(4);
});
document.querySelector("#checkout").addEventListener("click", () => {
  const status = document.querySelector("#checkout-status");
  if (!quantities.size) { status.textContent = "Adicione uma oferta antes de finalizar."; return; }
  const receipt = document.querySelector("#receipt");
  const lines = [];
  for (const [id, count] of quantities) lines.push(count + " × " + products[id].name + "  " + money.format(count * products[id].cents / 100));
  document.querySelector("#receipt-body").textContent = lines.join("\n") + "\n\nTOTAL  " + document.querySelector("#subtotal").value + "\nSem valor fiscal · nenhuma cobrança";
  receipt.hidden = false;
  document.querySelector("#new-purchase").focus({preventScroll:true});
  receipt.scrollIntoView({behavior:reduceMotion.matches?"instant":"smooth",block:"nearest"});
  receiptAnimation?.cancel();
  if (!reduceMotion.matches) receiptAnimation = receipt.animate([
    {clipPath:"inset(0 0 100% 0)",translate:"0 -12px"},
    {clipPath:"inset(0)",translate:"0 0"}
  ], { duration:560,easing:"steps(12,end)" });
  status.textContent = "Cupom demonstrativo emitido.";
  window.studio.play(7);
});
updateEstimate();

const grill = document.querySelector("#grill-kit");
let kitPulse=0;
grill.addEventListener("click",()=>{
  const batch=++kitPulse;
  [0,9,40,56].forEach((id,i)=>{
    quantities.set(id,(quantities.get(id)||0)+1);
    const card=grid.querySelector('[data-product="'+id+'"]');
    if(!reduceMotion.matches&&card)window.setTimeout(()=>{
      if(batch===kitPulse&&!document.hidden&&!cart.open){flyToCart(card,grill);window.studio.play(i*2);}
    },i*135);
  });
  renderCart();
  const notice=document.querySelector("#notice");
  notice.textContent="Kit Churrasco adicionado. Quatro unidades no carrinho.";
  clearTimeout(noticeTimer);
  noticeTimer=setTimeout(()=>{notice.textContent="";},2500);
});
document.querySelector("#new-purchase").addEventListener("click",()=>{
  kitPulse++;
  stopMotion();
  quantities.clear();
  document.querySelector("#receipt").hidden=true;
  document.querySelector("#receipt-body").textContent="";
  document.querySelector("#checkout-status").textContent="Carrinho pronto para uma nova compra.";
  renderCart();
  cart.close();
  document.querySelector("#open-cart").focus();
});
