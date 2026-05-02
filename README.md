# Contact App

A modern contact management web application built with Node.js, Express, EJS and MongoDB.

## 🚀 Project Overview

This app provides a clean and functional interface for storing, viewing, editing, and deleting contact information. It uses server-side rendering for fast page delivery and a scalable database model to keep contact records organized.

## 🧩 Technologies

- Node.js
- Express 5
- EJS templating
- MongoDB with Mongoose
- dotenv for environment configuration
- nodemon for development workflow
- Bootstrap for responsive UI styling

## 💡 Core Logic

- `GET /` displays all contacts on the homepage.
- `GET /contact/:id` shows a single contact detail page.
- `GET /add-contact` renders the contact creation form.
- `POST /add-contact` saves a new contact to MongoDB.
- `GET /update-contact/:id` renders the edit form with the selected contact.
- `POST /update-contact/:id` updates the contact details in the database.
- `GET /delete-contact/:id` removes the contact from MongoDB.

## 🚀 Advancement and Value

This project demonstrates:

- Practical full-stack web development with Node.js and Express.
- Clean MVC-style organization using controllers, models, routes, views, and static assets.
- Effective use of Mongoose for schema-driven data modeling and validation.
- Responsive and user-friendly UI built with Bootstrap.
- A production-ready structure that can be extended with authentication, REST APIs, and deployment.

## 🎯 Why Hire This Developer

This repository shows a developer who can:

- Build end-to-end web applications using modern JavaScript and Node.js.
- Structure code clearly and maintainably across routes, controllers, models, and views.
- Integrate database logic and application logic with clean error handling.
- Deliver polished features that are easy to extend and deploy.

## 📁 Folder Structure

```
contact-app/
├── config/
│   └── database.js
├── controllers/
│   └── contact.controller.js
├── models/
│   └── contact.model.js
├── public/
│   ├── bootstrap.min.css
│   └── custom.css
├── routes/
│   └── contacts.routs.js
├── views/
│   ├── 404.ejs
│   ├── 500.ejs
│   ├── add-contact.ejs
│   ├── home.ejs
│   ├── show-contact.ejs
│   ├── update-contact.ejs
│   └── partials/
│       ├── footer.ejs
│       └── header.ejs
├── index.js
├── package.json
└── README.md
```

## ⚙️ Setup Instructions

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create a `.env` file if needed and configure MongoDB connection.

3. Run the app:
   ```bash
   npm start
   ```

