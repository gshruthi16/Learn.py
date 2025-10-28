// static/games/chapter1_game.js
document.addEventListener("DOMContentLoaded", () => {
    const container = document.getElementById("gameCanvas");
    container.innerHTML = "";
    container.style.display = "flex";
    container.style.flexDirection = "column";
    container.style.alignItems = "center";
    container.style.justifyContent = "center";
    container.style.minHeight = "320px";
    container.style.width = "100%";

    // Real World Problem
    const task = document.createElement("div");
    task.className = "task-block animated-glow";
    task.innerHTML = `<h2>🎟️ Haunted House Ticket Booth</h2>
      <p><b>Problem:</b> You are running a haunted house ticket booth. Every time someone enters, you must print a spooky welcome message for them.<br>
      <b>Task:</b> Write code to print: <span class='highlight'>'Welcome to the Haunted House, Dracula!'</span></p>
      <div style='margin-top:10px; color:#ffaa00;'><b>Hint:</b> Use the <code>print()</code> function and string concatenation. Replace Dracula with any spooky name you like!</div>`;
    container.appendChild(task);

    // Code input area
    const codeArea = document.createElement("textarea");
    codeArea.rows = 3;
    codeArea.placeholder = "Write your code here...";
    codeArea.style.width = "90%";
    codeArea.style.margin = "18px 0";
    codeArea.style.background = "#111";
    codeArea.style.color = "#00ff66";
    codeArea.style.border = "2px solid #ffaa00";
    codeArea.style.borderRadius = "8px";
    codeArea.style.fontSize = "1.1em";
    codeArea.style.padding = "10px";
    container.appendChild(codeArea);

    // Submit button
    const submitBtn = document.createElement("button");
    submitBtn.textContent = "Submit";
    submitBtn.className = "spooky-btn";
    submitBtn.style.margin = "10px 0";
    container.appendChild(submitBtn);

    // Output/feedback
    const feedback = document.createElement("div");
    feedback.style.marginTop = "16px";
    feedback.style.fontWeight = "bold";
    container.appendChild(feedback);

    submitBtn.onclick = async () => {
      const userCode = codeArea.value;
      feedback.textContent = "Checking...";
      // Run code via backend
      const response = await fetch("/run_code", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({ user_code: userCode })
      });
      const data = await response.json();
      // Accept any spooky name
      const output = data.output.trim();
      const re = /^Welcome to the Haunted House, .+!$/;
      if (re.test(output)) {
        feedback.innerHTML = "<span class='success-flash'>🎉 Correct! You welcomed a guest to the haunted house!</span>";
        localStorage.setItem("chaptersCompleted", 1);
      } else {
        feedback.innerHTML = "<span style='color:#ff4444'>❌ Not quite! Make sure your message matches the format.</span>";
      }
    };
});

// --- Extra CSS for enhanced look/feel ---
const style = document.createElement('style');
style.textContent = `
  .energy-bar { width: 100%; height: 18px; background: #222; border-radius: 8px; margin-bottom: 18px; overflow: hidden; box-shadow: 0 0 12px #ffaa00; }
  .energy-fill { height: 100%; width: 0; background: linear-gradient(90deg, #ffaa00, #ff6600, #00ff66); border-radius: 8px; transition: width 2s cubic-bezier(.68,-0.55,.27,1.55); }
  .energy-flash { animation: flashEnergy 0.7s; }
  @keyframes flashEnergy { 0%{filter:brightness(1);} 50%{filter:brightness(2);} 100%{filter:brightness(1);} }
  .task-block { background: #181818; border: 2px solid #ffaa00; border-radius: 12px; padding: 18px 12px; margin-bottom: 18px; width: 100%; text-align: center; box-shadow: 0 0 18px #ffaa0044; }
  .task-block h2 { margin: 0 0 8px 0; font-size: 1.5em; color: #ffaa00; }
  .task-block .highlight { color: #00ff66; font-weight: bold; }
  .drag-area { display: flex; gap: 12px; margin-bottom: 18px; justify-content: center; }
  .drag-piece { background: #222; color: #ffaa00; border: 2px solid #00ff66; border-radius: 8px; padding: 12px 18px; font-size: 1.2em; cursor: grab; transition: box-shadow 0.2s, transform 0.2s; box-shadow: 0 0 8px #00ff66; user-select: none; }
  .drag-piece.dragging { opacity: 0.5; transform: scale(1.1); }
  .halloween-pulse { animation: pulseGlow 1.2s infinite alternate; }
  @keyframes pulseGlow { from { box-shadow: 0 0 8px #ffaa00; } to { box-shadow: 0 0 24px #ffaa00, 0 0 8px #fff inset; } }
  .drop-zone { min-height: 48px; min-width: 220px; background: #111; border: 2px dashed #ffaa00; border-radius: 8px; color: #fff; font-size: 1.2em; display: flex; align-items: center; justify-content: center; margin-bottom: 12px; padding: 8px 12px; transition: box-shadow 0.3s, background 0.3s; }
  .halloween-border-glow { box-shadow: 0 0 16px #ffaa00, 0 0 8px #00ff66 inset; }
  .drop-zone.drop-animate { background: #222; box-shadow: 0 0 24px #ffaa00; }
  .success-flash { color: #00ff66; font-weight: bold; font-size: 1.2em; animation: popSuccess 0.7s; }
  @keyframes popSuccess { 0%{transform:scale(0.7);} 60%{transform:scale(1.2);} 100%{transform:scale(1);} }
  .mascot-bat { font-size: 2.2em; margin-top: 8px; cursor: pointer; transition: transform 0.2s; filter: drop-shadow(0 0 8px #ffaa00); }
  .mascot-bat.bat-flap { animation: batFlap 0.8s; }
  @keyframes batFlap { 0%{transform:rotate(0);} 20%{transform:rotate(-20deg);} 40%{transform:rotate(20deg);} 60%{transform:rotate(-20deg);} 80%{transform:rotate(20deg);} 100%{transform:rotate(0);} }
`;
document.head.appendChild(style);
