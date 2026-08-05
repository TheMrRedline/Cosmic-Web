
/* 🌌 STARS */
const canvas = document.getElementById("stars");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let stars = Array.from({ length: 200 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 1.3,
    s: Math.random() * 0.2 + 0.05,
    depth: Math.random() * 3
}));

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    stars.forEach(s => {
        let speed = s.s * (1 + s.depth);

        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = "white";
        ctx.fill();

        s.y += speed;

        if (s.y > canvas.height) {
            s.y = 0;
            s.x = Math.random() * canvas.width;
        }
    });

    requestAnimationFrame(animate);
}

animate();

/* 🖱 CURSOR */
const dot = document.querySelector(".cursor-dot");
const glow = document.querySelector(".cursor-glow");

let mouse = { x: 0, y: 0 };
let smooth = { x: 0, y: 0 };

document.addEventListener("mousemove", (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
});

function loop() {
    dot.style.left = mouse.x + "px";
    dot.style.top = mouse.y + "px";

    smooth.x += (mouse.x - smooth.x) * 0.1;
    smooth.y += (mouse.y - smooth.y) * 0.1;

    glow.style.left = smooth.x + "px";
    glow.style.top = smooth.y + "px";

    requestAnimationFrame(loop);
}

loop();

/* 🧲 LIGHT ON CARDS */
const cards = document.querySelectorAll(".card");

cards.forEach(card => {
    card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();

        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;

        card.style.setProperty("--x", x + "%");
        card.style.setProperty("--y", y + "%");
    });
});