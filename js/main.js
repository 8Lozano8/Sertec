const carousel = document.getElementById("carousel");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");

const totalSlides = carousel.children.length;
let index = 0;
let interval;

function showSlide(i) {
    index = (i + totalSlides) % totalSlides;
    carousel.style.transform = `translateX(-${index * 100}%)`;
}

function nextSlide() {
    showSlide(index + 1);
}

function prevSlide() {
    showSlide(index - 1);
}

function startAutoScroll() {
    interval = setInterval(nextSlide, 3000); // cada 3 segundos
}

function stopAutoScroll() {
    clearInterval(interval);
}

// Botones
nextBtn.addEventListener("click", () => {
    stopAutoScroll();
    nextSlide();
    startAutoScroll();
});

prevBtn.addEventListener("click", () => {
    stopAutoScroll();
    prevSlide();
    startAutoScroll();
});

// Iniciar autoplay
startAutoScroll();

// Efecto 3D en tarjetas
document.querySelectorAll(".card-3d").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left; // posición X dentro de la tarjeta
        const y = e.clientY - rect.top; // posición Y dentro de la tarjeta

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        // cuánto se va a inclinar
        const rotateX = ((y - centerY) / centerY) * 10; // rango -10 a 10
        const rotateY = ((x - centerX) / centerX) * 10; // rango -10 a 10

        card.style.transform = `rotateX(${-rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
    });

    card.addEventListener("mouseleave", () => {
        card.style.transform = "rotateX(0) rotateY(0) scale(1)";
    });
});

// Menu
document.addEventListener("DOMContentLoaded", () => {
    const menuToggle = document.getElementById("menu-toggle");
    const menuIcon = document.getElementById("menu-icon");
    const mobileMenu = document.getElementById("mobile-menu");

    let isOpen = false;

    // Cambiar menú desplegable + icono
    menuToggle.addEventListener("click", () => {
        isOpen = !isOpen;
        mobileMenu.classList.toggle("hidden", !isOpen);

        if (isOpen) {
            menuIcon.src = "/assets/close.svg"; // tu ícono de "X"
        } else {
            menuIcon.src = "/assets/menu.svg"; // tu ícono de menú
        }
    });

    // Cerrar menú al hacer clic en un enlace
    const menuLinks = mobileMenu.querySelectorAll("a");
    menuLinks.forEach((link) => {
        link.addEventListener("click", () => {
            isOpen = false;
            mobileMenu.classList.add("hidden");
            menuIcon.src = "/assets/menu.svg"; // restaurar ícono
        });
    });

    // Cerrar menú si se pasa a ancho "lg"
    window.addEventListener("resize", () => {
        if (window.innerWidth >= 1024 && isOpen) {
            isOpen = false;
            mobileMenu.classList.add("hidden");
            menuIcon.src = "/assets/menu.svg"; // restaurar ícono
        }
    });
});

// Botón Scroll Top
document.addEventListener("DOMContentLoaded", () => {
    const scrollTopBtn = document.getElementById("scrollTopBtn");

    // Mostrar u ocultar el botón según el scroll
    window.addEventListener("scroll", () => {
        if (window.scrollY > 300) {
            scrollTopBtn.classList.remove("hidden");
        } else {
            scrollTopBtn.classList.add("hidden");
        }
    });

    // Volver arriba con animación suave
    scrollTopBtn.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    });
});
