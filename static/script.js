/* ===============================
   🎃 SPOOKY PYTHON ACADEMY GAMES
   Shared Game Controller Script
   =============================== */

   console.log("🕸️ Spooky Games loaded!");

   let spookyScore = 0; // overall game score tracker
   
   // ------------------------------
   // 🧠 Utility: Display spooky message
   // ------------------------------
   function spookyAlert(message) {
     const box = document.createElement("div");
     box.className = "spooky-alert";
     box.textContent = message;
     document.body.appendChild(box);
   
     setTimeout(() => {
       box.classList.add("show");
     }, 10);
   
     // remove after 2.5s
     setTimeout(() => {
       box.classList.remove("show");
       setTimeout(() => box.remove(), 500);
     }, 2500);
   }
   
   // ------------------------------
   // 👻 Utility: Add spooky sound effect
   // ------------------------------
   function playSound(type = "ghost") {
     const sounds = {
       ghost: "https://cdn.pixabay.com/audio/2021/09/16/audio_b1d11eb19a.mp3",
       click: "https://cdn.pixabay.com/audio/2022/03/15/audio_9ba3f394f6.mp3",
       success: "https://cdn.pixabay.com/audio/2022/03/15/audio_b7da2ec318.mp3"
     };
   
     const audio = new Audio(sounds[type]);
     audio.volume = 0.3;
     audio.play();
   }
   
   // ------------------------------
   // 🧛 Utility: Award points for chapter games
   // ------------------------------
   function addPoints(points = 10) {
     spookyScore += points;
     const scoreBox = document.getElementById("spookyScore");
     if (scoreBox) scoreBox.textContent = `🎯 Score: ${spookyScore}`;
     playSound("success");
     spookyAlert(`+${points} XP earned!`);
   }
   
   // ------------------------------
   // 🐍 Utility: Animate Snake Progress
   // ------------------------------
   function animateSnakeProgress() {
     const snake = document.querySelectorAll(".snake-segment");
     snake.forEach((seg, index) => {
       setTimeout(() => {
         seg.classList.add("slither");
       }, index * 250);
     });
   }
   
   // ------------------------------
   // 🎮 Game Starter Helper
   // ------------------------------
   function startGameIntro(title, desc) {
     const intro = document.createElement("div");
     intro.className = "game-intro";
     intro.innerHTML = `
       <h1>${title}</h1>
       <p>${desc}</p>
       <button id="beginGame">Begin 🎃</button>
     `;
     document.body.appendChild(intro);
   
     document.getElementById("beginGame").addEventListener("click", () => {
       playSound("click");
       intro.remove();
       spookyAlert("Game Started!");
     });
   }
   
   // ------------------------------
   // 🕷️ Auto-init on load
   // ------------------------------
   document.addEventListener("DOMContentLoaded", () => {
     // Add a score display
     const score = document.createElement("div");
     score.id = "spookyScore";
     score.textContent = "🎯 Score: 0";
     document.body.appendChild(score);
     score.style.position = "fixed";
     score.style.top = "10px";
     score.style.right = "15px";
     score.style.color = "#ff7518";
     score.style.fontFamily = "'Courier New', monospace";
     score.style.zIndex = "999";
   
     spookyAlert("Welcome to the Spooky Python Academy!");
     playSound("ghost");
   });
   