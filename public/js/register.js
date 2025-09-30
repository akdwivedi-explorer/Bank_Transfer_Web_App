document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("#registerForm");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    // Create a FormData object to send multipart data (text and files)
    const formData = new FormData();
    
    // Append all the form fields to the FormData object
    formData.append('name', document.querySelector("#name").value.trim());
    formData.append('email', document.querySelector("#email").value.trim());
    formData.append('password', document.querySelector("#password").value.trim());
    formData.append('role', document.querySelector("#role").value);
    
    // Get the file from the input and append it
    const profilePictureFile = document.querySelector("#profilePicture").files[0];
    formData.append('profilePicture', profilePictureFile);

    // --- UPDATE THE API CALL ---
    // We can't use our apiRequest helper because it's designed for JSON.
    // We need to make a custom fetch call for FormData.
    try {
      const res = await fetch("/auth/register", {
        method: "POST",
        body: formData, // Send the FormData object directly
        // DO NOT set the 'Content-Type' header. The browser does it automatically
        // for FormData and includes the necessary 'boundary'.
      });

      const data = await res.json();

      if (res.ok) {
        alert("✅ " + data.message);
        window.location.href = "login.html";
      } else {
        alert("❌ " + data.message);
      }
    } catch (error) {
      alert("❌ An error occurred during registration.");
      console.error(error);
    }
  });
});