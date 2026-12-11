# StudyNex E-Learning Platform

StudyNex is a full-stack e-learning platform for browsing courses, managing lessons and assessments, tracking student progress, preparing for interviews, and using AI-assisted course support.

## Technology Stack

### Frontend

- React 19
- Vite
- React Router
- Tailwind CSS
- Axios
- Framer Motion
- Lucide React
- React Toastify

### Backend

- Node.js
- Express 5
- MongoDB
- Mongoose
- JSON Web Tokens
- bcryptjs
- Multer
- pdf-parse
- Zod

### AI

- LangChain
- Ollama
- MongoDB vector retrieval
- Optional Groq fallback

---

## Features

### Public

- Browse courses and course details
- Read blogs and resources
- Explore interview-preparation topics
- Submit contact requests
- Register and log in

### Student

- View a personal dashboard
- Enroll in courses
- Open lessons and track completed lessons
- View course progress
- Take timed tests
- Submit tests and review results
- View test history
- Ask AI questions about enrolled courses

### Administrator

- Manage the admin dashboard
- Create, edit, and delete courses
- Upload, edit, reorder, and delete lesson PDFs
- View enrolled students
- Create, edit, and delete tests
- Generate AI quiz drafts
- Index lesson content for AI
- View and manage contact messages

---

## User Roles and Access

| Feature | Public | Student | Admin |
|---|:---:|:---:|:---:|
| Browse public pages | ✅ | ✅ | ✅ |
| Register and log in | ✅ | ✅ | ✅ |
| Student dashboard | — | ✅ | — |
| Enroll in courses | — | ✅ | — |
| View lessons and track progress | — | ✅ | — |
| Take tests and view results | — | ✅ | — |
| Ask AI about a course | — | ✅ | — |
| Admin dashboard | — | — | ✅ |
| Manage courses and lessons | — | — | ✅ |
| Manage tests | — | — | ✅ |
| Generate AI quiz drafts | — | — | ✅ |
| Manage contact messages | — | — | ✅ |

---

## Project Structure

```text
backend/
  config/
  controllers/
  middleware/
  models/
  routes/
  services/ai/
  uploads/lessons/
  utils/
  server.js

frontend/
  public/
  src/
    components/
    context/
    data/
    pages/
    topicContent/
    App.jsx
    main.jsx
```

---

## Getting Started

### Prerequisites

- Node.js 18+
- npm
- MongoDB
- Ollama for local AI features

### 1. Clone the Project

```bash
git clone https://github.com/Madhavising/e-learning.git
cd e-learning
```

### 2. Install Dependencies

```bash
cd backend
npm install

cd ../frontend
npm install
```

### 3. Configure the Backend

Create `backend/.env`:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
NODE_ENV=development
FRONTEND_PROD_URL=http://localhost:5173

OLLAMA_URL=http://127.0.0.1:11434
OLLAMA_EMBED_MODEL=nomic-embed-text
AI_MIN_COSINE=0.45
GROQ_API_KEY=optional_groq_api_key
```

### 4. Run the Application

Start the backend:

```bash
cd backend
npm run dev
```

Start the frontend in another terminal:

```bash
cd frontend
npm run dev
```

Open `http://localhost:5173`.

---

## Authentication

- New registrations are assigned the `student` role.
- Passwords are hashed using bcrypt.
- Protected API routes use JWT access tokens.
- Refresh sessions use HTTP-only cookies.
- Frontend and backend routes verify the user's role.

---

## Database Seed Scripts

To create the initial admin or sample courses:

```bash
cd backend
node utils/seedAdmin.js
node utils/seedCourses.js
```

Change the seed credentials before deploying.

---

## Available Scripts

### Backend

```bash
npm run dev
npm start
```

### Frontend

```bash
npm run dev
npm run build
npm run preview
npm run lint
```

---

## API Areas

- `/api/auth` — registration, login, refresh, logout
- `/api/courses` — courses and student enrollments
- `/api/lessons` — lesson management and completion
- `/api/tests` — test management and attempts
- `/api/dashboard` — student and admin dashboards
- `/api/ai` — course AI and quiz generation
- `/api/contact` — contact submissions and admin management

---

## Contributing

1. Fork the repository.
2. Create a feature branch.
3. Make your changes.
4. Run the frontend build and lint checks.
5. Submit a pull request.

## License

No license is currently specified. Add a `LICENSE` file before public reuse or distribution.
