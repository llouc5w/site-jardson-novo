// Envia o formulário de contato como mensagem pronta no WhatsApp
document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("form-contato");
  const numeroWhatsApp = "558391596566";

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      const nome = document.getElementById("nome").value.trim();
      const telefone = document.getElementById("telefone").value.trim();
      const unidade = document.getElementById("unidade").value;
      const mensagem = document.getElementById("mensagem").value.trim();

      if (!nome || !telefone || !mensagem) {
        form.reportValidity();
        return;
      }

      const texto =
        `Olá! Meu nome é ${nome}.\n` +
        `Telefone: ${telefone}\n` +
        `Unidade de interesse: ${unidade}\n` +
        `Mensagem: ${mensagem}`;

      const link = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(texto)}`;
      window.open(link, "_blank");
    });
  }

  // Fecha o menu mobile automaticamente ao clicar em um link
  const navLinks = document.querySelectorAll(".navbar-nav .nav-link, .dropdown-item");
  const navbarCollapse = document.getElementById("navbarNavDropdown");
  navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      if (navbarCollapse.classList.contains("show")) {
        new bootstrap.Collapse(navbarCollapse).hide();
      }
    });
  });
});