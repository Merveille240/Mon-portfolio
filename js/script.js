// Vérifie que la page est bien chargée
document.addEventListener("DOMContentLoaded", function () {

    // Sélection des boutons de la page d'accueil
    const buttons = document.querySelectorAll(".btn");

    buttons.forEach(button => {
        button.addEventListener("click", () => {
            button.classList.add("clicked");

            setTimeout(() => {
                button.classList.remove("clicked");
            }, 300);
        });
    });

});
// Validation du formulaire de contact avec redirection
const form = document.getElementById("contactForm");

if (form) {
    form.addEventListener("submit", function(e) {
        e.preventDefault(); // empêche l'envoi automatique

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();

        if (name === "" || email === "" || message === "") {
            alert("Veuillez remplir tous les champs !");
            return;
        }

        // Redirection vers la page merci
        window.location.href = "merci.html";
    });
}
