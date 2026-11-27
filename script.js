const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

// ❤️ Heart equation
function heart(t) {
  return {
    x: 16 * Math.pow(Math.sin(t), 3),
    y: -(13 * Math.cos(t) - 5 * Math.cos(2 * t)
        - 2 * Math.cos(3 * t) - Math.cos(4 * t))
  };
}

let points = [];

// 💖 Create FILLED heart (not just outline)
for (let t = 0; t < Math.PI * 2; t += 0.015) {

  let p = heart(t);

  // fill inside smoothly
  for (let r = 0.2; r <= 1; r += 0.15) {

    let x = p.x * r * 18;
    let y = p.y * r * 18;

    // 🚫 remove center line
    if (Math.abs(x) < 5 && Math.random() < 0.7) continue;

    // 🚫 reduce top dip crowding
    if (y < -15 && Math.abs(x) < 12 && Math.random() < 0.5) continue;

    points.push({
      x: canvas.width / 2 + x + (Math.random() - 0.5) * 2, // very small jitter
      y: canvas.height / 2 + y + (Math.random() - 0.5) * 2,
      visible: false,
      alpha: Math.random() * 0.5 + 0.5
    });

  }
}

// Sort top → bottom
points.sort((a, b) => a.y - b.y);

let index = 0;
let direction = 1;

function animate() {
  // ✨ soft fade trail (aesthetic)
  ctx.fillStyle = "rgba(0,0,0,0.2)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.font = "8px Arial";

  points.forEach(p => {
    if (p.visible) {
      // 💖 glow effect
      ctx.shadowBlur = 10;
      ctx.shadowColor = "#ff4d88";

      ctx.fillStyle = `rgba(255, 80, 130, ${p.alpha})`;
      ctx.fillText("sorry", p.x, p.y);
    }
  });

  // 🔁 build/unbuild smoothly
  if (direction === 1) {
    if (index < points.length) {
      for (let i = 0; i < 5; i++) {
        if (points[index + i]) points[index + i].visible = true;
      }
      index += 5;
    } else {
      direction = -1;
    }
  } else {
    if (index > 0) {
      for (let i = 0; i < 5; i++) {
        if (points[index - i]) points[index - i].visible = false;
      }
      index -= 5;
    } else {
      direction = 1;
    }
  }

  requestAnimationFrame(animate);
}

animate();