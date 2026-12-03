// 3D starfield background (hacker style)
const bgCanvas = document.createElement("canvas");
bgCanvas.id = "bg3d";
Object.assign(bgCanvas.style, {
  position: "fixed",
  inset: "0",
  width: "100%",
  height: "100%",
  zIndex: "-2",
  pointerEvents: "none",
});
document.body.prepend(bgCanvas);
const g = bgCanvas.getContext("2d");

let W, H, cx, cy;
function resizeBg() {
  W = bgCanvas.width = window.innerWidth;
  H = bgCanvas.height = window.innerHeight;
  cx = W / 2;
  cy = H / 2;
}
resizeBg();
window.addEventListener("resize", resizeBg);

const STAR_COUNT = 400;
const SPEED = 6;
const glyphs = "01{}<>/#$";
const stars = [];

function spawn(s) {
  s.x = (Math.random() - 0.5) * 2000;
  s.y = (Math.random() - 0.5) * 2000;
  s.z = Math.random() * 1000 + 200;
  s.pz = s.z;
  s.glyph = glyphs[Math.floor(Math.random() * glyphs.length)];
  s.hue = Math.random() < 0.85 ? 130 : 180; // mostly green, some cyan
}

for (let i = 0; i < STAR_COUNT; i++) {
  const s = {};
  spawn(s);
  stars.push(s);
}

// Mouse steers the view slightly for a 3D feel
let mx = 0, my = 0;
document.addEventListener("mousemove", (e) => {
  mx = (e.clientX / W - 0.5) * 200;
  my = (e.clientY / H - 0.5) * 200;
});

function frame() {
  // Fading trails
  g.fillStyle = "rgba(10, 15, 10, 0.3)";
  g.fillRect(0, 0, W, H);

  for (const s of stars) {
    s.pz = s.z;
    s.z -= SPEED;
    if (s.z < 1) {
      spawn(s);
      s.z = 1000;
      s.pz = s.z;
    }

    const k = 300 / s.z;
    const px = (s.x - mx) * k + cx;
    const py = (s.y - my) * k + cy;
    const pk = 300 / s.pz;
    const ppx = (s.x - mx) * pk + cx;
    const ppy = (s.y - my) * pk + cy;

    const size = Math.max(0.5, (1 - s.z / 1000) * 3);
    const alpha = Math.min(1, (1 - s.z / 1000) * 1.2);

    // Streak line from previous position
    g.strokeStyle = `hsla(${s.hue}, 100%, 55%, ${alpha * 0.6})`;
    g.lineWidth = size;
    g.beginPath();
    g.moveTo(ppx, ppy);
    g.lineTo(px, py);
    g.stroke();

    // Star head
    g.fillStyle = `hsla(${s.hue}, 100%, 70%, ${alpha})`;
    g.beginPath();
    g.arc(px, py, size, 0, Math.PI * 2);
    g.fill();

    // Occasional hacker glyph on near stars
    if (s.z < 250 && Math.random() < 0.05) {
      g.font = `${Math.round(size * 6 + 8)}px Consolas, monospace`;
      g.fillStyle = `hsla(${s.hue}, 100%, 60%, ${alpha})`;
      g.fillText(s.glyph, px + 6, py - 6);
    }
  }

  requestAnimationFrame(frame);
}
frame();
