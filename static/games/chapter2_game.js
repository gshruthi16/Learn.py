// static/games/chapter2_game.js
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
    task.innerHTML = `<h2>🧪 Potion Master</h2>
      <p><b>Problem:</b> You are a potion master. Ask the user for their spooky name and age, then greet them with a message.<br>
      <b>Task:</b> Print: <span class='highlight'>'Welcome Dracula! You are 999 years old!'</span> (use any name/age you like)</p>
      <div style='margin-top:10px; color:#ffaa00;'><b>Hint:</b> Use <code>input()</code> to get user input and <code>print()</code> to display the message. Use string formatting or concatenation.</div>`;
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
      const codeWithInput = userCode.replace(/input\([^)]+\)/g, '"Dracula"').replace(/input\([^)]+\)/g, '"999"');
      const response = await fetch("/run_code", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({ user_code: codeWithInput })
      });
      const data = await response.json();
      // Accept any name/age
      const output = data.output.trim();
      const re = /^Welcome .+! You are \d+ years old!$/;
      if (re.test(output)) {
        feedback.innerHTML = "<span class='success-flash'>🎉 Correct! You greeted a spooky guest!</span>";
        localStorage.setItem("chaptersCompleted", 2);
      } else {
        feedback.innerHTML = "<span style='color:#ff4444'>❌ Not quite! Make sure your message matches the format.</span>";
      }
    };
});
