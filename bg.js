// Background and reveal animations
document.documentElement.classList.add("js");

// Reveal panels as they scroll into view
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);
document.querySelectorAll(".panel").forEach((panel) => observer.observe(panel));

// Glow that follows the mouse
const glow = document.createElement("div");
glow.className = "cursor-glow";
document.body.appendChild(glow);
document.addEventListener("mousemove", (e) => {
  glow.style.left = e.clientX + "px";
  glow.style.top = e.clientY + "px";
});
