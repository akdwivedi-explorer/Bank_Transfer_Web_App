// public/js/login.js (with debugging)

document.addEventListener("DOMContentLoaded", async () => {
  // This part is for auto-redirecting already logged-in users.
  const token = localStorage.getItem("token");
  if (token) {
    try {
      const user = jwt_decode(token);
      window.location.href = user.role === "admin" ? "admin.html" : "customer.html";
      return;
    } catch {
      localStorage.removeItem("token");
    }
  }

  const form = document.querySelector("#loginForm");

  // This is the function we need to debug.
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    console.log("✅ 1. Submit event fired!"); // DEBUG

    const email = document.querySelector("#email").value.trim();
    const password = document.querySelector("#password").value.trim();
    console.log("✅ 2. Data collected:", { email, password }); // DEBUG

    console.log("⏳ 3. Sending request to API..."); // DEBUG
    const res = await apiRequest("/auth/login", "POST", { email, password });

    // THIS IS THE MOST IMPORTANT LOG. It shows what the server actually sent back.
    console.log("📬 4. Raw response from server:", res); // DEBUG

    // Check the response from the server
    if (res && res.message === "Login successful" && res.token) {
      console.log("👍 5. Success condition met. Saving token and redirecting..."); // DEBUG
      localStorage.setItem("token", res.token);
      const user = jwt_decode(res.token);
      alert("✅ Login successful!");
      if (user.role === "admin") {
        window.location.href = "admin.html";
      } else {
        window.location.href = "customer.html";
      }
    } else {
      console.log("👎 6. Success condition NOT met. Showing error alert."); // DEBUG
      // Use the message from the response, or a default message if the response is malformed.
      alert("❌ " + (res ? res.message : "An unknown error occurred."));
    }
  });
});