// Duração de cada serviço, em minutos.
// Mantenha igual aos cards da seção "Escolha seu ritual".
const DURACAO_MIN = {
  "Corte masculino": 45,
  "Barba premium": 30,
  "Corte + barba": 75,
};

// Funcionamento da demonstração: [abre, fecha] em horas.
// Chave = dia da semana (0 = domingo ... 6 = sábado); dia ausente = fechado.
// Mantenha igual à seção "Horários ilustrativos".
const FUNCIONAMENTO = {
  2: [10, 20], // terça
  3: [10, 20], // quarta
  4: [10, 20], // quinta
  5: [10, 20], // sexta
  6: [9, 18], // sábado
};

const modal = document.querySelector("#booking"),
  form = document.querySelector("#book-form"),
  result = document.querySelector("#confirmation");
const localDate = new Date();
localDate.setMinutes(localDate.getMinutes() - localDate.getTimezoneOffset());
form.elements.date.min = localDate.toISOString().slice(0, 10);
document.querySelectorAll("[data-book]").forEach((btn) =>
  btn.addEventListener("click", () => {
    form.reset();
    result.hidden = true;
    if (btn.dataset.book) form.elements.service.value = btn.dataset.book;
    modal.showModal();
  }),
);
modal.querySelector(".close").addEventListener("click", () => modal.close());
modal.addEventListener("click", (e) => {
  // O padding do <dialog> também faz e.target === modal, então além do alvo
  // conferimos se o clique foi fora da caixa (no fundo escurecido).
  const caixa = modal.getBoundingClientRect();
  const fora =
    e.clientX < caixa.left ||
    e.clientX > caixa.right ||
    e.clientY < caixa.top ||
    e.clientY > caixa.bottom;
  if (e.target === modal && fora) modal.close();
});
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const data = new FormData(form);
  const date = data.get("date");
  const day = new Date(date + "T12:00:00").getDay();
  const funcionamento = FUNCIONAMENTO[day];
  if (!funcionamento) {
    result.hidden = false;
    result.textContent =
      "Escolha uma data de terça a sábado para a demonstração.";
    return;
  }
  const [abre, fecha] = funcionamento;
  const [hora, minuto] = data.get("time").split(":").map(Number);
  const duracao = DURACAO_MIN[data.get("service")];
  const inicio = hora * 60 + minuto;
  if (inicio < abre * 60) {
    result.hidden = false;
    result.textContent =
      "Neste dia a barbearia abre às " +
      abre +
      "h. Escolha um horário mais tarde.";
    return;
  }
  if (inicio + duracao > fecha * 60) {
    result.hidden = false;
    result.textContent =
      "Este serviço leva " +
      duracao +
      " min e neste dia a barbearia fecha às " +
      fecha +
      "h. Escolha um horário mais cedo.";
    return;
  }
  result.hidden = false;
  result.textContent =
    "Simulação concluída! " +
    data.get("service") +
    " — " +
    date.split("-").reverse().join("/") +
    " às " +
    data.get("time") +
    ". Nenhum horário real foi reservado.";
});
