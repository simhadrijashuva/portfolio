// ===== Extra crazy effects =====

// Scanlines, vignette and rolling bar
const scan = document.createElement("div");
scan.className = "scanlines";
document.body.appendChild(scan);

const roll = document.createElement("div");
roll.className = "roll-bar";
document.body.appendChild(roll);

// Boot sequence
const boot = document.createElement("div");
boot.className = "boot";
document.body.appendChild(boot);

const bootLines = [
  "BIOS v3.14 ........ OK",
  "Loading kernel modules...",
  "[ OK ] mounting /dev/portfolio",
  "[ OK ] starting neural interface",
  "[ OK ] bypassing firewall (just kidding)",
  "ACCESS GRANTED",
];
let bootIndex = 0;
let bootText = "";
function typeBoot() {
  if (bootIndex < bootLines.length) {
    bootText += bootLines[bootIndex] + "\n";
    bootIndex++;
    boot.textContent = bootText;
    setTimeout(typeBoot, 280);
  } else {
    setTimeout(() => boot.classList.add("hide"), 500);
  }
}
typeBoot();

// Random screen glitch every few seconds
setInterval(() => {
  if (Math.random() > 0.6) {
    document.body.classList.add("shake");
    setTimeout(() => document.body.classList.remove("shake"), 300);
  }
}, 3000);

// Cursor trail
let lastTrail = 0;
document.addEventListener("mousemove", (e) => {
  const now = Date.now();
  if (now - lastTrail < 30) return;
  lastTrail = now;
  const dot = document.createElement("div");
  dot.className = "trail";
  dot.style.left = e.clientX + "px";
  dot.style.top = e.clientY + "px";
  document.body.appendChild(dot);
  setTimeout(() => dot.remove(), 600);
});

// Scramble text on hover for headings and links
const scrambleChars = "!<>-_\\/[]{}=+*^?#0123456789";
function scramble(el) {
  const original = el.dataset.original || el.textContent;
  el.dataset.original = original;
  let frame = 0;
  const total = 14;
  clearInterval(el._timer);
  el._timer = setInterval(() => {
    el.textContent = original
      .split("")
      .map((ch, i) => {
        if (ch === " ") return " ";
        if (i < (frame / total) * original.length) return original[i];
        return scrambleChars[Math.floor(Math.random() * scrambleChars.length)];
      })
      .join("");
    frame++;
    if (frame > total) {
      clearInterval(el._timer);
      el.textContent = original;
    }
  }, 40);
}
document.querySelectorAll(".panel h2, .card h3, .contact a").forEach((el) => {
  el.addEventListener("mouseenter", () => scramble(el));
});
