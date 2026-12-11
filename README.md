# StudentHub – Student Management System

## 1. Project Overview

StudentHub is a Student Management System developed using the MERN stack. It provides a simple interface for managing student information, including adding, viewing, updating, deleting, and searching student records.

The application uses MongoDB to store student information and React to provide an interactive user interface.

## 2. Features

- Dashboard with student and course statistics.
- Add new student records.
- View all registered students.
- Update existing student information.
- Delete student records.
- Search students by name, email, or course.
- View available courses and registered student counts.
- Settings page with application information.
- MongoDB database integration.
- Form validation.

## 3. Technologies Used

| Technology | Purpose |
|---|---|
| MongoDB | Database |
| Express.js | Backend framework |
| React.js | Frontend library |
| Node.js | JavaScript runtime |
| Mongoose | MongoDB object modeling |
| CSS | Application styling |
| Lucide React | Icons |

## 4. Project Structure

```text
student-management-system/
│
├── backend/
│   ├── models/
│   │   └── Student.js
│   ├── routes/
│   │   └── studentRoutes.js
│   ├── .env
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── package.json
│   └── index.html
│
├── .gitignore
└── README.md
```

## 5. Installation and Setup

### Prerequisites

- Node.js
- npm
- MongoDB Atlas account or local MongoDB installation
- Visual Studio Code

### Step 1: Clone the Repository

```bash
git clone https://github.com/Vemula-kiran03/StudentHub.git
```

### Step 2: Backend Setup

Open a terminal and navigate to the backend folder:

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Start the backend:

```bash
node --watch server.js
```

Backend runs at:

`http://localhost:5000`

### Step 3: Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
```

Start the frontend:

```bash
npm run dev
```

Frontend runs at:

`http://localhost:5173`

## 6. API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/students | Add a student |
| GET | /api/students | Retrieve all students |
| PUT | /api/students/:id | Update a student |
| DELETE | /api/students/:id | Delete a student |

## 7. Screenshots

Application screenshots will be added in the `screenshots` folder.

- Dashboard
- Student Management
- Add Student Form
- Courses Page
- Settings Page

## 8. Code0 Usage Documentation

Document 3–5 actual Code0 activities completed during development.

For each activity, include:

- Task or prompt given to Code0.
- How Code0 helped.
- How the suggested solution was independently verified.
- Final outcome.

Only include activities you actually performed using Code0.

## 9. Future Enhancements

- User authentication and authorization.
- Student profile management.
- Export student records.
- Improved dashboard analytics.
- Pagination for large student datasets.

## 10. Author

Developed as a MERN Stack Student Management System project.
