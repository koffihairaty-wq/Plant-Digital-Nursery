// Sélectionner le formulaire
const formulaire = document.querySelector("#formulaire-inscription");
if (formulaire) {
    formulaire.addEventListener("submit", function(event) {
        event.preventDefault();
        const nom = document.querySelector("#nom").value;
        const message = document.querySelector("#message-confirmation");
         message.textContent = "Merci " + nom +
          " ! Bienvenue dans l'aventure Plant Digital Nursery.";
          formulaire.reset();
        });
}
