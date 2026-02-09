# Task Management Fullstack Application

A simple Task Management application with React (Frontend), Node.js Express (Backend), and PostgreSQL Database.

## 📋 Requirements

- Node.js v18+ and npm/yarn
- PostgreSQL (or using pgAdmin4)
- Git (optional)

## 📂 Project Structure

```
anradus-fullstack-test/
├── be-anradus/          # Backend (Express + Prisma)
│   ├── src/
│   │   └── index.js     # Server entry point
│   ├── prisma/
│   │   └── schema.prisma # Database schema
│   ├── .env             # Environment variables
│   └── package.json
└── fe-anradus/          # Frontend (React + Vite)
    ├── src/
    │   ├── App.jsx
    │   ├── components/
    │   ├── services/
    │   └── main.jsx
    ├── vite.config.js
    └── package.json
```

## 🚀 Setup & Installation

### 1️⃣ PostgreSQL Database Setup

**Using pgAdmin4:**

1. Open pgAdmin4
2. Right-click on "Servers" → "Create" → "Server"
3. "General" tab:
   - Name: `Local Server`
4. "Connection" tab:
   - Host: `localhost`
   - Port: `5432`
   - Username: `postgres`
   - Password: `password` (or your PostgreSQL password)
5. Click "Save"

6. Right-click on server → "Create" → "Database"
   - Database name: `task_management_db`
   - Owner: `postgres`
7. Click "Save"

**Or if you already have PostgreSQL running:**

```bash
# Login to PostgreSQL
psql -U postgres

# Inside psql shell:
CREATE DATABASE task_management_db;
```

### 2️⃣ Setup Environment Variables

**File: `be-anradus/.env`**

Make sure it exists (should already be created):

```env
DATABASE_URL="postgresql://postgres:password@localhost:5432/task_management_db"
NODE_ENV="development"
PORT=3001
```

⚠️ **IMPORTANT**: Replace `password` with your PostgreSQL password if different!

### 3️⃣ Install Backend Dependencies

```bash
# Navigate to backend folder
cd be-anradus

# Install packages
npm install

# Generate Prisma Client
npm run prisma:generate

# Run migration (creates tables in database)
npm run prisma:migrate

# To verify, open Prisma Studio:
npm run prisma:studio
# (Will open http://localhost:5555)
```

### 4️⃣ Install Frontend Dependencies

```bash
# Navigate to frontend folder (from root project)
cd fe-anradus

# Install packages
npm install
```

## ▶️ Running the Application

### Start Backend (Terminal 1)

```bash
cd be-anradus
npm run dev
```

Expected output:
```
✓ Server running on http://localhost:3001
✓ API documentation at http://localhost:3001/api/health
```

### Start Frontend (Terminal 2)

```bash
cd fe-anradus
npm run dev
```

Expected output:
```
VITE v5.0.8  ready in 123 ms

➜  Local:   http://localhost:3000/
```

### Access the Application

Open your browser and go to: **http://localhost:3000**

## 📡 API Endpoints

Backend provides REST API at `http://localhost:3001/api`:

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Health check |
| GET | `/api/tasks` | Get all tasks |
| GET | `/api/tasks/:id` | Get single task |
| POST | `/api/tasks` | Create new task |
| PUT | `/api/tasks/:id` | Update task |
| DELETE | `/api/tasks/:id` | Delete task |

### Example Requests:

**Create Task (POST)**
```bash
curl -X POST http://localhost:3001/api/tasks \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Buy groceries",
    "description": "Milk, bread, eggs",
    "priority": "high"
  }'
```

**Update Task (PUT)**
```bash
curl -X PUT http://localhost:3001/api/tasks/1 \
  -H "Content-Type: application/json" \
  -d '{
    "completed": true,
    "priority": "low"
  }'
```

## 🎨 Application Features

✅ **CRUD Operations**
- Create: Add new task
- Read: View all tasks
- Update: Edit task or mark complete
- Delete: Remove task

✅ **Task Management**
- Title & Description
- Priority Levels (Low, Medium, High)
- Completion Status
- Timestamps (Created & Updated)

✅ **User Interface**
- Responsive Design
- Priority Color Coding
- Real-time Updates
- Edit Inline Functionality
- Confirmation Dialog for Delete

## 🔧 Troubleshooting

### "Cannot connect to database"
- Make sure PostgreSQL is running
- Verify `DATABASE_URL` in `.env` matches your credentials
- Test connection: `psql -U postgres -h localhost`

### Frontend cannot connect to Backend
- Make sure backend is running on port 3001
- Check CORS settings in `be-anradus/src/index.js`
- Check browser console for error messages

### Port already in use
```bash
# For backend (Windows)
netstat -ano | findstr :3001

# For frontend (Windows)
netstat -ano | findstr :3000

# Kill process (replace PID from results above)
taskkill /PID <PID> /F
```

### Prisma migration error
```bash
cd be-anradus

# Reset database (warning: data will be deleted)
npx prisma migrate reset

# Or create new migration
npx prisma migrate dev --name init
```

## 📦 Tech Stack

- **Frontend**: React 18, Vite, Axios, CSS3
- **Backend**: Node.js, Express, Prisma ORM, Cors
- **Database**: PostgreSQL
- **Tools**: pgAdmin4, VS Code, Terminal/CMD

## 🎯 Meeting Technical Test Requirements

✅ Full Stack Developer Role  
✅ Design & develop frontend + backend  
✅ Translate requirements into working solution  
✅ Use clean, maintainable code  
✅ API integration  
✅ Database management (PostgreSQL + Prisma)  
✅ CORS & system integration  
✅ Research & problem-solving  
✅ Team-ready structure & documentation  

## 💡 Extensible Architecture

This application is designed to be easily extended:

- **Add Features**: Add new fields in `prisma/schema.prisma` → `prisma migrate dev`
- **Improve UI**: Modify components in `fe-anradus/src/components/`
- **Add Validation**: Extend validation logic in backend before create/update
- **Authentication**: Add JWT authentication if needed
- **Testing**: Add Jest for unit testing

## 📝 Notes

- Database will be automatically created when `npm run prisma:migrate` is run
- Dummy data can be added via API or Prisma Studio
- Hot-reload is active in development mode for both frontend and backend

---

**Happy Coding!** 🚀
