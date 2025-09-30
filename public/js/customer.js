// public/js/customer.js (Updated)

document.addEventListener("DOMContentLoaded", async () => {
  // 1. --- Security and User Check ---
  // Get the current user's data from the token, which now includes the profile picture path.
  const user = getCurrentUser();

  if (!user || user.role !== "customer") {
    alert("Access Denied. Please login as a customer to view this page.");
    window.location.href = "login.html";
    return;
  }

  // 2. --- Get References to HTML Elements ---
  const container = document.querySelector(".container");
  const logoutBtn = document.querySelector("#logoutBtn");
  const transferForm = document.querySelector("#transferForm");
  const recipientSelect = document.querySelector("#recipient");
  const amountInput = document.querySelector("#transferAmount");

  // 3. --- Display Initial User Information ---

  // --- NEW: Block to display the profile picture ---
  if (user.profilePicturePath) {
    const profileImg = document.createElement('img');
    // The path from the database (e.g., "uploads\image-123.jpg") needs to be
    // accessible by the browser. Our server.js makes this possible.
    // Note: We replace backslashes with forward slashes for URL compatibility.
    profileImg.src = user.profilePicturePath.replace(/\\/g, "/"); 
    profileImg.alt = "Profile Picture";
    
    // Some basic styling for the profile picture
    profileImg.style.width = '100px';
    profileImg.style.height = '100px';
    profileImg.style.borderRadius = '50%'; // Make it circular
    profileImg.style.objectFit = 'cover'; // Prevent image stretching
    profileImg.style.display = 'block';
    profileImg.style.margin = '0 auto 1rem'; // Center the image
    
    // Insert the image at the top of the container, right after the H1 title.
    container.insertBefore(profileImg, container.children[1]);
  }
  // --- END OF NEW BLOCK ---

  // Create and display the user's current balance.
  const balanceElem = document.createElement("h3");
  balanceElem.id = "balanceDisplay";
  balanceElem.textContent = `Balance: ₹${user.balance.toLocaleString()}`;
  // Insert the balance element after the newly added profile picture (or after the H1 if no picture exists)
  container.insertBefore(balanceElem, container.children[2]); 

  // 4. --- Attach Event Listeners ---
  logoutBtn.addEventListener("click", logout);

  transferForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const recipientId = recipientSelect.value;
    const amount = amountInput.value;

    if (!recipientId || !amount || Number(amount) <= 0) {
      alert("❌ Please enter a valid recipient and amount.");
      return;
    }

    const res = await apiRequest("/payments/transfer", "POST", { recipientId, amount });

    if (res.message === "Transfer successful!") {
      alert("✅ " + res.message);
      document.querySelector("#balanceDisplay").textContent = `Balance: ₹${res.newBalance.toLocaleString()}`;
      transferForm.reset();
    } else {
      alert("❌ " + (res.message || "An unknown error occurred."));
    }
  });

  // 5. --- Function to Load Dynamic Data ---
  async function loadUsersForTransfer() {
    const users = await apiRequest("/payments/users");
    console.log("Response from /payments/users:", users); // Keep for debugging

    if (users && Array.isArray(users) && users.length > 0) {
      users.forEach((u) => {
        const option = document.createElement("option");
        option.value = u._id;
        option.textContent = u.name;
        recipientSelect.appendChild(option);
      });
    }
  }

  // 6. --- Initial Function Calls ---
  loadUsersForTransfer();
});