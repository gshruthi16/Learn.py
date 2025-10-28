/* ======================================
   🐍 Spooky Snake Path Progress Tracker
   ====================================== */

   document.addEventListener("DOMContentLoaded", () => {
    const snakeSegments = document.querySelectorAll(".snake-segment");
    const progress = document.getElementById("snakeProgress");
    const segmentCount = snakeSegments.length;
  
    let currentLevel = parseInt(localStorage.getItem("snakeLevel") || 1);
  
    // 🐍 Animate the snake path on load
    animateSnake();
  
    function animateSnake() {
      snakeSegments.forEach((segment, index) => {
        setTimeout(() => {
          segment.classList.add("slither");
        }, index * 200);
      });
    }
  
    // 🌟 Highlight completed levels
    updateProgress();
  
    function updateProgress() {
      snakeSegments.forEach((seg, i) => {
        if (i + 1 <= currentLevel) seg.classList.add("completed");
      });
      if (progress)
        progress.textContent = `🐍 Progress: Level ${currentLevel}/${segmentCount}`;
    }
  
    // 💫 Click on any segment to view that lesson
    snakeSegments.forEach((seg) => {
      seg.addEventListener("click", () => {
        const level = seg.dataset.level;
        window.location.href = `/lesson/${level}`;
      });
  
      seg.addEventListener("mouseenter", () => {
        seg.classList.add("glow");
      });
      seg.addEventListener("mouseleave", () => {
        seg.classList.remove("glow");
      });
    });
  
    // 🎃 Unlock next level when completed
    window.unlockNextLevel = function () {
      if (currentLevel < segmentCount) {
        currentLevel++;
        localStorage.setItem("snakeLevel", currentLevel);
        spookyAlert(`🐍 Level ${currentLevel} unlocked!`);
        updateProgress();
      } else {
        spookyAlert("👑 You've completed all levels! The crown is yours!");
      }
    };
  });
  