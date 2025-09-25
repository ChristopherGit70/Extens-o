const frases = [
  "Sai daí, vagabundo!",
  "Tu não cansa de perder tempo?",
  "Tá proibido, seu viciado!",
  "Procura o que fazer, preguiçoso!"
];

document.getElementById("frase").innerText =
  frases[Math.floor(Math.random() * frases.length)];
