document.getElementById("check").addEventListener("click", async () => {
  const review = document.getElementById("review").value.trim();
  const resultDiv = document.getElementById("result");
  const loader = document.getElementById("loader");

  resultDiv.classList.add("hidden");

  if (!review) {
    resultDiv.textContent = "⚠️ Please enter a review!";
    resultDiv.className = "result fake";
    resultDiv.classList.remove("hidden");
    return;
  }

  loader.classList.remove("hidden");

  try {
    const response = await fetch("http://127.0.0.1:5000/predict", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ review })
    });

    const data = await response.json();
    loader.classList.add("hidden");
    resultDiv.classList.remove("hidden");

    // 🌟 Base Prediction
    const baseText = `${data.prediction} (${data.confidence.toFixed(1)}% confidence)`;

    // 🧠 Add Explainable Words
    const important =
      data.important_words && data.important_words.length > 0
        ? `<p class="xai"><strong>Key words:</strong> ${data.important_words.join(", ")}</p>`
        : "";

    // ✏️ Add Counterfactual Review
    const counter =
      data.counterfactual && !data.counterfactual.includes("No minimal")
        ? `<p class="cf"><strong>Counterfactual:</strong> "${data.counterfactual}"</p>`
        : `<p class="cf-none">No counterfactual change found.</p>`;

    // 🧩 Final Render
    resultDiv.innerHTML = `
      <div class="main-result">${baseText}</div>
      ${important}
      ${counter}
    `;

    // 🎨 Style classes
    if (data.prediction.toLowerCase().includes("fake")) {
      resultDiv.className = "result fake";
    } else {
      resultDiv.className = "result genuine";
    }
  } catch (error) {
    loader.classList.add("hidden");
    resultDiv.textContent = "❌ Unable to connect to AI model.";
    resultDiv.className = "result fake";
    resultDiv.classList.remove("hidden");
  }
});
