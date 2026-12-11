/* Menu para o celular */
const botaoMenu = document.querySelector(".alternar-menu");
const menu = document.querySelector(".menu");

function fecharMenu() {
  menu.classList.remove("aberto");
  botaoMenu.setAttribute("aria-expanded", "false");
  botaoMenu.setAttribute("aria-label", "Abrir menu");
}

botaoMenu.addEventListener("click", () => {
  const aberto = menu.classList.toggle("aberto");
  botaoMenu.setAttribute("aria-expanded", aberto);
  botaoMenu.setAttribute("aria-label", aberto ? "Fechar menu" : "Abrir menu");
});

/* Fecha ao clicar em um link */
menu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", fecharMenu);
});

/* Fecha ao apertar Esc */
document.addEventListener("keydown", (evento) => {
  if (evento.key === "Escape") fecharMenu();
});

/* Barra de acessibilidade (A+, A- e alto contraste) */
const html = document.documentElement; // a tag <html>, onde o tamanho da fonte e a classe de contraste são aplicados
const botaoMais = document.querySelector("#fonte-mais");
const botaoMenos = document.querySelector("#fonte-menos");
const botaoContraste = document.querySelector("#alto-contraste");

const NIVEL_MIN = -2;
const NIVEL_MAX = 4;

/* Le o que foi salvo antes, assim a escolha continua nas 3 páginas (try catch porque o navegador pode bloquear) */
let nivel = 0;
let contraste = false;
try {
  nivel = Number(localStorage.getItem("vittalis-fonte")) || 0;
  contraste = localStorage.getItem("vittalis-contraste") === "true";
} catch {}

function aplicarFonte() {
  html.style.fontSize = 100 + nivel * 12.5 + "%"; // cada clique muda 12,5%
  botaoMais.disabled = nivel >= NIVEL_MAX; // desativa no limite
  botaoMenos.disabled = nivel <= NIVEL_MIN;
  try { localStorage.setItem("vittalis-fonte", nivel); } catch {}
}

function aplicarContraste() {
  html.classList.toggle("alto-contraste", contraste);
  botaoContraste.setAttribute("aria-pressed", contraste);
  try { localStorage.setItem("vittalis-contraste", contraste); } catch {}
}

botaoMais.addEventListener("click", () => {
  nivel++;
  aplicarFonte();
});

botaoMenos.addEventListener("click", () => {
  nivel--;
  aplicarFonte();
});

botaoContraste.addEventListener("click", () => {
  contraste = !contraste;
  aplicarContraste();
});

aplicarFonte();
aplicarContraste();

/* Configurar para o ano do rodapé estar sempre atualizado */
document.querySelector("#ano").textContent = new Date().getFullYear();

const formulario = document.querySelector("#contato form");

/* O formulário só existe na página contato.html, nas outras o código abaixo é ignorado */
if (formulario) {
  formulario.addEventListener("submit", (evento) => {
    evento.preventDefault(); // Impede a página de recarregar

    const nome = formulario.nome.value;
    const aviso = document.createElement("p");
    aviso.className = "mensagem-enviada";
    aviso.setAttribute("role", "status");
    aviso.textContent = `Obrigado, ${nome}! Entraremos em contato em breve.`;

    formulario.replaceWith(aviso);
  });
}