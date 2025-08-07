const canvas = document.getElementById('heart');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

function HeartShape(t) {
  return {
    x: 16 * Math.pow(Math.sin(t), 3),
    y: -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t))
  };
}

const particles = [];

for (let i = 0; i < 300; i++) {
  const t = Math.random() * Math.PI * 2;
  const pos = HeartShape(t);
  particles.push({
    angle: t,
    radius: Math.random() * 100 + 50,
    size: Math.random() * 2 + 1,
    speed: Math.random() * 0.02 + 0.005
  });
}

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  for (let p of particles) {
    p.angle += p.speed;
    const pos = HeartShape(p.angle);
    const x = canvas.width / 2 + pos.x * p.radius;
    const y = canvas.height / 2 + pos.y * p.radius;

    ctx.beginPath();
    ctx.arc(x, y, p.size, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255, 255, 0, 0.8)';
    ctx.fill();
  }

  requestAnimationFrame(animate);
}

animate();
