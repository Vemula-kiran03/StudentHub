\# StudentHub – Student Management System

StudentHub is a Student Management System developed using the MERN stack. It helps administrators manage student records through a simple and user-friendly dashboard.

## Features

- Dashboard displaying student statistics.
- Add new student records.
- View all registered students.
- Edit existing student details.
- Delete student records.
- Search students by name, email, or course.
- View available courses.
- MongoDB database integration.
- Responsive user interface.

## Technologies Used

| Technology | Purpose |
|---|---|
| MongoDB | Database |
| Express.js | Backend framework |
| React.js | Frontend framework |
| Node.js | Backend runtime |
| Vite | Frontend development tool |
| JavaScript | Application logic |
| CSS | User interface styling |
| Mongoose | MongoDB object modelling |

## Project Structure

```text
student-management-system/
│
├── backend/
│   ├── models/
│   │   └── Student.js
│   ├── routes/
│   │   └── studentRoutes.js
│   ├── server.js
│   ├── package.json
│   └── .env (created locally)
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   ├── package.json
│   └── index.html
│
├── screenshots/
├── .gitignore
└── README.md
```

## Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB Atlas account or local MongoDB installation
- Visual Studio Code

### 1. Clone the Repository

```bash
git clone https://github.com/Vemula-kiran03/StudentHub.git
cd StudentHub
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Replace the placeholder with your own MongoDB connection string. Never upload your actual `.env` file to GitHub.

Start the backend:

```bash
node --watch server.js
```

The backend runs at:

`http://localhost:5000`

### 3. Frontend Setup

Open a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed by Vite, usually:

`http://localhost:5173`

Keep both frontend and backend terminals running.

## API Endpoints

Base URL: `http://localhost:5000/api/students`

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/students | Add a student |
| GET | /api/students | Retrieve all students |
| PUT | /api/students/:id | Update a student |
| DELETE | /api/students/:id | Delete a student |

### Student Data Fields

- Name
- Email
- Course
- Year

Email addresses must be unique.

## Code0 Usage

Code0 was used as an AI coding assistant to review the project and identify potential improvements.

### Activity 1: Project Architecture Review

- **Task:** Review the MERN application architecture.
- **How Code0 helped:** Analysed frontend architecture, backend architecture, MongoDB integration, CRUD operations, and possible improvements.
- **Verification:** Compared observations with the actual project files.
- **Outcome:** Improved understanding of the application architecture.

### Activity 2: Code Quality and Security Review

- **Task:** Identify frontend, backend, and security improvements.
- **How Code0 helped:** Identified improvements related to API validation, error handling, CORS, authentication, and frontend accessibility.
- **Verification:** Reviewed recommendations against the existing source code.
- **Outcome:** Identified potential quality and security improvements.

### Activity 3: CRUD and API Testing Review

- **Task:** Review Add, View, Edit, and Delete operations.
- **How Code0 helped:** Analysed API routes and suggested functional test cases and edge cases.
- **Verification:** Compared suggestions with the existing implementation and manually tested CRUD functionality.
- **Outcome:** Prepared a testing checklist for CRUD operations.

### Activity 4: README Documentation Review

- **Task:** Review project documentation.
- **How Code0 helped:** Identified missing setup details, API documentation improvements, project structure clarifications, and incomplete Code0 activity records.
- **Verification:** Compared README information with actual project files and package configurations.
- **Outcome:** Received recommendations to improve documentation completeness and accuracy.

**Note:** Code0 provided analysis and recommendations. Suggestions were reviewed before being considered for the project.

## Testing

The following application functions were manually tested:

- Add student.
- View student records.
- Edit student details.
- Delete student records.
- Search student records.
- Navigate between Dashboard, Students, Courses, and Settings.

Frontend ESLint check was also executed successfully using:

```bash
npm run lint
```

## Future Enhancements

- User authentication and authorization.
- Improved backend validation.
- Pagination and sorting.
- Better error notifications.
- Deployment to a cloud platform.

## Author

**Vemula Kiran Kumar**

GitHub: https://github.com/Vemula-kiran03