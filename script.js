// Inicializar Swiper
const swiper = new Swiper(".mySwiper", {
  loop: true,
  spaceBetween: 30,
  centeredSlides: true,
  autoplay: {
    delay: 3500,
    disableOnInteraction: false,
  },
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
});
//manejo moviles
function toggleMenu() {
  const menu = document.getElementById("menu");
  menu.classList.toggle("active");
}


// Inicializar EmailJS
(function () {
  emailjs.init("TU_PUBLIC_KEY"); // 👉 cambia con tu PUBLIC KEY de EmailJS
})();
function toggleMenu() {
  const menu = document.getElementById("menu");
  menu.style.display = menu.style.display === "flex" ? "none" : "flex";
}
// Cierra el menú al hacer clic en un enlace
  const links = menu.querySelectorAll("a");
  links.forEach(link => {
    link.addEventListener("click", () => {
      menu.classList.remove("active");
    });
  });


// Manejo del formulario
const form = document.getElementById("contact-form");
const status = document.getElementById("form-status");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  emailjs.sendForm("TU_SERVICE_ID", "TU_TEMPLATE_ID", this).then(
    () => {
      status.textContent = "✅ Mensaje enviado correctamente";
      form.reset();
    },
    (error) => {
      status.textContent = "❌ Error al enviar el mensaje";
      console.error("Error:", error);
    }
  );
});
