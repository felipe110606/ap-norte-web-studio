const items = [
  {
    id: 1,
    cat: "burger",
    name: "Brasa Clássico",
    desc: "Smash de 100 g, cheddar, picles, cebola e molho da casa.",
    price: 24.9,
  },
  {
    id: 2,
    cat: "burger",
    name: "Duplo 011",
    desc: "Dois smashes, queijo duplo, bacon crocante e molho especial.",
    price: 34.9,
  },
  {
    id: 3,
    cat: "burger",
    name: "Brasa Bacon",
    desc: "Smash, cheddar, bacon, cebola caramelizada e maionese.",
    price: 31.9,
  },
  {
    id: 4,
    cat: "side",
    name: "Fritas da Casa",
    desc: "Porção de batatas sequinhas com sal e tempero especial.",
    price: 15.9,
  },
  {
    id: 5,
    cat: "side",
    name: "Fritas com Cheddar",
    desc: "Batatas crocantes cobertas de cheddar e bacon.",
    price: 23.9,
  },
  {
    id: 6,
    cat: "drink",
    name: "Refrigerante",
    desc: "Lata de 350 ml — sabor à escolha.",
    price: 6.9,
  },
];
const currency = (n) =>
    n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" }),
  cart = new Map(),
  menu = document.querySelector("#menu"),
  dialog = document.querySelector("#cart"),
  count = document.querySelector("#count"),
  total = document.querySelector("#total"),
  cartItems = document.querySelector("#cart-items"),
  checkout = document.querySelector("#checkout"),
  result = document.querySelector("#order-result"),
  toast = document.querySelector("#toast");
let timer;
function renderMenu(filter = "all") {
  menu.innerHTML = items
    .filter((item) => filter === "all" || item.cat === filter)
    .map(
      (item) =>
        '<article class="product"><span class="category">' +
        { burger: "Smash burger", side: "Acompanhamento", drink: "Bebida" }[
          item.cat
        ] +
        "</span><h3>" +
        item.name +
        "</h3><p>" +
        item.desc +
        '</p><div class="bottom"><span class="price">' +
        currency(item.price) +
        '</span><button class="add" data-add="' +
        item.id +
        '" aria-label="Adicionar ' +
        item.name +
        '">Adicionar +</button></div></article>',
    )
    .join("");
}
function renderCart() {
  let sum = 0,
    n = 0;
  cartItems.innerHTML = "";
  for (const [id, qty] of cart) {
    let item = items.find((x) => x.id === id);
    sum += item.price * qty;
    n += qty;
    cartItems.insertAdjacentHTML(
      "beforeend",
      '<div class="cart-line"><div><strong>' +
        item.name +
        "</strong><small>" +
        currency(item.price * qty) +
        '</small></div><div class="qty"><button data-adjust="' +
        id +
        '" data-delta="-1" aria-label="Diminuir ' +
        item.name +
        '">−</button><span>' +
        qty +
        '</span><button data-adjust="' +
        id +
        '" data-delta="1" aria-label="Aumentar ' +
        item.name +
        '">+</button></div></div>',
    );
  }
  if (!n) cartItems.textContent = "Sua sacola está vazia.";
  count.textContent = n;
  total.textContent = currency(sum);
  checkout.disabled = !n;
  result.hidden = true;
}
function adjust(id, delta) {
  let qty = (cart.get(id) || 0) + delta;
  if (qty <= 0) cart.delete(id);
  else cart.set(id, qty);
  renderCart();
}
document.querySelector(".filters").addEventListener("click", (e) => {
  const b = e.target.closest("[data-filter]");
  if (!b) return;
  document
    .querySelectorAll("[data-filter]")
    .forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
  renderMenu(b.dataset.filter);
});
menu.addEventListener("click", (e) => {
  const b = e.target.closest("[data-add]");
  if (!b) return;
  const id = Number(b.dataset.add);
  adjust(id, 1);
  toast.textContent =
    items.find((x) => x.id === id).name + " adicionado à sacola!";
  toast.hidden = false;
  clearTimeout(timer);
  timer = setTimeout(() => (toast.hidden = true), 2300);
});
cartItems.addEventListener("click", (e) => {
  const b = e.target.closest("[data-adjust]");
  if (b) adjust(Number(b.dataset.adjust), Number(b.dataset.delta));
});
document
  .querySelector("#cart-open")
  .addEventListener("click", () => dialog.showModal());
document
  .querySelector("#close")
  .addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (e) => {
  // O padding do <dialog> também faz e.target === dialog, então além do alvo
  // conferimos se o clique foi fora da caixa (no fundo escurecido).
  const caixa = dialog.getBoundingClientRect();
  const fora =
    e.clientX < caixa.left ||
    e.clientX > caixa.right ||
    e.clientY < caixa.top ||
    e.clientY > caixa.bottom;
  if (e.target === dialog && fora) dialog.close();
});
document.querySelector("#order").addEventListener("submit", (e) => {
  e.preventDefault();
  if (!cart.size) return;
  const mode = new FormData(e.target).get("mode");
  result.textContent =
    "Pedido simulado com sucesso! " +
    mode +
    " • " +
    total.textContent +
    ". Nenhuma compra ou entrega foi realizada.";
  result.hidden = false;
});
renderMenu();
renderCart();
