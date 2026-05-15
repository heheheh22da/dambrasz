
function openWhatsApp(type) {

  const base = "https://wa.me/5545998257629?text=";

  const messages = {
    simples: "Olá! Quero um site Starter de 150 reais.",
    completo: "Olá! Quero um site Business de 350 reais.",
    saas: "Olá! Quero um sistema SaaS completo de 650 reais."
  };

  const msg = encodeURIComponent(messages[type] || "Olá! Quero um orçamento.");

  window.open(base + msg, "_blank");
}

document.querySelectorAll(".card").forEach(card => {

  card.addEventListener("mouseenter", () => {
    card.style.transform = "translateY(-10px)";
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "translateY(0)";
  });

});


document.querySelectorAll('a[href^="#"]').forEach(link => {

  link.addEventListener("click", (e) => {
    e.preventDefault();

    const target = document.querySelector(link.getAttribute("href"));

    if (target) {
      target.scrollIntoView({
        behavior: "smooth"
      });
    }
  });

});


document.querySelectorAll(".social-card").forEach(card => {

  card.addEventListener("mouseenter", () => {
    card.style.transform = "translateY(-6px) scale(1.02)";
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "translateY(0) scale(1)";
  });

});