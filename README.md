# React Extensible User CRUD App

A simple React CRUD application built using Material UI and JSON Server.

This application allows managing users with Create, Read, Update and Delete functionality and is designed with future extensibility in mind.

---

## 🚀 Features

- Create User
- View Users
- Update User
- Delete User
- Form Validation
- Dark / Light Mode UI
- Toast Notifications
- Serial Number Table
- Config Driven Form (Extensible)

---

## 🧩 Extensibility (Main Highlight)

The form is built using a configuration-driven architecture.

This allows adding new fields like:

- Date of Birth
- Address
- Gender
- etc.

WITHOUT rewriting UI logic.

---

## ➕ How To Add New Field

Go to:

src/config/formFields.ts

Add new object:

Example:

{
  name: "dob",
  label: "Date of Birth",
  type: "date",
  required: true
}

That's it ✅  
Form UI updates automatically.

No need to modify:

❌ Form component  
❌ Validation logic  
❌ Table logic  

---

## ⚙️ Setup Instructions

### 1. Install dependencies

npm install

---

### 2. Run Frontend

npm run dev

---

### 3. Run Mock Backend (JSON Server)

If json-server is not installed globally, run:

npx json-server --watch db.json --port 5000

This will start mock API at:

http://localhost:5000/users

---

## 📂 Sample db.json

If db.json is not present, create it in root folder:

{
  "users": []
}

---

## 🌐 API

Using JSON Server for mock API.

Base URL:

http://localhost:5000/users

Supports:

GET /users  
POST /users  
PUT /users/:id  
DELETE /users/:id  

---

## 🧠 Design Decisions

- Used Material UI for clean UI
- Config-based form for scalability
- Reusable components
- Single form handles create & update
- Async API handling
- Toast feedback for UX

---

## 🛠 Tech Stack

- React
- TypeScript
- Material UI
- JSON Server
- React Toastify

---

## 📦 Deployment

Deployed using Vercel.

---

## 📌 Assumptions

- JSON Server used as mock backend
- IDs auto generated
- API expected to support CRUD endpoints

---
