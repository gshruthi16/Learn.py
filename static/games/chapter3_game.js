// static/games/chapter3_game.js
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
    task.innerHTML = `<h2>🔮 Sorcerer's Age Check</h2>
      <p><b>Problem:</b> You are a sorcerer at the entrance of a magical forest. Ask the user for their age and print a message:<br>
      - If under 18: <span class='highlight'>'You are a young sorcerer!'</span><br>
      - Otherwise: <span class='highlight'>'You are a master wizard!'</span></p>
      <div style='margin-top:10px; color:#ffaa00;'><b>Hint:</b> Use <code>input()</code> to get the age, <code>int()</code> to convert it, and <code>if/else</code> to decide the message.</div>`;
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
      // Simulate input for testing
      const codeWithInput = userCode.replace(/input\([^)]+\)/g, '"15"');
      const response = await fetch("/run_code", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({ user_code: codeWithInput })
      });
      const data = await response.json();
      const output = data.output.trim();
      if (output === "You are a young sorcerer!") {
        feedback.innerHTML = "<span class='success-flash'>🎉 Correct! You checked the age like a true sorcerer!</span>";
        localStorage.setItem("chaptersCompleted", 3);
      } else if (output === "You are a master wizard!") {
        feedback.innerHTML = "<span class='success-flash'>🎉 Correct! You checked the age like a true sorcerer!</span>";
        localStorage.setItem("chaptersCompleted", 3);
      } else {
        feedback.innerHTML = "<span style='color:#ff4444'>❌ Not quite! Make sure your message matches the format and logic.</span>";
      }
    };
});
