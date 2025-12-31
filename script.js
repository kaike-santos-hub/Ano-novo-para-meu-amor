const textoCompleto = `
Te vejo como a brisa de um vento as 5 da tarde.
Tão leve e sutil é como se nenhum calor ou frio pudesse quebrar aquela brisa.
Ao mesmo tempo quando vejo uma foto sua vejo um pôr do sol. 
Radiante. 
Majestoso e muito lindo.
Como se transparecesse uma paz absoluta ao ver o sol se abaixar.
Quando escutei sua voz. 
parecia uma melodia bela, tal qual uma música do Tim Bernardes.
Saber dos seus gostos principalmente musicais me anima muito.
E me alegra ainda mais saber que é tão parecido com o meu.
O que só me cria a 
ideia de que você é maravilhosa,
quanto mais eu te conheço e mais eu converso mais me dá vontade de querer te agradar e 
fazer você feliz.
passar horas e horas conversando com você é como se eu fizesse 
carinho no meu cérebro é totalmente 
reconfortante,
ler cada mensagem sua é uma dose de felicidade inexplicável.
não conseguiria ver um jeito de te machucar, nem penso em cometer tal ato.
sei que pode parecer repentino, mas você me cativou 
tanto que meu lado emocionado só quer que seja você.
É tão maravilhoso eu acordar e automaticamente pensar em você,
ler que você 
me deu um bom dia ja faz ele melhorar em 300%,
saber que você me  responde sempre que possivel 
e até rapido e nunca sendo grossa
ou seca é tão fantastico serio.
Enfiim saiba sempre que estarei contigo caso queira conversar.
Jogar ou só fazer uma call, esperoo que eu esteja no seu 2026 meu bem
e em todos os anos seguintes S2
`;

function quebrarEmLinhas(texto) {
  return texto
    .split("\n")
    .map(l => l.trim())
    .filter(l => l.length > 0);
}

function criarPaginas(linhas, linhasPorPagina = 8) {
  const paginas = [];
  for (let i = 0; i < linhas.length; i += linhasPorPagina) {
    paginas.push(
      linhas.slice(i, i + linhasPorPagina).join("<br>")
    );
  }
  return paginas;
}

const linhas = quebrarEmLinhas(textoCompleto);

const paginas = [
  "Minha sensação com você",
  ...criarPaginas(linhas)
];

let atual = 0;

const intro = document.getElementById("intro");
const comecar = document.getElementById("comecar");
const container = document.getElementById("container");
const pagina = document.getElementById("pagina");
const voltar = document.getElementById("voltar");
const avancar = document.getElementById("avancar");
const temaBtn = document.getElementById("tema");
const musicaBtn = document.getElementById("musica");
const topo = document.getElementById("topo");
const audio = document.getElementById("audio");

pagina.innerHTML = paginas[0];
pagina.classList.add("capa");
voltar.style.display = "none";

comecar.onclick = () => {
  intro.style.opacity = "0";
  setTimeout(() => {
    intro.style.display = "none";
    container.classList.remove("oculto");
    topo.classList.remove("oculto");
  }, 1000);
};

function atualizarPagina() {
  pagina.style.animation = "none";
  pagina.offsetHeight;
  pagina.style.animation = "virar 0.6s ease";

  pagina.innerHTML = paginas[atual];
  pagina.classList.toggle("capa", atual === 0);

  voltar.style.display = atual === 0 ? "none" : "block";
  avancar.style.display = atual === paginas.length - 1 ? "none" : "block";
}

avancar.onclick = () => {
  if (atual < paginas.length - 1) {
    atual++;
    atualizarPagina();
  }
};

voltar.onclick = () => {
  if (atual > 0) {
    atual--;
    atualizarPagina();
  }
};

temaBtn.onclick = () => {
  document.body.classList.toggle("tema-escuro");
  document.body.classList.toggle("tema-claro");
};

musicaBtn.onclick = () => {
  audio.paused ? audio.play() : audio.pause();
};
document.body.style.touchAction = "manipulation";
