console.log("Portal MOS actualizado correctamente");

/* LOADER */

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    if (loader) {

        setTimeout(() => {

            loader.style.opacity = "0";

            setTimeout(() => {

                loader.style.display = "none";

            }, 500);

        }, 1200);

    }

});

/* NAVBAR */

window.addEventListener("scroll", () => {

    const nav = document.querySelector("nav");

    if (nav) {

        if (window.scrollY > 50) {

            nav.style.background = "rgba(6,8,22,0.95)";

        }

        else {

            nav.style.background = "rgba(6,8,22,0.75)";

        }

    }

});

/* EFECTO TARJETAS */

const cards = document.querySelectorAll(
".single-preview-card, .stat-card, .preview-card, .info-box"
);

cards.forEach(card => {

    card.addEventListener("mousemove", (e) => {

        const rect = card.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / 35);
        const rotateY = ((centerX - x) / 35);

        card.style.transform =
        `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform =
        "rotateX(0) rotateY(0)";

    });

});

/* SCROLL REVEAL */

const revealElements = document.querySelectorAll(
".single-preview-card, .stat-card, .ia-item, .contact-card, .info-box"
);

const revealOnScroll = () => {

    const triggerBottom = window.innerHeight * 0.85;

    revealElements.forEach(el => {

        const top = el.getBoundingClientRect().top;

        if (top < triggerBottom) {

            el.style.opacity = "1";
            el.style.transform = "translateY(0)";

        }

    });

};

revealElements.forEach(el => {

    el.style.opacity = "0";
    el.style.transform = "translateY(40px)";
    el.style.transition = "0.8s ease";

});

window.addEventListener("scroll", revealOnScroll);

revealOnScroll();

/* ACORDEON IA */

const accordionBtns = document.querySelectorAll(".ia-btn");

accordionBtns.forEach(btn => {

    btn.addEventListener("click", () => {

        const content =
        btn.nextElementSibling;

        content.classList.toggle("active");

    });

});