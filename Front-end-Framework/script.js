document.addEventListener("DOMContentLoaded", () => {
  if (
    window.location.pathname.endsWith("index.html") ||
    window.location.pathname === "/"
  ) {
    alert("Bem-vindo à minha página inicial!");
  }

  const contactForm = document.getElementById("contact-form");

  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const name = document.getElementById("name").value;
      const email = document.getElementById("email").value;
      const message = document.getElementById("message").value;

      if (name.trim() === "" || email.trim() === "" || message.trim() === "") {
        alert("Por favor, preencha todos os campos do formulário.");
      } else {
        alert("Formulário enviado com sucesso!");
        contactForm.reset();
      }
    });
  }
});
