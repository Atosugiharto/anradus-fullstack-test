# Backend - Task Management API

REST API for Task Management application using Express.js and Prisma ORM with PostgreSQL database.

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Generate Prisma Client
npm run prisma:generate

# 3. Run migrations
npm run prisma:migrate

# 4. Start development server
npm run dev
```

Server will run on `http://localhost:3001`

## Available Scripts

- `npm run dev` - Start with hot-reload (development)
- `npm start` - Start production server
- `npm run prisma:generate` - Generate Prisma Client
- `npm run prisma:migrate` - Run database migrations
- `npm run prisma:studio` - Open Prisma Studio GUI

## API Endpoints

All endpoints start with `/api`

### Tasks
- `GET /tasks` - Get all tasks
- `GET /tasks/:id` - Get specific task
- `POST /tasks` - Create new task
- `PUT /tasks/:id` - Update task
- `DELETE /tasks/:id` - Delete task

### Health
- `GET /health` - Server health check

## Environment Variables

Create `.env` file:

```env
DATABASE_URL="postgresql://username:password@localhost:5432/task_management_db"
NODE_ENV="development"
PORT=3001
```

## Database Schema

- **Task Model**
  - `id` (Int, Primary Key)
  - `title` (String, Required)
  - `description` (String, Optional)
  - `completed` (Boolean, Default: false)
  - `priority` (String, Default: "medium")
  - `createdAt` (DateTime, Auto)
  - `updatedAt` (DateTime, Auto)

## Structure

```
src/
├── index.js     # Main server file with all routes
prisma/
├── schema.prisma # Database schema
.env            # Environment variables
```

## Technologies

- Express.js 4.18
- Prisma ORM 5.7
- PostgreSQL
- CORS enabled
- ES Modules

---

More details: See [SETUP.md](../SETUP.md) in root folder
