# 📋 ComplainHub — AI-Powered Complaint Management System

A full-stack **MERN** (MongoDB, Express.js, React, Node.js) application that allows users to register complaints online. The system uses **Google Gemini AI** to classify complaint priority, generate automated responses, recommend departments, and summarize complaints.

## 🚀 Features

- ✅ **Complaint Registration** — Submit complaints with name, email, title, description, category, and location
- ✅ **Complaint Tracking** — View, filter, search, and update complaint status
- ✅ **AI-Based Analysis** — Automatic priority detection, department recommendation, complaint summary, and auto-generated response
- ✅ **Secure Authentication** — JWT-based auth with bcrypt password hashing
- ✅ **Protected Routes** — Frontend and backend route protection
- ✅ **Responsive Design** — Modern dark theme with glassmorphism UI
- ✅ **RESTful API** — Well-structured Express.js API with validation and error handling

## 🛠️ Tech Stack

| Layer      | Technology                     |
|------------|-------------------------------|
| Frontend   | React (Vite), React Router    |
| Backend    | Node.js, Express.js           |
| Database   | MongoDB Atlas (Mongoose)      |
| AI         | Google Gemini API             |
| Auth       | JWT, bcryptjs                 |
| HTTP       | Axios                         |
| Deployment | Render                        |

## 📁 Folder Structure

```
complaint-system/
├── client/                # React Frontend
│   ├── src/
│   │   ├── components/    # Reusable UI components
│   │   ├── pages/         # Page components
│   │   ├── context/       # Auth context
│   │   ├── services/      # API service
│   │   ├── App.jsx        # Root component
│   │   └── index.css      # Design system
│   └── package.json
├── server/                # Express Backend
│   ├── config/            # DB connection
│   ├── controllers/       # Route handlers
│   ├── middleware/         # Auth, validation, errors
│   ├── models/            # Mongoose schemas
│   ├── routes/            # API routes
│   ├── utils/             # AI service
│   ├── server.js          # Entry point
│   └── package.json
├── .gitignore
└── README.md
```

## 📡 API Endpoints

### Auth
| Method | Endpoint           | Description          |
|--------|-------------------|----------------------|
| POST   | /api/auth/register | Register new user    |
| POST   | /api/auth/login    | Login & get JWT      |
| GET    | /api/auth/me       | Get user profile     |

### Complaints
| Method | Endpoint                          | Description            |
|--------|----------------------------------|------------------------|
| POST   | /api/complaints                   | Add complaint          |
| GET    | /api/complaints                   | Get all complaints     |
| GET    | /api/complaints/:id               | Get by ID              |
| PUT    | /api/complaints/:id               | Update status          |
| DELETE | /api/complaints/:id               | Delete complaint       |
| GET    | /api/complaints/search?location=X | Search by location     |
| GET    | /api/complaints/filter?category=X | Filter by category     |

### AI
| Method | Endpoint         | Description           |
|--------|-----------------|----------------------|
| POST   | /api/ai/analyze  | AI complaint analysis |

## ⚙️ Setup & Installation

### Prerequisites
- Node.js v18+
- MongoDB Atlas account
- Google Gemini API key ([Get free key](https://ai.google.dev))

### 1. Clone Repository
```bash
git clone https://github.com/your-username/complaint-system.git
cd complaint-system
```

### 2. Setup Backend
```bash
cd server
npm install
```

Create `.env` file in `/server`:
```env
PORT=5000
NODE_ENV=development
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
GEMINI_API_KEY=your_gemini_api_key
CLIENT_URL=http://localhost:5173
```

### 3. Setup Frontend
```bash
cd client
npm install
```

### 4. Run Development
```bash
# Terminal 1 - Backend
cd server && npm run dev

# Terminal 2 - Frontend
cd client && npm run dev
```

## 🧪 Test Cases

| Test Case              | Expected Output              |
|-----------------------|------------------------------|
| Add valid complaint    | Complaint stored successfully|
| Missing title field    | Validation error             |
| Invalid email          | Error message                |
| Filter by location     | Matching complaints          |
| Valid login            | Token generated              |
| Invalid password       | Unauthorized error           |
| Access without token   | Access denied                |
| AI analysis            | Priority + Department + Summary |

## 🌐 Deployment

- **Frontend**: Deployed on Render (Static Site)
- **Backend**: Deployed on Render (Web Service)
- **Database**: MongoDB Atlas

## 👨‍💻 Author

Built as part of MERN Stack Development coursework.

## 📄 License

MIT License
