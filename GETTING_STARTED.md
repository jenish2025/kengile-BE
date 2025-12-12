# Getting Started with Kengile Inquiries API

Welcome! This guide will help you get the API up and running in minutes.

## 📋 Prerequisites Checklist

Before starting, make sure you have:

- [ ] Node.js (v18 or higher) - Check with: `node --version`
- [ ] npm (comes with Node.js) - Check with: `npm --version`
- [ ] PostgreSQL (v13 or higher) OR Docker - Check with: `psql --version` or `docker --version`

## 🚀 Quick Start (5 Minutes)

### Option A: Using Docker (Recommended - Easiest)

```bash
# 1. Navigate to project directory
cd /home/bacancy/Projects/kengile-postgress-BE

# 2. Install dependencies
npm install

# 3. Start PostgreSQL with Docker
docker-compose up -d

# 4. Wait a few seconds for PostgreSQL to start, then generate migrations
npm run db:generate

# 5. Run migrations
npm run db:migrate

# 6. Start the development server
npm run dev
```

✅ **Done!** Your API is now running at `http://localhost:3000`

### Option B: Using Existing PostgreSQL

```bash
# 1. Navigate to project directory
cd /home/bacancy/Projects/kengile-postgress-BE

# 2. Install dependencies
npm install

# 3. Create database
psql -U postgres -c "CREATE DATABASE kengile_db;"

# 4. Update .env file with your PostgreSQL credentials
# Edit DATABASE_URL in .env file

# 5. Generate migrations
npm run db:generate

# 6. Run migrations
npm run db:migrate

# 7. Start the development server
npm run dev
```

✅ **Done!** Your API is now running at `http://localhost:3000`

### Option C: Using Makefile (If you have make installed)

```bash
# Complete setup in one command
make setup

# Start development server
make dev
```

## 🧪 Test Your API

### 1. Health Check

```bash
curl http://localhost:3000/health
```

Expected response:
```json
{
  "success": true,
  "message": "Server is running",
  "timestamp": "2025-12-01T10:30:00.000Z"
}
```

### 2. Create Your First Inquiry

```bash
curl -X POST http://localhost:3000/api/inquiries \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john.doe@example.com",
    "mobile": "+1234567890",
    "description": "I would like to know more about your services."
  }'
```

Expected response:
```json
{
  "success": true,
  "message": "Inquiry created successfully",
  "data": {
    "id": 1,
    "name": "John Doe",
    "email": "john.doe@example.com",
    "mobile": "+1234567890",
    "description": "I would like to know more about your services.",
    "createdAt": "2025-12-01T10:30:00.000Z",
    "updatedAt": "2025-12-01T10:30:00.000Z"
  }
}
```

### 3. Get All Inquiries

```bash
curl http://localhost:3000/api/inquiries
```

### 4. View Your Data in Drizzle Studio (Optional)

```bash
npm run db:studio
```

This opens a web interface at `http://localhost:4983` where you can view and manage your data.

## 📁 Project Files Overview

| File/Folder | Purpose |
|-------------|---------|
| `src/` | Source code directory |
| `src/index.ts` | Application entry point |
| `src/app.ts` | Express app configuration |
| `src/db/schema.ts` | Database schema definition |
| `src/controllers/` | Business logic |
| `src/routes/` | API route definitions |
| `src/middleware/` | Express middleware |
| `src/validators/` | Input validation schemas |
| `.env` | Environment variables (create from .env.example) |
| `package.json` | Dependencies and scripts |
| `tsconfig.json` | TypeScript configuration |
| `drizzle.config.ts` | Drizzle ORM configuration |

## 🔧 Common Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server with hot reload |
| `npm run build` | Build for production |
| `npm start` | Start production server |
| `npm run db:generate` | Generate migration files |
| `npm run db:migrate` | Run database migrations |
| `npm run db:studio` | Open Drizzle Studio |
| `docker-compose up -d` | Start PostgreSQL container |
| `docker-compose down` | Stop PostgreSQL container |

## 🎯 API Endpoints Quick Reference

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/health` | Health check |
| POST | `/api/inquiries` | Create inquiry |
| GET | `/api/inquiries` | Get all inquiries |
| GET | `/api/inquiries/:id` | Get inquiry by ID |
| PUT | `/api/inquiries/:id` | Update inquiry |
| DELETE | `/api/inquiries/:id` | Delete inquiry |

## 🐛 Troubleshooting

### Port 3000 is already in use

Change the port in `.env`:
```env
PORT=3001
```

### Database connection error

1. Check if PostgreSQL is running:
   ```bash
   # For Docker
   docker-compose ps
   
   # For system PostgreSQL
   sudo systemctl status postgresql
   ```

2. Verify DATABASE_URL in `.env` file

3. Ensure database exists:
   ```bash
   psql -U postgres -l
   ```

### Migration errors

If migrations fail, you can push the schema directly (development only):
```bash
npm run db:push
```

### Dependencies installation issues

Clear npm cache and reinstall:
```bash
rm -rf node_modules package-lock.json
npm cache clean --force
npm install
```

## 📚 Next Steps

1. **Explore the API**
   - Import `postman_collection.json` into Postman
   - Try all CRUD operations
   - Test validation by sending invalid data

2. **Understand the Code**
   - Read through `src/` files
   - Check how validation works in `src/validators/`
   - See how controllers handle business logic

3. **Customize**
   - Add more fields to the inquiry schema
   - Create additional endpoints
   - Implement authentication

4. **Deploy**
   - Set up production environment
   - Configure environment variables
   - Deploy to your hosting platform

## 📖 Documentation

- **README.md** - Complete documentation
- **SETUP.md** - Detailed setup instructions
- **PROJECT_SUMMARY.md** - Project overview and architecture
- **This file** - Quick getting started guide

## 💡 Tips

1. **Hot Reload**: The dev server automatically restarts when you change files
2. **Type Safety**: TypeScript will catch errors before runtime
3. **Database GUI**: Use Drizzle Studio to visually manage your data
4. **Validation**: All inputs are validated - try sending invalid data to see error messages
5. **Logs**: Check the console for request logs and errors

## 🎉 You're Ready!

Your API is set up and ready to use. Start building amazing features!

Need help? Check the other documentation files or review the code comments.

Happy coding! 🚀

