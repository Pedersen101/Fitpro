// Finn alle "Start trening"-knapper
let knapper = document.querySelectorAll("div button");

// Gjør noe når hver knapp klikkes
knapper.forEach(function(knapp) {
  knapp.addEventListener("click", function() {
    alert("Trening startet! 💪");
  });
});