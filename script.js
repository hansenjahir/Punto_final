/* ======================================================
   SCROLL TO LETTER
====================================================== */

const readLetterBtn = document.getElementById("readLetterBtn");

if (readLetterBtn) {
    readLetterBtn.addEventListener("click", () => {

        const target = document.getElementById("memories");

        if (target) {
            target.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
}

/* ======================================================
   REVEAL ON SCROLL
====================================================== */

const revealElements = document.querySelectorAll(".reveal");

function revealOnScroll() {

    const windowHeight = window.innerHeight;

    revealElements.forEach((element) => {

        const top = element.getBoundingClientRect().top;

        if (top < windowHeight - 100) {
            element.classList.add("active");
        }

    });
}

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);

/* ======================================================
   GALLERY MODAL
====================================================== */

const modal = document.getElementById("imageModal");
const modalImg = document.getElementById("modalImage");
const galleryImages = document.querySelectorAll(".gallery-item img");
const closeModal = document.querySelector(".close-modal");

galleryImages.forEach((img) => {

    img.addEventListener("click", () => {

        modal.style.display = "block";
        modalImg.src = img.src;

        document.body.style.overflow = "hidden";
    });

});

if (closeModal) {

    closeModal.addEventListener("click", () => {

        modal.style.display = "none";

        document.body.style.overflow = "auto";
    });

}

window.addEventListener("click", (e) => {

    if (e.target === modal) {

        modal.style.display = "none";

        document.body.style.overflow = "auto";
    }

});

/* ======================================================
   MUSIC PLAYER
====================================================== */

const musicBtn = document.getElementById("musicBtn");
const loveSong = document.getElementById("loveSong");

let musicPlaying = false;

if (musicBtn && loveSong) {

    musicBtn.addEventListener("click", () => {

        if (!musicPlaying) {

            loveSong.play();

            musicBtn.innerHTML =
                "⏸️ Pausar nuestra canción";

            musicPlaying = true;

        } else {

            loveSong.pause();

            musicBtn.innerHTML =
                "🎵 Reproducir nuestra canción";

            musicPlaying = false;
        }

    });

}

/* ======================================================
   BACK TO TOP
====================================================== */

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {

    if (window.scrollY > 600) {

        backToTop.style.display = "flex";

        backToTop.style.alignItems = "center";
        backToTop.style.justifyContent = "center";

    } else {

        backToTop.style.display = "none";
    }

});

if (backToTop) {

    backToTop.addEventListener("click", () => {

        window.scrollTo({

            top: 0,
            behavior: "smooth"

        });

    });

}

/* ======================================================
   FLOATING HEARTS
====================================================== */

const heartsContainer =
    document.querySelector(".hearts-container");

function createHeart() {

    const heart =
        document.createElement("span");

    heart.classList.add("floating-heart");

    heart.innerHTML = "❤";

    heart.style.left =
        Math.random() * 100 + "%";

    heart.style.fontSize =
        (10 + Math.random() * 18) + "px";

    heart.style.animationDuration =
        (8 + Math.random() * 8) + "s";

    heart.style.bottom = "-30px";

    heartsContainer.appendChild(heart);

    setTimeout(() => {

        heart.remove();

    }, 16000);
}

setInterval(createHeart, 1200);

/* ======================================================
   PARTICLES
====================================================== */

const particles =
    document.getElementById("particles");

function createParticle() {

    const particle =
        document.createElement("div");

    particle.classList.add("particle");

    const size =
        Math.random() * 4 + 1;

    particle.style.width =
        size + "px";

    particle.style.height =
        size + "px";

    particle.style.left =
        Math.random() * window.innerWidth + "px";

    particle.style.top =
        window.innerHeight + "px";

    particle.style.animationDuration =
        (5 + Math.random() * 8) + "s";

    particles.appendChild(particle);

    setTimeout(() => {

        particle.remove();

    }, 12000);
}

setInterval(createParticle, 250);

/* ======================================================
   HERO PARALLAX
====================================================== */

const hero =
    document.querySelector(".hero");

window.addEventListener("scroll", () => {

    const offset = window.pageYOffset;

    if (hero) {

        hero.style.backgroundPositionY =
            offset * 0.4 + "px";
    }

});

/* ======================================================
   TYPEWRITER EFFECT
====================================================== */

const typingTitle =
    document.querySelector(".typing-title");

if (typingTitle) {

    const originalText =
        typingTitle.textContent;

    typingTitle.textContent = "";

    let index = 0;

    function typeWriter() {

        if (index < originalText.length) {

            typingTitle.textContent +=
                originalText.charAt(index);

            index++;

            setTimeout(typeWriter, 45);
        }
    }

    setTimeout(typeWriter, 900);
}

/* ======================================================
   FADE HERO CONTENT
====================================================== */

window.addEventListener("load", () => {

    const heroContent =
        document.querySelector(".hero-content");

    if (heroContent) {

        heroContent.style.opacity = "0";
        heroContent.style.transform =
            "translateY(30px)";

        setTimeout(() => {

            heroContent.style.transition =
                "all 1.6s ease";

            heroContent.style.opacity = "1";

            heroContent.style.transform =
                "translateY(0)";

        }, 300);

    }

});

/* ======================================================
   LETTER GLOW EFFECT
====================================================== */

const letter =
    document.querySelector(".letter-paper");

window.addEventListener("mousemove", (e) => {

    if (!letter) return;

    const rect =
        letter.getBoundingClientRect();

    const x =
        e.clientX - rect.left;

    const y =
        e.clientY - rect.top;

    letter.style.boxShadow = `
        0 30px 70px rgba(0,0,0,.12),
        ${(x - rect.width / 2) / 45}px
        ${(y - rect.height / 2) / 45}px
        35px rgba(212,181,122,.10)
    `;
});

/* ======================================================
   FINAL MESSAGE ANIMATION
====================================================== */

const finalContent =
    document.querySelector(".final-content");

const finalObserver =
    new IntersectionObserver(

        (entries) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.animate(
                        [
                            {
                                opacity: 0,
                                transform:
                                    "translateY(50px)"
                            },
                            {
                                opacity: 1,
                                transform:
                                    "translateY(0)"
                            }
                        ],
                        {
                            duration: 1800,
                            fill: "forwards"
                        }
                    );
                }
            });

        },
        {
            threshold: 0.25
        }

    );

if (finalContent) {
    finalObserver.observe(finalContent);
}

/* ======================================================
   ESC KEY CLOSE MODAL
====================================================== */

document.addEventListener("keydown", (e) => {

    if (e.key === "Escape") {

        if (modal) {

            modal.style.display = "none";

            document.body.style.overflow =
                "auto";
        }

    }

});

/* ======================================================
   PRELOAD IMAGES
====================================================== */

window.addEventListener("load", () => {

    galleryImages.forEach((img) => {

        const preload = new Image();

        preload.src = img.src;
    });

});

/* ======================================================
   CONSOLE MESSAGE ❤️
====================================================== */

console.log(
`❤️

Si estás leyendo esto,
espero que esta página
logre transmitir todo aquello
que las palabras nunca pudieron decir.

`
);