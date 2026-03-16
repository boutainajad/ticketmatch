const matchs = [
    { id: 1, equipe1: "FC VOID", equipe2: "Raja Club",
      date: "15/03/2025", heure: "20:00", stade: "Stade Mohammed V",
      prix: { tribune: 200, virage: 100, pelouse: 50 } },
    { id: 2, equipe1: "FC VOID", equipe2: "Wydad AC",
      date: "22/03/2025", heure: "18:00", stade: "Stade Mohammed V",
      prix: { tribune: 250, virage: 120, pelouse: 60 } },
    { id: 3, equipe1: "FC VOID", equipe2: "AS FAR",
      date: "05/04/2025", heure: "21:00", stade: "Stade Mohammed V",
      prix: { tribune: 300, virage: 150, pelouse: 80 } }
];  
const section = document.querySelector(".prochain-match");
section.innerHTML = "";

matchs.forEach(function(match) {
  const carte = document.createElement("div");
carte.className = "carte-match";
carte.innerHTML =
    "<h3>" + match.equipe1 + " vs " + match.equipe2 + "</h3>" +
    "<p>" + match.date + " à " + match.heure + "</p>" +
    "<p> " + match.stade + "</p>" +
    "<p>Prix :</p>" +
    "<ul>" +
        "<li>Tribune : " + match.prix.tribune + " MAD</li>" +
        "<li>Virage : "  + match.prix.virage  + " MAD</li>" +
        "<li>Pelouse : " + match.prix.pelouse + " MAD</li>" +
    "</ul>";
    section.appendChild(carte);
});
const btnReserver = document.createElement("button");
btnReserver.textContent = "Reserver";

btnReserver.addEventListener("click", function() {

  const formulaire = document.querySelector("form");
  formulaire.scrollIntoView({ behavior: "smooth" });

  const selectMatch = document.querySelector("select");
  selectMatch.value = match.id;

});

carte.appendChild(btnReserver);
let nombreReservations = 0;