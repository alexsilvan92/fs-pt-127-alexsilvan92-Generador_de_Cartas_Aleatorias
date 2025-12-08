window.onload = () => {
  // Generar la primera carta al cargar la página
  generateCard();
  // Configurar eventos de botones
  document.getElementById("newCard").addEventListener("click", generateCard);
  document.getElementById("applySizeBtn").addEventListener("click", applySize);
  // Generar automáticamente cada 10 segundos
  setInterval(generateCard, 10000);
};
// Generar una carta aleatoria
function generateCard() {
  const suits = ["diamond", "heart", "spade", "club"];
  const suitSymbols = { diamond: "♦", heart: "♥", spade: "♠", club: "♣" };
  const values = [ "A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K", ];
  const randomSuit = suits[Math.floor(Math.random() * suits.length)];
  const symbol = suitSymbols[randomSuit];
  const randomValue = values[Math.floor(Math.random() * values.length)];
  // Aplicar clase de palo
  document.getElementById("card").className = "card " + randomSuit;
  // Actualizar valor central
  document.getElementById("value").textContent = randomValue;
  document.getElementById("value").className = "card-value " + randomSuit;
  // Actualizar esquinas
  const corners = card.querySelectorAll(".card-corner");
  corners.forEach((corner) => {
    corner.querySelector(".corner-suit").textContent = symbol;
    corner.querySelector(".corner-suit").className =
      "corner-suit " + randomSuit;
  });
}

// Aplicar tamaño personalizado
function applySize() {
  const width = document.getElementById("widthInput").value + "px";
  const height = document.getElementById("heightInput").value + "px";
  const card = document.getElementById("card");
  card.style.width = width;
  card.style.height = height;
}
