
# TaskFlow – Smart Task Management System

## Project Overview

TaskFlow is a full-stack task management application developed using the MERN stack.

It helps users organize daily activities, manage deadlines, prioritize tasks and monitor productivity through an interactive dashboard.

## Features

- User registration and login
- JWT-based authentication
- Secure password hashing
- Create, view, update and delete tasks
- Task status management
- Low, Medium and High priority
- Deadline management
- Search and filter functionality
- Productivity statistics
- User-specific task management
- Responsive user interface

## Technologies Used

### Frontend
- React.js
- Vite
- Axios
- JavaScript
- CSS
- Lucide React

### Backend
- Node.js
- Express.js
- Mongoose

### Database
- MongoDB Atlas

### Security and Validation
- JWT
- bcryptjs
- Express Validator
- Helmet
- CORS

### Development Tools
- Visual Studio Code
- Code0 VS Code Extension
- GitHub Copilot
- Postman
- Git and GitHub

## Application Architecture

TaskFlow follows a frontend-backend architecture
with an MVC-inspired backend structure.

```text
TaskFlow/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
│
├── screenshots/
├── .gitignore
└── README.md
```

## Installation and Setup

### Prerequisites

- Node.js
- npm
- MongoDB Atlas account
- Git

### 1. Clone Repository

```bash
git clone https://github.com/Klu2300033583/TaskFlow
cd TaskFlow
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a .env file inside backend:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
CLIENT_URL=http://localhost:5173
```

Start the backend:

