Auth-Mern1: Full-Stack Authentication System
A secure, responsive authentication application built using the MERN stack. This project implements industry-standard security practices for user registration, login, and profile management.

🚀 Features
Secure Registration: User data validation and password hashing using Bcrypt.

JWT Authentication: Stateless session management using JSON Web Tokens stored in cookies.

Global State: Centralized user data management using React Context API to prevent prop-drilling.

Responsive UI: Built with React (Vite) and styled for a clean, user-friendly experience.

Real-time Feedback: Integrated React-Hot-Toast for instant form validation and error notifications.

🛠️ Tech Stack
Frontend: React.js (Vite), Axios, React Router DOM, React Hot Toast.

Backend: Node.js, Express.js.

Database: MongoDB Atlas with Mongoose ODM.

Security: JSON Web Tokens (JWT), Bcrypt.js.

📦 Installation & Setup
Clone the repository:

Bash
git clone https://github.com/JAY-KARMUR/Auth-Mern1.git
Backend Setup:

Navigate to the server folder.

Install dependencies: npm install.

Create a .env file and add your MONGO_URL and JWT_SECRET.

Start the server: npm start.

Frontend Setup:

Navigate to the client folder.

Install dependencies: npm install.

Start the development server: npm run dev.

🛡️ Key Learnings
Managed CORS configurations to allow secure communication between different ports.

Resolved asynchronous "pending" request bugs by optimizing Promise handling in auth helpers.