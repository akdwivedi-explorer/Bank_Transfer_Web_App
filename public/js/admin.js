// public/js/admin.js (The Final, Correct, and Robust Version)

document.addEventListener("DOMContentLoaded", async () => {
  // 1. --- Security Check ---
  // Get the current user from the token and ensure they are an admin.
  const user = getCurrentUser();
  if (!user || user.role !== "admin") {
    alert("Access Denied. Please login as an admin.");
    window.location.href = "login.html";
    return; // Stop the script if the user is not an authorized admin
  }

  // 2. --- Get HTML Element References ---
  const transactionLogList = document.querySelector("#allPayments");
  const logoutBtn = document.querySelector("#logoutBtn");
  const pageTitle = document.querySelector("h2"); // Get the H2 element for a better UX

  // 3. --- Attach Event Listeners ---
  logoutBtn.addEventListener("click", logout);

  // 4. --- Main Data-Loading Function ---
  async function loadTransactionLogs() {
    // Call the API endpoint to get the list of all transactions
    const transactions = await apiRequest("/payments/transactions");

    // This robust check is the most important part of the script.
    // It verifies that the API call was successful and returned an array before proceeding.
    if (transactions && Array.isArray(transactions)) {
      // --- SUCCESS PATH ---
      transactionLogList.innerHTML = ""; // Clear any previous content
      pageTitle.textContent = "All User Transaction Logs"; // Update the title

      if (transactions.length > 0) {
        // If there are transactions, loop through them and display them
        transactions.forEach((t) => {
          const li = document.createElement("li");

          // Safely get the names, providing a fallback if sender/recipient data is missing
          const senderName = t.senderId ? t.senderId.name : "N/A";
          const recipientName = t.recipientId ? t.recipientId.name : "N/A";
          
          li.innerHTML = `
            <div>
              <strong>${senderName}</strong> sent <strong>₹${t.amount.toLocaleString()}</strong> to <strong>${recipientName}</strong>
            </div>
            <div class="timestamp">
              On: ${new Date(t.createdAt).toLocaleString()}
            </div>
          `;
          transactionLogList.appendChild(li);
        });
      } else {
        // If the array is empty, it means no transactions have occurred yet.
        transactionLogList.innerHTML = "<li>No transactions have been made yet.</li>";
      }
    } else {
      // --- FAILURE PATH ---
      // If the API response is not an array, it's an error object.
      // Display the actual error message from the server in an alert.
      const errorMessage = transactions ? transactions.message : "An unknown error occurred while fetching logs.";
      alert("❌ Error: " + errorMessage);
      pageTitle.textContent = "Error Loading Data";
      transactionLogList.innerHTML = `<li>Failed to load transaction logs. Please check the console.</li>`;
    }
  }

  // 5. --- Initial Call ---
  // Call the function to load the transaction logs when the page first loads.
  loadTransactionLogs();
});