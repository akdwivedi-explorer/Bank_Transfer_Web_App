# 💳 Simple Bank Transfer System

The **Simple Bank Transfer System** is a lightweight, secure web application that simulates one of the most essential banking functions:  
➡️ **Direct, real-time money transfers between users.**

With a clean user interface and robust backend architecture, it allows customers to manage their funds seamlessly while giving administrators full visibility into transaction activities.  

For this project, the **Frontend** is already given, so the main focus is on building the **Backend**.

---

## 🚀 Tech Stack

### Backend Application Architecture
- **Backend**: Secure RESTful APIs with user authentication & role-based access control  
- **Database**: Persistent data storage and transaction logging  
- **Authentication**: Token-based (e.g., JWT) for secure sessions  

---

## ✨ Key Features

### 👤 Customer Dashboard
- **Secure Registration & Login**
  - Users can register with their name, email, and password.  
  - Every new account is initialized with a **₹10,000 balance**.  
  - Secure token-based login system ensures protected user sessions.  

- **Real-Time Money Transfer**
  - View current balance upon login.  
  - Transfer money to any other registered user via a dynamic dropdown.  
  - Transfers are validated and processed **instantly**.  
  - Prevents overdrafts: users cannot send more than their balance.  

---

## 🔄 How It Works: User Flow

### 1. Onboarding
- Register 3 users: **One Admin, Two Customers** (e.g., Customer A & Customer B).  

### 2. Customer Action
- Customer A logs in → sees balance: **₹10,000**  
- Selects Customer B → Enters **₹500** → Clicks **Send Money**  
- System processes transfer →  
  - Customer A’s new balance: **₹9,500**  
  - Customer B’s new balance: **₹10,500**  

### 3. Admin Oversight
- Admin logs in → Sees a new log entry:  

Customer A sent ₹500 to Customer B
On: [Date and Time]

---

## 🏆 Highlights
- Secure user sessions with role-based routing  
- Smooth multi-step money transfer logic  
- Fully auditable transaction history  
- Practical full-stack example of real-time state change  

---

## 📸 Screenshots

Add screenshots of the project below:

### 1. Customer Login & Transfer  
<img width="1069" height="712" alt="Screenshot 2025-09-30 at 3 34 08 PM" src="https://github.com/user-attachments/assets/959cb638-7d55-4de0-bf04-beb06897e8cf" />
<img width="1077" height="603" alt="Screenshot 2025-09-30 at 3 33 53 PM" src="https://github.com/user-attachments/assets/58678363-0313-4433-867d-9ceb2e5865c6" />
<img width="862" height="648" alt="Screenshot 2025-09-30 at 3 36 07 PM" src="https://github.com/user-attachments/assets/bee74c1f-c6ae-4893-8388-e0153b056fea" />
<img width="817" height="620" alt="Screenshot 2025-09-30 at 3 36 36 PM" src="https://github.com/user-attachments/assets/b844d64f-2c5b-488b-8d7d-e52ca2f6dbfb" />

### 2. Admin Oversight Panel  
<img width="1045" height="559" alt="Screenshot 2025-09-30 at 3 35 39 PM" src="https://github.com/user-attachments/assets/87399250-471c-45fa-90a9-9b712f169e07" />

---

## ⚡ Getting Started

1. Clone the repository:
 ```bash
 git clone https://github.com/your-username/simple-bank-transfer.git
 cd simple-bank-transfer
```
Install dependencies:
```bash
npm install
```
Configure environment variables in .env:
```bash
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```
Start the backend server:
```bash
node server.js
```
## 📌 Future Enhancements
Add email notifications for transactions
Implement account statements & download options
Introduce multiple account types (Savings, Current)
## 👨‍💻 Author
Developed by Ashutosh Dwivedi 🚀
