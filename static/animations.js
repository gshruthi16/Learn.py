// static/animations.js
document.addEventListener("DOMContentLoaded", () => {
  spawnBats();
  glowingPumpkins();
  floatingGhosts();
  animateSnakeProgress();
});

// 🦇 Flying bats animation
function spawnBats() {
  const container = document.createElement("div");
  container.classList.add("bat-container");
  document.body.appendChild(container);

  for (let i = 0; i < 5; i++) {
    const bat = document.createElement("div");
    bat.classList.add("bat");
    bat.style.left = `${Math.random() * 100}%`;
    bat.style.animationDelay = `${Math.random() * 5}s`;
    container.appendChild(bat);
  }
}

// 🎃 Glowing pumpkins
function glowingPumpkins() {
  const pumpkins = document.querySelectorAll(".pumpkin-glow");
  pumpkins.forEach(pumpkin => {
    setInterval(() => {
      pumpkin.style.boxShadow = `0 0 ${Math.random() * 40 + 10}px #ff7518`;
    }, 500);
  });
}

// 👻 Floating ghosts animation
function floatingGhosts() {
  for (let i = 0; i < 3; i++) {
    const ghost = document.createElement("div");
    ghost.classList.add("ghost");
    ghost.style.left = `${Math.random() * 100}%`;
    ghost.style.top = `${Math.random() * 80}%`;
    ghost.style.animationDelay = `${i * 2}s`;
    document.body.appendChild(ghost);
  }
}

// 🐍 Snake progress bar animation
function animateSnakeProgress() {
  const progress = document.createElement("div");
  progress.classList.add("snake-progress");
  document.body.appendChild(progress);

  let progressWidth = 0;
  const chaptersCompleted = parseInt(localStorage.getItem("chaptersCompleted") || "0");
  const totalChapters = 12;
  progressWidth = (chaptersCompleted / totalChapters) * 100;

  progress.style.width = `${progressWidth}%`;
  progress.style.transition = "width 2s ease-in-out";
}
