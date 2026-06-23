// On attend que tout le DOM soit chargé avant d'exécuter le code
document.addEventListener("DOMContentLoaded", function () {

  // 1. Sélectionner les éléments du DOM
  const colorBox       = document.getElementById("color-box");
  const changeColorBtn = document.getElementById("change-color-btn");

  // 2. Fonction qui génère une couleur hexadécimale aléatoire
  function getRandomColor() {
    const letters = "0123456789ABCDEF";
    let color = "#";

    for (let i = 0; i < 6; i++) {
      // Choisir un caractère aléatoire parmi les 16 possibles
      color += letters[Math.floor(Math.random() * 16)];
    }

    return color; // exemple : "#A3F2C1"
  }

  // 3. Écouter le clic sur le bouton
  changeColorBtn.addEventListener("click", function () {
    const newColor = getRandomColor();

    // Changer la couleur d'arrière-plan de la boîte
    colorBox.style.backgroundColor = newColor;
  });

});
