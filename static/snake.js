/* =========================================
   🐍 Halloween Snake Mascot Animation
   Author: Spooky Python Academy
   ========================================= */

   document.addEventListener("DOMContentLoaded", () => {
    // 🐍 Create Snake Element
    const snake = document.createElement("div");
    snake.id = "snakeMascot";
  
    for (let i = 0; i < 8; i++) {
      const segment = document.createElement("div");
      segment.className = "snake-part";
      snake.appendChild(segment);
    }
  
    document.body.appendChild(snake);
  
    // 🕹️ Movement Variables
    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let angle = 0;
    let radius = 120;
    let speed = 0.02;
  
    const segments = snake.querySelectorAll(".snake-part");
  
    // 🕸️ Animate Snake Movement
    function animateSnake() {
      angle += speed;
  
      // head position (circular motion)
      const headX = x + Math.cos(angle) * radius;
      const headY = y + Math.sin(angle) * radius;
  
      // move each segment smoothly
      segments.forEach((seg, i) => {
        const dx = headX + Math.sin(angle + i * 0.6) * 30;
        const dy = headY + Math.cos(angle + i * 0.6) * 30;
        seg.style.left = `${dx}px`;
        seg.style.top = `${dy}px`;
      });
  
      requestAnimationFrame(animateSnake);
    }
  
    animateSnake();
  
    // 🧛 Hover over snake = spooky reaction
    snake.addEventListener("mouseenter", () => {
      spookyAlert("Hisss... You dare to touch me? 🐍");
      playSound("ghost");
    });
  
    // 👁️ Follow cursor slightly
    document.addEventListener("mousemove", (e) => {
      x += (e.clientX - x) * 0.05;
      y += (e.clientY - y) * 0.05;
    });
  });
  