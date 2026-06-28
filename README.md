# Personal CRM

A modern, full-stack **Personal CRM (Customer Relationship Management)** application built with the **MVC architecture**. This project helps users manage personal and professional relationships by organizing contacts, tracking interactions, scheduling meetings, setting reminders, maintaining journals, and viewing relationship analytics.

---

## 📖 Overview

Managing relationships can become difficult when conversations, meetings, and follow-ups are scattered across different apps.

**Personal CRM** provides one place to:

* Store contacts
* Track every interaction
* Schedule reminders
* Manage meetings and events
* Keep personal journals
* Receive notifications
* Analyze relationship activity
* Upload important attachments

Whether you're networking, managing clients, or simply keeping up with friends and colleagues, Personal CRM keeps everything organized.

---

# ✨ Features

## 🔐 Authentication

* User Registration
* Secure Login
* Passport Local Authentication
* Session Management

---

## 👥 Contact Management

* Create contacts
* Update contact details
* Delete contacts
* Search contacts
* Pagination
* Sorting
* Filters
* Tag contacts

---

## 💬 Interaction Tracking

Maintain a complete history of every interaction.

* Calls
* Meetings
* Emails
* Notes
* Follow-up history
* Timeline view

---

## ⏰ Reminders

Never miss an important follow-up.

* Create reminders
* Edit reminders
* Delete reminders
* Upcoming reminder dashboard
* Notification support

---

## 📅 Meetings & Events

Manage upcoming meetings and personal events.

* Schedule meetings
* Create events
* Calendar support
* Calendar Sync

---

## 📔 Journal

Keep personal notes for every relationship.

* Daily journals
* Private notes
* Relationship observations
* AI-generated summaries

---

## 📎 Attachments

Upload files directly to contacts.

Examples:

* Images
* Documents
* PDFs
* Contracts
* Business cards

---

## 🔔 Notifications

Receive alerts for:

* Upcoming reminders
* Meetings
* Follow-ups
* Activity updates

---

## 📊 Analytics Dashboard

Visualize relationship insights.

* Contact statistics
* Interaction frequency
* Reminder completion
* Activity overview
* AI insights

---

## 🤝 Team Collaboration

Collaborate with teammates.

* Shared contacts
* Shared activities
* Email integration
* WhatsApp reminders

---

# 🛠 Tech Stack

### Backend

* Node.js
* Express.js

### Database

* MongoDB
* Mongoose

### Authentication

* Passport.js
* Express Session

### Frontend

* EJS
* Bootstrap
* JavaScript

### File Upload

* Multer

### Architecture

* MVC (Model View Controller)

---

# 📂 Project Structure

```
Personal-CRM/
│
├── app.js
│
├── config/
├── controllers/
├── middleware/
├── models/
├── routes/
├── services/
├── utils/
│
├── public/
├── views/
├── seeders/
│
├── .env.example
├── package.json
└── README.md
```

---

# 🗄 Database Models

The application uses the following collections:

* User
* Contact
* Interaction
* Reminder
* Meeting
* Event
* Journal
* Attachment
* Notification
* ActivityLog
* Tag

---

# 🚀 Installation

## 1. Clone the repository

```bash
git clone https://github.com/your-username/personal-crm.git
```

## 2. Navigate to the project

```bash
cd personal-crm
```

## 3. Install dependencies

```bash
npm install
```

## 4. Create environment variables

Copy the example file:

```bash
cp .env.example .env
```

Configure:

```env
PORT=3000
MONGO_URI=your_mongodb_connection_string
SESSION_SECRET=your_secret_key
```

---

## 5. Seed the database

```bash
npm run seed
```

---

## 6. Start the development server

```bash
npm run dev
```

Visit:

```
http://localhost:3000
```

---

# 🧭 Application Workflow

### 1. Register or Log In

Create an account or log in securely.

↓

### 2. Create Contacts

Store information about people you want to manage.

↓

### 3. Record Interactions

Save every call, meeting, note, or email.

↓

### 4. Schedule Follow-ups

Create reminders and meetings.

↓

### 5. Upload Files

Attach documents or images.

↓

### 6. Review Analytics

Monitor activity, reminders, and relationship insights.

---

# ✅ Project Status

## MVP

* ✔ Authentication
* ✔ Contacts CRUD
* ✔ Interactions CRUD
* ✔ Reminders CRUD
* ✔ Dashboard

---

## Phase 2

* ✔ File Uploads
* ✔ Activity Logs
* ✔ Advanced Analytics
* ✔ Dark Mode

---

## Phase 3

* ✔ Calendar Sync
* ✔ REST API
* ✔ AI Insights
* ⏳ Mobile App (Planned)

---

# 🔮 Future Enhancements

* Email Integrations
* WhatsApp Reminders
* AI-generated Summaries
* Team Collaboration
* Mobile Application
* Push Notifications
* Cloud File Storage
* OAuth Login (Google/GitHub)

---

# 📸 Screenshots

Add screenshots here.

Example:

```
/screenshots

dashboard.png

contacts.png

analytics.png

reminders.png
```

---

# 🤝 Contributing

Contributions are welcome!

1. Fork the repository
2. Create a new branch

```bash
git checkout -b feature/new-feature
```

3. Commit your changes

```bash
git commit -m "Add new feature"
```

4. Push to GitHub

```bash
git push origin feature/new-feature
```

5. Open a Pull Request

---

# 📄 License

This project is licensed under the MIT License.

---

# 👨‍💻 Author

Developed with ❤️ as a full-stack MVC Personal CRM application.

If you found this project helpful, consider giving it a ⭐ on GitHub!
