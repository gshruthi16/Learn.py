// static/games/chapter11_game.js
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
    task.innerHTML = `<h2>🕸️ Spellbook of Powers</h2>
      <p><b>Problem:</b> Create a dictionary of 3 spells and print the power of 'fire'.<br>
      <b>Task:</b> Print: <span class='highlight'>'fire 90'</span> (or any number for power).</p>
      <div style='margin-top:10px; color:#ffaa00;'><b>Hint:</b> Use a <code>dict</code> and <code>print()</code> the key and value.</div>`;
    container.appendChild(task);

    // Code input area
    const codeArea = document.createElement("textarea");
    codeArea.rows = 4;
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
      const response = await fetch("/run_code", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({ user_code: userCode })
      });
      const data = await response.json();
      const output = data.output.trim();
      const re = /^fire \d+$/;
      if (re.test(output)) {
        feedback.innerHTML = "<span class='success-flash'>🎉 Correct! You revealed the spell's power!</span>";
        localStorage.setItem("chaptersCompleted", 11);
      } else {
        feedback.innerHTML = "<span style='color:#ff4444'>❌ Not quite! Make sure you print the spell and its power.</span>";
      }
    };
});
