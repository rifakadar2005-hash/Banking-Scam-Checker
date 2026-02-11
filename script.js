function checkScam() {
  const activity = document.getElementById("activity").value.trim().toLowerCase();
  const amount = parseFloat(document.getElementById("amount").value);
  const type = document.getElementById("type").value;
  const output = document.getElementById("output");

  let suspicious = false;
  let messages = [];

  const keywords = ["unknown", "verify", "urgent", "foreign", "password", "otp"];

  keywords.forEach(word => {
    if(activity.includes(word)) {
      suspicious = true;
      messages.push(`Keyword detected: "${word}"`);
    }
  });

  if(type === "transaction" && !isNaN(amount) && amount > 1000) {
    suspicious = true;
    messages.push(`High transaction amount: $${amount}`);
  }

  if(type === "login" && (activity.includes("foreign") || activity.includes("unusual"))) {
    suspicious = true;
    messages.push("Suspicious login location/time detected");
  }

  if(type === "email" && (activity.includes("verify") || activity.includes("urgent"))) {
    suspicious = true;
    messages.push("Potential phishing email detected");
  }

  if(suspicious) {
    
    output.style.color = "#de2727";
    output.textContent = "⚠️ Potential Scam Detected:\n" + messages.join("\n");
  } else {
   
    output.style.color = "#03f886";
    output.textContent = "✅ Activity seems safe";
  }

  output.classList.remove("hidden");
}
