// static/games/chapter4_game.js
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
    task.innerHTML = `<h2>👻 Ghost Parade</h2>
      <p><b>Problem:</b> You are the ghost parade leader. Print 'Trick or Treat!' 10 times to start the parade.<br>
      <b>Task:</b> Use a loop to print the message 10 times.</p>
      <div style='margin-top:10px; color:#ffaa00;'><b>Hint:</b> Use a <code>for</code> or <code>while</code> loop and <code>print()</code>.</div>`;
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
      // Check for 10 lines of 'Trick or Treat!'
      const output = data.output.trim().split(/\r?\n/);
      const correct = output.length === 10 && output.every(line => line === "Trick or Treat!");
      if (correct) {
        feedback.innerHTML = "<span class='success-flash'>🎉 Correct! The ghost parade begins!</span>";
        localStorage.setItem("chaptersCompleted", 4);
      } else {
        feedback.innerHTML = "<span style='color:#ff4444'>❌ Not quite! Make sure you print the message exactly 10 times.</span>";
      }
    };
});
