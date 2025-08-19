const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

// Player (wizard)
const player = { x: 300, y: 200, size: 30, dx: 0, dy: 0, speed: 2, color: "red" };

// Token (kuning)
const token = { x: Math.random() * 570, y: Math.random() * 370, r: 12, color: "#ffd93d" };

// Musuh (bug)
const bug = { x: Math.random() * 570, y: Math.random() * 370, r: 14, color: "#ff6b6b", vx: 1.2, vy: 1.0 };

let score = 0;
let lives = 3;

// Kontrol
addEventListener("keydown", e => {
  const k = e.key.toLowerCase();
  if (k === "w" || k === "arrowup") player.dy = -player.speed;
  if (k === "s" || k === "arrowdown") player.dy = player.speed;
  if (k === "a" || k === "arrowleft") player.dx = -player.speed;
  if (k === "d" || k === "arrowright") player.dx = player.speed;
});
addEventListener("keyup", e => {
  const k = e.key.toLowerCase();
  if (k === "w" || k === "arrowup" || k === "s" || k === "arrowdown") player.dy = 0;
  if (k === "a" || k === "arrowleft" || k === "d" || k === "arrowright") player.dx = 0;
});

function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }
function resetBug() {
  bug.x = Math.random() * (canvas.width - bug.r * 2) + bug.r;
  bug.y = Math.random() * (canvas.height - bug.r * 2) + bug.r;
  bug.vx = (Math.random() * 1.2 + 0.8) * (Math.random() < 0.5 ? -1 : 1);
  bug.vy = (Math.random() * 1.2 + 0.8) * (Math.random() < 0.5 ? -1 : 1);
}

function update() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // player
  player.x = clamp(player.x + player.dx, 0, canvas.width - player.size);
  player.y = clamp(player.y + player.dy, 0, canvas.height - player.size);

  // bug bergerak & mantul
  bug.x += bug.vx; bug.y += bug.vy;
  if (bug.x < bug.r || bug.x > canvas.width - bug.r) bug.vx *= -1;
  if (bug.y < bug.r || bug.y > canvas.height - bug.r) bug.vy *= -1;

  // gambar token
  ctx.fillStyle = token.color;
  ctx.beginPath(); ctx.arc(token.x, token.y, token.r, 0, Math.PI * 2); ctx.fill();

  // gambar bug
  ctx.fillStyle = bug.color;
  ctx.beginPath(); ctx.arc(bug.x, bug.y, bug.r, 0, Math.PI * 2); ctx.fill();

  // gambar player
  ctx.fillStyle = player.color;
  ctx.fillRect(player.x, player.y, player.size, player.size);

  // ambil token (AABB vs circle sederhana)
  const pxCenter = player.x + player.size / 2;
  const pyCenter = player.y + player.size / 2;
  if (Math.hypot(pxCenter - token.x, pyCenter - token.y) < token.r + player.size * 0.5) {
    score += 10;
    token.x = Math.random() * 570;
    token.y = Math.random() * 370;
  }

  // kena bug
  if (Math.hypot(pxCenter - bug.x, pyCenter - bug.y) < bug.r + player.size * 0.5) {
    lives -= 1;
    resetBug();
  }

  // HUD
  ctx.fillStyle = "#fff";
  ctx.font = "16px ui-sans-serif";
  ctx.fillText(`Score: ${score}`, 10, 20);
  ctx.fillText(`Lives: ${lives}`, 10, 40);

  if (lives > 0) {
    requestAnimationFrame(update);
  } else {
    ctx.fillStyle = "rgba(0,0,0,.5)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#ffd166";
    ctx.font = "bold 40px ui-sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("GAME OVER", canvas.width / 2, canvas.height / 2);
  }
}

resetBug();
update();
