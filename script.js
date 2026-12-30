
const canvas = document.getElementById("snow");
const ctx = canvas.getContext("2d");

let width, height;
let flakes = [];

const mouse = {
  x: -1000,
  y: -1000,
  radius: 110
};

function resize() {
  width = canvas.width = window.innerWidth;
  height = canvas.height = window.innerHeight;
}

window.addEventListener("resize", resize);
resize();

window.addEventListener("mousemove", e => {
  mouse.x = e.clientX;
  mouse.y = e.clientY;
});

window.addEventListener("mouseout", e => {
  if (!e.relatedTarget) {
    mouse.x = -1000;
    mouse.y = -1000;
  }
});

for (let i = 0; i < 200; i++) {
  flakes.push({
    x: Math.random() * width,
    y: Math.random() * height,
    size: Math.random() * 2 + 1,
    speed: Math.random() * 1.2 + 0.4,
    drift: Math.random() * 0.5 - 0.25,
    vx: 0,
    vy: 0
  });
}

function animate() {
  ctx.clearRect(0, 0, width, height);

  flakes.forEach(f => {
    const dx = f.x - mouse.x;
    const dy = f.y - mouse.y;
    const distance = Math.sqrt(dx * dx + dy * dy);

    if (distance < mouse.radius && distance > 0) {
      const force = (mouse.radius - distance) / mouse.radius;
      f.vx += dx / distance * force * 1.2;
      f.vy += dy / distance * force * 1.2;
    }

    f.vx *= 0.96;
    f.vy *= 0.96;

    f.x += f.drift + f.vx;
    f.y += f.speed + f.vy;

    if (f.y > height + 10) {
      f.y = -10;
      f.x = Math.random() * width;
      f.vy = 0;
    }

    if (f.x > width + 10) f.x = -10;
    if (f.x < -10) f.x = width + 10;

    ctx.beginPath();
    ctx.arc(f.x, f.y, f.size, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(220,240,255,0.8)";
    ctx.shadowBlur = 8;
    ctx.shadowColor = "#299bff";
    ctx.fill();
  });

  requestAnimationFrame(animate);
}

animate();
