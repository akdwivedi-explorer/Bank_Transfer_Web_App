async function apiRequest(endpoint, method = "GET", body = null) {
  const headers = {
    "Content-Type": "application/json",
  };

  const token = localStorage.getItem("token");
  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  const config = {
    method,
    headers,
  };

  if (body) {
    config.body = JSON.stringify(body);
  }

  try {
    const response = await fetch(endpoint, config);
    // Always try to parse JSON, even for errors, as the server sends JSON messages
    return await response.json();
  } catch (error) {
    console.error("API Request Error:", error);
    return { message: "Network error or server is unavailable." };
  }
}

function getCurrentUser() {
  const token = localStorage.getItem("token");
  if (!token) return null;
  try {
    // Relies on the global jwt_decode function from the CDN script
    return jwt_decode(token);
  } catch {
    // If token is invalid, remove it to prevent login loops
    localStorage.removeItem("token");
    return null;
  }
}

/**
 * Logs the user out by clearing the token from localStorage and redirecting.
 */
function logout() {
  localStorage.removeItem("token");
  window.location.href = "/login.html";
}