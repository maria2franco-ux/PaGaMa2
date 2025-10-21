// ==================== VARIÁVEIS E ELEMENTOS ====================

const palavras = ["PROGRAMACAO", "JAVASCRIPT", "FORCA", "HTML", "CSS", "COMPUTADOR", "DESENVOLVEDOR"];
const maxErros = 6;
let palavra = "";
let palavraOculta = [];
let erros = 0;
let letrasUsadas = new Set();

const wordDiv = document.getElementById("word");
const lettersDiv = document.getElementById("letters");
const messageDiv = document.getElementById("message");
const guessInput = document.getElementById("guessInput");
const guessButton = document.getElementById("guessButton");

// ==================== FUNÇÕES PRINCIPAIS ====================

function escolherPalavra() {
  return palavras[Math.floor(Math.random() * palavras.length)];
}

function resetarPartida() {
  palavra = escolherPalavra();
  palavraOculta = Array(palavra.length).fill("_");
  erros = 0;
  letrasUsadas.clear();
  messageDiv.textContent = "";
  lettersDiv.innerHTML = "";
  guessInput.value = "";
  guessInput.disabled = false;
  guessButton.disabled = false;
  atualizarPalavra();
  criarTeclado();
  esconderCorpo();
}

function atualizarPalavra() {
  wordDiv.textContent = palavraOculta.join(" ");
}

function criarTeclado() {
  const letras = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  for (let letra of letras) {
    const button = document.createElement("button");
    button.textContent = letra;
    button.addEventListener("click", () => {
      if (letrasUsadas.has(letra)) return;
      letrasUsadas.add(letra);
      button.disabled = true;
      checarLetra(letra);
    });
    lettersDiv.appendChild(button);
  }
}

function mostrarParteCorpo() {
  const partes = ["head","body","leftArm","rightArm","leftLeg","rightLeg"];
  if (erros <= partes.length) {
    document.getElementById(partes[erros - 1]).style.display = "block";
  }
}

function esconderCorpo() {
  ["head","body","leftArm","rightArm","leftLeg","rightLeg"].forEach(id => {
    document.getElementById(id).style.display = "none";
  });
}

function checarLetra(letra) {
  if (palavra.includes(letra)) {
    for (let i = 0; i < palavra.length; i++) {
      if (palavra[i] === letra) palavraOculta[i] = letra;
    }
    atualizarPalavra();

    if (!palavraOculta.includes("_")) {
      messageDiv.textContent = "🎉 Parabéns! Você ganhou!";
      desabilitarTudo();
      setTimeout(resetarPartida, 3000);
    }
  } else {
    erros++;
    mostrarParteCorpo();
    if (erros >= maxErros) perdeu();
  }
}

function tentarPalavra() {
  const tentativa = guessInput.value.trim().toUpperCase();
  if (!tentativa) return;
  if (tentativa === palavra) {
    palavraOculta = palavra.split("");
    atualizarPalavra();
    messageDiv.textContent = "Acertou a palavra inteira!";
    desabilitarTudo();
    setTimeout(resetarPartida, 3000);
  } else {
    erros++;
    guessInput.value = "";
    mostrarParteCorpo();
    if (erros >= maxErros) perdeu();
  }
}

function perdeu() {
  messageDiv.textContent = `Você perdeu! A palavra era: ${palavra}`;
  desabilitarTudo();
  setTimeout(resetarPartida, 3000);
}

function desabilitarTudo() {
  lettersDiv.querySelectorAll("button").forEach(btn => btn.disabled = true);
  guessButton.disabled = true;
  guessInput.disabled = true;
}

// ==================== EVENTOS ====================

guessButton.addEventListener("click", tentarPalavra);
guessInput.addEventListener("keypress", e => {
  if (e.key === "Enter") tentarPalavra();
});

// ==================== INICIALIZAÇÃO ====================

resetarPartida();
