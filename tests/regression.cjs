"use strict";

// Testa os scripts reais em um DOM simulado, sem dependências externas.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const root = path.resolve(__dirname, "..");

function setup(script) {
  const nodes = new Map();
  function get(selector) {
    if (!nodes.has(selector)) {
      nodes.set(selector, {
        handlers: {}, textContent: "", innerHTML: "", hidden: false,
        open: false, dataset: {}, elements: { date: {} },
        addEventListener(type, fn) { this.handlers[type] = fn; },
        setAttribute() {}, reset() {},
        showModal() { this.open = true; },
        close() { this.open = false; },
        getBoundingClientRect() { return { left: 10, top: 20, right: 310, bottom: 420 }; },
        insertAdjacentHTML(_, html) { this.innerHTML += html; },
        querySelector: get
      });
    }
    return nodes.get(selector);
  }
  const context = {
    document: { querySelector: get, querySelectorAll: () => [] },
    FormData: class {
      constructor(form) { this.data = form.data; }
      get(key) { return this.data[key]; }
    },
    setTimeout: () => 1, clearTimeout() {}
  };
  vm.runInNewContext(fs.readFileSync(path.join(root, script), "utf8"), context);
  return get;
}

function testDialog(dialog) {
  const cases = [
    [dialog, 10, 20, true], [dialog, 15, 25, true],
    [dialog, 310, 420, true], [dialog, 9, 25, false],
    [dialog, 311, 30, false], [dialog, 15, 19, false],
    [dialog, 15, 421, false], [{}, 0, 0, true]
  ];
  for (const [target, clientX, clientY, expected] of cases) {
    dialog.showModal();
    dialog.handlers.click({ target, clientX, clientY });
    assert.equal(dialog.open, expected, "Comportamento do modal");
  }
}

const barber = setup("demos/barbearia/script.js");
const booking = barber("#book-form");
let cases = 0;
for (let offset = 0; offset < 14; offset++) {
  const date = new Date(Date.UTC(2040, 0, 1 + offset));
  const day = date.getUTCDay();
  for (const [service, duration] of [
    ["Corte masculino", 45], ["Barba premium", 30], ["Corte + barba", 75]
  ]) {
    for (const time of ["10:00", "11:00", "14:00", "15:30", "17:00"]) {
      const [hour, minute] = time.split(":").map(Number);
      const expected = day >= 2 && day <= 6 &&
        hour * 60 + minute + duration <= (day === 6 ? 18 : 20) * 60;
      booking.data = { date: date.toISOString().slice(0, 10), service, time };
      booking.handlers.submit({ preventDefault() {} });
      assert.equal(barber("#confirmation").textContent.startsWith("Simulação concluída!"),
        expected, JSON.stringify(booking.data));
      cases++;
    }
  }
}
testDialog(barber("#booking"));
console.log(`Barbearia: ${cases} agendamentos e 8 cliques OK.`);

const burger = setup("demos/hamburgueria/script.js");
testDialog(burger("#cart"));
assert.equal(burger("#checkout").disabled, true);
for (const [filter, count] of [["burger", 3], ["side", 2], ["drink", 1], ["all", 6]]) {
  burger(".filters").handlers.click({ target: { closest: () => ({ dataset: { filter } }) } });
  assert.equal((burger("#menu").innerHTML.match(/class="product"/g) || []).length, count);
}
function add(id) {
  burger("#menu").handlers.click({ target: { closest: () => ({ dataset: { add: String(id) } }) } });
}
function adjust(id, delta) {
  burger("#cart-items").handlers.click({ target: { closest: () => ({ dataset: { adjust: String(id), delta: String(delta) } }) } });
}
add(1); add(6);
assert.equal(burger("#count").textContent, 2);
assert.match(burger("#total").textContent, /31,80/);
adjust(1, 1);
assert.match(burger("#total").textContent, /56,70/);
adjust(1, -1);
assert.match(burger("#total").textContent, /31,80/);
burger("#order").handlers.submit({ target: { data: { mode: "Retirada" } }, preventDefault() {} });
assert.match(burger("#order-result").textContent, /Pedido simulado com sucesso/);
adjust(1, -1); adjust(6, -1);
assert.equal(burger("#checkout").disabled, true);
console.log("Hamburgueria: 8 cliques, 4 filtros, quantidades, totais e pedido OK.");
