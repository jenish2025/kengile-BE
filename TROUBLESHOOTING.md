# Troubleshooting Guide

## Common Issues and Solutions

### ❌ Error: "relation 'inquiries' does not exist"

**Problem:** The database table hasn't been created yet.

**Solution:**
```bash
# Step 1: Generate migration files
npm run db:generate

# Step 2: Run migrations to create the table
npm run db:migrate
```

**What happened:**
- The schema is defined in `src/db/schema.ts`
- But the actual table needs to be created in PostgreSQL
- Migrations create the table structure in the database

---

### ❌ Port Already in Use

**Problem:** Port 3000 or 3001 is already being used.

**Solution:**
1. Change the port in `.env`:
   ```env
   PORT=3002
   ```
2. Or change it in `src/config/index.ts`

---

### ❌ Database Connection Error

**Problem:** Cannot connect to PostgreSQL.

**Solution:**

1. **Check if PostgreSQL is running:**
   ```bash
   # For Docker
   docker-compose ps
   
   # For system PostgreSQL
   sudo systemctl status postgresql
   ```

2. **Start PostgreSQL if not running:**
   ```bash
   # Docker
   docker-compose up -d
   
   # System PostgreSQL
   sudo systemctl start postgresql
   ```

3. **Verify DATABASE_URL in `.env`:**
   ```env
   DATABASE_URL=postgresql://username:password@localhost:5432/kengile_db
   ```

4. **Check if database exists:**
   ```bash
   psql -U postgres -l
   ```

5. **Create database if missing:**
   ```bash
   psql -U postgres -c "CREATE DATABASE kengile_db;"
   ```

---

### ❌ Migration Errors

**Problem:** Migrations fail to run.

**Solution:**

1. **Check database connection first**

2. **For development, you can push schema directly:**
   ```bash
   npm run db:push
   ```
   ⚠️ **Warning:** This bypasses migrations. Use only in development.

3. **Reset migrations (if needed):**
   ```bash
   # Delete migration files
   rm -rf drizzle/
   
   # Regenerate
   npm run db:generate
   npm run db:migrate
   ```

---

### ❌ Dependencies Installation Issues

**Problem:** npm install fails or has errors.

**Solution:**
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm cache clean --force
npm install
```

---

### ❌ TypeScript Compilation Errors

**Problem:** Build fails with TypeScript errors.

**Solution:**
1. Check the error message
2. Verify all imports are correct
3. Run type checking:
   ```bash
   npx tsc --noEmit
   ```

---

### ❌ Validation Errors

**Problem:** API returns 400 validation errors.

**This is expected behavior!** The API validates all inputs.

**Example errors:**

1. **Invalid email:**
   ```json
   {
     "success": false,
     "message": "Validation failed",
     "errors": [
       {
         "field": "email",
         "message": "Invalid email address"
       }
     ]
   }
   ```

2. **Short name:**
   ```json
   {
     "field": "name",
     "message": "Name must be at least 2 characters"
   }
   ```

**Solution:** Send valid data according to the schema:
- `name`: 2-255 characters
- `email`: Valid email format
- `mobile`: 10-20 characters, numbers and +-()\s
- `description`: Minimum 10 characters

---

## 🔍 Debugging Tips

### Check Server Logs

The console shows detailed logs:
- Request information (Morgan)
- Error stack traces
- Database queries (in development)

### Use Drizzle Studio

Visual database management:
```bash
npm run db:studio
```
Opens at `http://localhost:4983`

### Test with curl

```bash
# Health check
curl http://localhost:3001/health

# Create inquiry
curl -X POST http://localhost:3001/api/inquiries \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","email":"test@example.com","mobile":"+1234567890","description":"Test description here"}'

# Get all inquiries
curl http://localhost:3001/api/inquiries
```

### Check Database Directly

```bash
# Connect to PostgreSQL
psql -U postgres -d kengile_db

# List tables
\dt

# View table structure
\d inquiries

# Query data
SELECT * FROM inquiries;

# Exit
\q
```

---

## 📋 Quick Checklist

When something doesn't work:

- [ ] Is PostgreSQL running?
- [ ] Does the database exist?
- [ ] Have migrations been run?
- [ ] Is the `.env` file configured correctly?
- [ ] Is the correct port being used?
- [ ] Are dependencies installed?
- [ ] Check console for error messages
- [ ] Is the data format valid?

---

## 🆘 Still Having Issues?

1. Check the error message carefully
2. Review the relevant documentation file:
   - `GETTING_STARTED.md` - Setup issues
   - `SETUP.md` - Configuration issues
   - `README.md` - API usage issues
   - `ARCHITECTURE.md` - Understanding the system

3. Common error patterns:
   - "relation does not exist" → Run migrations
   - "ECONNREFUSED" → Database not running
   - "port in use" → Change port
   - "validation failed" → Check input format

---

## 📝 Getting Help

If you're still stuck:

1. Check the error stack trace
2. Verify your environment setup
3. Test with the provided curl commands
4. Use Drizzle Studio to inspect the database
5. Review the code in `src/` for logic issues

---

## ✅ Verification Commands

Run these to verify everything is working:

```bash
# 1. Check Node.js version
node --version  # Should be v18+

# 2. Check if database is running
docker-compose ps  # or: sudo systemctl status postgresql

# 3. Check if table exists
psql -U postgres -d kengile_db -c "\dt"

# 4. Test API health
curl http://localhost:3001/health

# 5. Test creating an inquiry
curl -X POST http://localhost:3001/api/inquiries \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@example.com","mobile":"+1234567890","description":"Testing the API functionality"}'
```

All commands should succeed without errors.

