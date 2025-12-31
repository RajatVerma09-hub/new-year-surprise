/* ================= START OVERLAY + MUSIC ================= */
const startOverlay = document.getElementById("startOverlay");
const startBtn = document.getElementById("startBtn");
const music = document.getElementById("bgMusic");

let siteStarted = false;

startBtn.addEventListener("click", () => {
    if (siteStarted) return;
    siteStarted = true;

    music.play();
    startOverlay.style.opacity = "0";

    setTimeout(() => {
        startOverlay.style.display = "none";
    }, 400);

    startHearts();
});

/* ================= SCROLL REVEAL ================= */
const sections = document.querySelectorAll(".section");

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
        }
    });
}, { threshold: 0.25 });

sections.forEach(section => {
    section.classList.add("hidden");
    observer.observe(section);
});

/* ================= FLOATING HEARTS ================= */
let heartInterval;

function spawnHeart() {
    const heart = document.createElement("div");
    heart.innerText = ["💗","💕","💖"][Math.floor(Math.random()*3)];
    heart.style.position = "fixed";
    heart.style.left = Math.random()*100 + "vw";
    heart.style.bottom = "-30px";
    heart.style.fontSize = Math.random()*12 + 12 + "px";
    heart.style.opacity = Math.random()*0.4 + 0.3;
    heart.style.pointerEvents = "none";
    heart.style.animation = "floatUp 8s linear forwards";

    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 8000);
}

function startHearts() {
    if (!heartInterval) {
        heartInterval = setInterval(spawnHeart, 500);
    }
}

/* ================= STYLES ================= */
const style = document.createElement("style");
style.innerHTML = `
.hidden {
    opacity: 0;
    transform: translateY(60px);
}
.visible {
    opacity: 1;
    transform: translateY(0);
    transition: all 1.2s ease;
}
@keyframes floatUp {
    to {
        transform: translateY(-120vh);
        opacity: 0;
    }
}
`;
document.head.appendChild(style);
