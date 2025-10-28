function toggleExplain() {
    const box = document.getElementById("explanation-box");
    box.classList.toggle("hidden");
  }
  
  document.addEventListener("DOMContentLoaded", () => {
    const runBtn = document.getElementById("run-btn");
    if (runBtn) {
      runBtn.addEventListener("click", async () => {
        const userCode = document.getElementById("user_code").value;
        const response = await fetch("/run_code", {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: new URLSearchParams({ user_code: userCode })
        });
        const data = await response.json();
        document.getElementById("output-box").textContent = data.output;
      });
    }
  });
  