```bash
npm run dev
```

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
```

Create frontend/.env:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

Open http://localhost:5173 in your browser.

## API Endpoints

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/auth/register | Register user |
| POST | /api/auth/login | Login user |

### Task Management

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/tasks | Create task |
| GET | /api/tasks | Get user tasks |
| PUT | /api/tasks/:id | Update task |
| DELETE | /api/tasks/:id | Delete task |

Task APIs require JWT Bearer authentication.

## Database Structure

### User Collection

- name
- email
- password (hashed)
- createdAt
- updatedAt

### Task Collection

- title
- description
- status
- priority
- dueDate
- user
- createdAt
- updatedAt

## Screenshots

### Login Page

![Login](screenshots/login.png)

### Dashboard

![Dashboard](screenshots/dashboard.png)

### Task Creation

![Add Task](screenshots/add-task.png)

### MongoDB Database

![MongoDB Database View 1](screenshots/database1.png)

![MongoDB Database View 2](screenshots/database2.png)

## AI Development Experience – Code0

**Tool:** Code0 VS Code Extension with GitHub Copilot.

Code0 was used during development to assist with application understanding, architecture review, debugging, security analysis and testing.

### Activity 1 – Project Architecture and Code Review

**Task:** Reviewed the TaskFlow MERN architecture.

**Activities:**
- Analyzed React frontend and Express backend.
- Reviewed MongoDB integration and authentication.
- Examined JWT handling and password hashing.
- Reviewed user-specific task CRUD operations.
- Identified security and maintainability issues.

**Findings:**
- JWT storage in localStorage has XSS-related risks.
- Login APIs need rate limiting.
- JWT secret configuration needs startup validation.
- Task date comparison needs improvement.
- Duplicate email handling needs improvement.
- Task listing needs pagination.
- Unauthorized response handling needs consistency.
- Frontend ESLint reported three errors.

**Independent Verification:** Verified registration, login, task CRUD and database operations.

**Outcome:** Code0 provided review recommendations. No project files were modified during this review.




### Code0 Activity 2 – ESLint Debugging

**Tool:** Code0 VS Code Extension with GitHub Copilot.

**Task:** Identify and resolve frontend ESLint errors.

**Activities performed:**
- Identified and removed an unused Bell import.
- Resolved the React state-update-in-effect issue.
- Improved error handling by preserving the original error cause.
- Reviewed React hooks and effect dependencies.

**Independent Verification:**
- Executed `npm run lint`.
- Executed `npm run build`.
- Tested login and task management functionality.

**Outcome:** All three reported ESLint errors were resolved. The lint and build results were independently checked.

**File Modified:** frontend/src/App.jsx

**Evidence:**
![Code0 Activity 2](screenshots/code0-activity-2.png)
![ESLint Result](screenshots/code0-activity-2-lint.png)



### Code0 Activity 3 – Backend Security Review

**Tool:** Code0 VS Code Extension with GitHub Copilot.

**Task:** Review backend authentication, authorization and input security.

**Activities performed:**
- Reviewed JWT secret configuration.
- Examined duplicate email registration handling.
- Reviewed login rate limiting.
- Checked user-specific task authorization.
- Examined expired JWT handling.
- Reviewed password and request validation.

**Key Findings:**
- JWT secret startup validation was missing.
- Duplicate email race conditions could return HTTP 500.
- Login rate limiting was not implemented.
- Password byte-length validation needed improvement.
- Task ownership checks were already implemented.
- Expired JWT tokens were already rejected with HTTP 401.

**How Code0 Helped:**

Code0 analyzed the backend security implementation and generated a targeted improvement plan covering JWT configuration, duplicate registration handling, login throttling and input validation.

**Independent Verification:**

Reviewed the existing authentication middleware, task ownership filters and JWT verification behaviour.

**Outcome:**

The security review and proposed improvement plan were completed and approved. Implementation was blocked because the TaskFlow repository was not checked out in Code0's execution workspace. No backend security changes were applied through this plan.

**Evidence:**
![Code0 Backend Security Review](screenshots/code0-activity-3.png)

![Code0 Verification Review](screenshots/code0-activity-3-verification.png)


### Code0 Activity 4 – API Testing Assistance

**Tool:** Code0 VS Code Extension with GitHub Copilot.

**Task:** Prepare a comprehensive manual API testing plan.

**Activities performed:**
- Reviewed registration and login test scenarios.
- Examined JWT authorization requirements.
- Prepared CRUD API test cases.
- Reviewed invalid task IDs.
- Examined cross-user task access.
- Reviewed MongoDB persistence testing.
- Prepared expected HTTP response codes.

**Independent Verification:**

Used Postman to test authentication and task management APIs. Additional test results were documented separately.

**Outcome:**

Code0 generated a comprehensive 14-scenario API testing checklist. Registration, login, task creation, updating and deletion were independently tested using Postman during development. Additional test scenarios were identified for further validation.

**Evidence:**

![Code0 API Testing Plan](screenshots/code0-activity-4.png)



### Code0 Activity 5 – Frontend and Backend Integration Review

**Tool:** Code0 VS Code Extension with GitHub Copilot.

**Task:** Review the integration between React frontend, Express backend and MongoDB.

**Activities performed:**
- Reviewed Axios API configuration and base URL.
- Examined JWT token attachment to API requests.
- Reviewed user registration and login integration.
- Examined authentication state management.
- Reviewed dashboard task loading.
- Examined task creation, editing and deletion.
- Reviewed task status updates.
- Checked search and filtering functionality.
- Examined logout and token handling.
- Reviewed API error handling and frontend/backend validation.

**Key Findings:**

- Axios configuration is consistent with backend API routes.
- JWT Bearer tokens are attached to protected requests.
- Task operations use authenticated user ownership.
- Centralized handling of unauthorized responses could be improved.
- Loading and error states could be made more consistent.
- Server-side pagination would improve scalability.
- Frontend and backend validation rules should remain synchronized.

**Independent Verification:**

The application workflows had previously been tested using the browser and Postman. Code0's Activity 5 review itself was source-code inspection and did not execute the application.

**Outcome:**

Code0 completed a source-code integration review and identified potential improvements in authentication handling, API error management, task loading and validation consistency. The review did not execute the application or modify files.

**Evidence:**

![Code0 Frontend Backend Integration Review](screenshots/code0-activity-5.png)
![Code0 Frontend Backend Integration Review](screenshots/code0-activity-5[2].png)
![Code0 Frontend Backend Integration Review](screenshots/code0-activity-5[3].png)
![Code0 Frontend Backend Integration Review](screenshots/code0-activity-5[4].png)


## Testing

Manual testing was performed using Postman and the browser.

The tested workflows include:

- User registration
- User login
- Task creation
- Task retrieval
- Task updating
- Task deletion
- MongoDB persistence

Automated tests are not currently included.

## Known Limitations

- Automated unit and integration tests are not implemented.
- Email notifications are not implemented.
- Password reset functionality is not implemented.
- Advanced collaboration features are not included.

## Deployment

## Deployment

Frontend: [TaskFlow Live Website](https://task-flow-chi-liart.vercel.app/)

Backend: [TaskFlow API Health Check](https://taskflow-backend-4q6j.onrender.com/api/health)

GitHub Repository: [TaskFlow](https://github.com/Klu2300033583/TaskFlow)

## Security

- Passwords are hashed before database storage.
- Protected task APIs require JWT authentication.
- Credentials are stored in environment variables.
- Environment files are excluded from source control.

## Author

Developed as a Software Developer Intern technical assessment project.
