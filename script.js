// Canvas Fireworks Animation
const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let fireworks = [];
let particles = [];

class Firework {
  constructor(x, y, targetY) {
    this.x = x;
    this.y = y;
    this.targetY = targetY;
    this.speed = 5;
    this.trail = [];
  }

  update() {
    this.trail.push({ x: this.x, y: this.y });
    if (this.trail.length > 10) this.trail.shift();

    this.y -= this.speed;

    if (this.y <= this.targetY) {
      this.explode();
      fireworks = fireworks.filter(f => f !== this);
    }
  }

  draw() {
    ctx.beginPath();
    ctx.moveTo(this.x, this.y);
    ctx.lineTo(this.x, this.y + 10);
    ctx.strokeStyle = "white";
    ctx.stroke();

    this.trail.forEach((t, i) => {
      ctx.beginPath();
      ctx.arc(t.x, t.y, 2, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, ${200 - i * 20}, 0, ${1 - i / 10})`;
      ctx.fill();
    });
  }

  explode() {
    for (let i = 0; i < 40; i++) {
      const angle = Math.random() * 2 * Math.PI;
      const speed = Math.random() * 4 + 2;
      particles.push(
        new Particle(this.x, this.y, Math.cos(angle) * speed, Math.sin(angle) * speed)
      );
    }
  }
}

class Particle {
  constructor(x, y, vx, vy) {
    this.x = x;
    this.y = y;
    this.vx = vx;
    this.vy = vy;
    this.alpha = 1;
    this.color = `hsl(${Math.random() * 360}, 100%, 60%)`;
  }

  update() {
    this.x += this.vx;
    this.y += this.vy;
    this.vy += 0.05; // gravity
    this.alpha -= 0.015;
  }

  draw() {
    ctx.globalAlpha = this.alpha;
    ctx.beginPath();
    ctx.arc(this.x, this.y, 3, 0, Math.PI * 2);
    ctx.fillStyle = this.color;
    ctx.fill();
    ctx.globalAlpha = 1;
  }
}

function animate() {
  requestAnimationFrame(animate);
  ctx.fillStyle = "rgba(0, 0, 0, 0.2)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  fireworks.forEach(fw => {
    fw.update();
    fw.draw();
  });

  particles.forEach((p, i) => {
    p.update();
    p.draw();
    if (p.alpha <= 0) particles.splice(i, 1);
  });

  if (Math.random() < 0.05) {
    fireworks.push(new Firework(Math.random() * canvas.width, canvas.height, Math.random() * canvas.height / 2));
  }
}

animate();

window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});

// ---------------- FLASHING TEXT -----------------
document.addEventListener("DOMContentLoaded", () => {
    const flashingText = document.getElementById("flashing-text");

    function sparkle() {
        flashingText.style.textShadow = `
            0 0 10px #fff,
            0 0 20px hsl(${Math.random() * 360}, 100%, 70%),
            0 0 30px hsl(${Math.random() * 360}, 100%, 60%)
        `;
    }

    setInterval(sparkle, 200);
});


// Create sparkles
for (let i = 0; i < 50; i++) {
    let sparkle = document.createElement('div');
    sparkle.className = 'sparkle';
    sparkle.style.left = Math.random() * window.innerWidth + 'px';
    sparkle.style.top = Math.random() * window.innerHeight + 'px';
    sparkle.style.animationDuration = 1 + Math.random() * 2 + 's';
    document.body.appendChild(sparkle);
}

// Create floating lanterns
for (let i = 0; i < 8; i++) {
    let lantern = document.createElement('div');
    lantern.className = 'lantern';
    lantern.style.left = Math.random() * window.innerWidth + 'px';
    lantern.style.animationDuration = 8 + Math.random() * 5 + 's';
    lantern.style.animationDelay = Math.random() * 5 + 's';
    document.body.appendChild(lantern);
}

// Optional: Adjust on window resize
window.addEventListener('resize', () => {
    document.querySelectorAll('.sparkle, .lantern').forEach(el => {
        el.style.left = Math.random() * window.innerWidth + 'px';
    });
});

// Append elements inside container
const bgContainer = document.getElementById('animated-bg');

for (let i = 0; i < 50; i++) {
    let sparkle = document.createElement('div');
    sparkle.className = 'sparkle';
    sparkle.style.left = Math.random() * window.innerWidth + 'px';
    sparkle.style.top = Math.random() * window.innerHeight + 'px';
    sparkle.style.animationDuration = 1 + Math.random() * 2 + 's';
    bgContainer.appendChild(sparkle);
}

for (let i = 0; i < 8; i++) {
    let lantern = document.createElement('div');
    lantern.className = 'lantern';
    lantern.style.left = Math.random() * window.innerWidth + 'px';
    lantern.style.animationDuration = 8 + Math.random() * 5 + 's';
    lantern.style.animationDelay = Math.random() * 5 + 's';
    bgContainer.appendChild(lantern);
}
