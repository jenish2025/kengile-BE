# Setup Checklist ✓

Use this checklist to ensure everything is set up correctly.

## 📋 Pre-Setup Checklist

- [ ] Node.js v18+ installed (`node --version`)
- [ ] npm installed (`npm --version`)
- [ ] PostgreSQL OR Docker installed
- [ ] Text editor/IDE ready (VS Code recommended)

## 🚀 Installation Checklist

- [ ] Navigate to project directory
- [ ] Run `npm install`
- [ ] Wait for dependencies to install (may take 1-2 minutes)
- [ ] Check for any installation errors

## 🗄️ Database Setup Checklist

### Option A: Docker (Recommended)
- [ ] Docker is running
- [ ] Run `docker-compose up -d`
- [ ] Check container is running: `docker-compose ps`
- [ ] Wait 5 seconds for PostgreSQL to initialize

### Option B: Local PostgreSQL
- [ ] PostgreSQL service is running
- [ ] Create database: `psql -U postgres -c "CREATE DATABASE kengile_db;"`
- [ ] Update `.env` with your credentials
- [ ] Test connection: `psql -U postgres -d kengile_db -c "SELECT 1;"`

## 🔧 Configuration Checklist

- [ ] `.env` file exists (created from `.env.example`)
- [ ] `DATABASE_URL` is set correctly
- [ ] `PORT` is set (default: 3000)
- [ ] `NODE_ENV` is set to "development"
- [ ] `ALLOWED_ORIGINS` is configured

## 📊 Migration Checklist

- [ ] Run `npm run db:generate`
- [ ] Check `drizzle/` folder was created
- [ ] Migration files exist in `drizzle/`
- [ ] Run `npm run db:migrate`
- [ ] No migration errors appear
- [ ] Verify table exists (optional): Use Drizzle Studio

## 🏃 Running the Application

- [ ] Run `npm run dev`
- [ ] Server starts without errors
- [ ] See "Server is running" message
- [ ] Note the port number (default: 3000)

## ✅ Verification Checklist

### 1. Health Check
- [ ] Open browser or use curl
- [ ] Visit `http://localhost:3000/health`
- [ ] See `{"success": true, "message": "Server is running"}`

### 2. Create Test Inquiry
```bash
curl -X POST http://localhost:3000/api/inquiries \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "mobile": "+1234567890",
    "description": "This is a test inquiry"
  }'
```

- [ ] Request succeeds (status 201)
- [ ] Response contains inquiry data
- [ ] `id` field is present
- [ ] Timestamps are present

### 3. Get All Inquiries
```bash
curl http://localhost:3000/api/inquiries
```

- [ ] Request succeeds (status 200)
- [ ] Response contains array of inquiries
- [ ] Test inquiry from step 2 is present

### 4. Get Inquiry by ID
```bash
curl http://localhost:3000/api/inquiries/1
```

- [ ] Request succeeds (status 200)
- [ ] Response contains single inquiry
- [ ] Data matches created inquiry

### 5. Update Inquiry
```bash
curl -X PUT http://localhost:3000/api/inquiries/1 \
  -H "Content-Type: application/json" \
  -d '{"description": "Updated description"}'
```

- [ ] Request succeeds (status 200)
- [ ] Description is updated
- [ ] `updatedAt` timestamp changed

### 6. Delete Inquiry
```bash
curl -X DELETE http://localhost:3000/api/inquiries/1
```

- [ ] Request succeeds (status 200)
- [ ] Inquiry is deleted
- [ ] Getting same ID returns 404

## 🧪 Validation Testing

### Test Invalid Email
```bash
curl -X POST http://localhost:3000/api/inquiries \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test",
    "email": "invalid-email",
    "mobile": "+1234567890",
    "description": "Test description"
  }'
```

- [ ] Request fails (status 400)
- [ ] Error message mentions email validation

### Test Short Name
```bash
curl -X POST http://localhost:3000/api/inquiries \
  -H "Content-Type: application/json" \
  -d '{
    "name": "A",
    "email": "test@example.com",
    "mobile": "+1234567890",
    "description": "Test description"
  }'
```

- [ ] Request fails (status 400)
- [ ] Error message mentions name length

### Test Invalid Mobile
```bash
curl -X POST http://localhost:3000/api/inquiries \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "mobile": "abc",
    "description": "Test description"
  }'
```

- [ ] Request fails (status 400)
- [ ] Error message mentions mobile validation

## 🔍 Optional Verification

### Drizzle Studio
- [ ] Run `npm run db:studio`
- [ ] Browser opens at `http://localhost:4983`
- [ ] Can see `inquiries` table
- [ ] Can view data in GUI

### Postman Collection
- [ ] Import `postman_collection.json`
- [ ] All endpoints are present
- [ ] Base URL is set correctly
- [ ] Can run requests from Postman

## 📝 Development Workflow Checklist

- [ ] Make code changes
- [ ] Server auto-restarts (hot reload)
- [ ] Test changes immediately
- [ ] Check console for errors
- [ ] Use Drizzle Studio to inspect data

## 🐛 Troubleshooting Checklist

If something doesn't work:

- [ ] Check Node.js version (v18+)
- [ ] Check if port 3000 is available
- [ ] Verify DATABASE_URL in `.env`
- [ ] Check PostgreSQL is running
- [ ] Check database exists
- [ ] Review console error messages
- [ ] Check `SETUP.md` for detailed instructions
- [ ] Review `GETTING_STARTED.md`

## 🎉 Success Criteria

You're all set when:

- [x] All dependencies installed
- [x] Database is running
- [x] Migrations completed
- [x] Server starts without errors
- [x] Health check returns success
- [x] Can create inquiries
- [x] Can read inquiries
- [x] Can update inquiries
- [x] Can delete inquiries
- [x] Validation works correctly

## 📚 Next Steps After Setup

- [ ] Read `ARCHITECTURE.md` to understand the system
- [ ] Explore the codebase in `src/`
- [ ] Try modifying the schema
- [ ] Add new fields to inquiries
- [ ] Create additional endpoints
- [ ] Implement authentication (future)
- [ ] Add tests (future)
- [ ] Deploy to production (future)

## 💡 Tips

- Keep the dev server running while coding
- Use Drizzle Studio to visualize data
- Check console logs for debugging
- Use Postman for API testing
- Read code comments for understanding

---

## ✅ Final Verification

If you can check all items in the "Success Criteria" section, your setup is complete and working perfectly!

**Congratulations! 🎉 Your API is ready to use!**

For questions, refer to:
- `GETTING_STARTED.md` - Quick start guide
- `README.md` - Complete documentation
- `SETUP.md` - Detailed setup instructions
- `ARCHITECTURE.md` - System architecture

