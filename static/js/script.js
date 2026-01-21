console.log("Portfolio loaded successfully");

/* ===== NAVBAR ACTIVE LINK ===== */
document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", () => {
        document.querySelectorAll(".nav-link").forEach(l => l.classList.remove("active"));
        link.classList.add("active");
    });
});

/* ===== HERO TEXT TYPING EFFECT (SAFE) ===== */
const heroText = document.querySelector(".hero p");

if (heroText) {
    const text = heroText.innerText;
    heroText.innerText = "";

    let i = 0;

    function typeEffect() {
        if (i < text.length) {
            heroText.innerText += text.charAt(i);
            i++;
            setTimeout(typeEffect, 60);
        }
    }
    typeEffect();
}

/* ===== SCROLL REVEAL ===== */
const revealElements = document.querySelectorAll(
    ".section, .skill-box, .project-card"
);

revealElements.forEach(el => {
    el.style.opacity = "0";
    el.style.transform = "translateY(40px)";
    el.style.transition = "all 0.8s ease";
});

window.addEventListener("scroll", () => {
    revealElements.forEach(el => {
        const top = el.getBoundingClientRect().top;
        if (top < window.innerHeight - 100) {
            el.style.opacity = "1";
            el.style.transform = "translateY(0)";
        }
    });
});