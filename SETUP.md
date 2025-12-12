# Quick Setup Guide

Follow these steps to get your Kengile Inquiries API up and running:

## Step 1: Install Dependencies

```bash
npm install
```

## Step 2: Configure Database

1. Make sure PostgreSQL is running on your system
2. Create a new database:

```bash
# Login to PostgreSQL
psql -U postgres

# Create database
CREATE DATABASE kengile_db;

# Exit
\q
```

3. Update the `.env` file with your database credentials:

```env
DATABASE_URL=postgresql://your_username:your_password@localhost:5432/kengile_db
```

## Step 3: Generate and Run Migrations

```bash
# Generate migration files from schema
npm run db:generate

# Apply migrations to database
npm run db:migrate
```

## Step 4: Start the Development Server

```bash
npm run dev
```

The server will start at `http://localhost:3000`

## Step 5: Test the API

### Health Check:
```bash
curl http://localhost:3000/health
```

### Create an Inquiry:
```bash
curl -X POST http://localhost:3000/api/inquiries \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "mobile": "+1234567890",
    "description": "This is a test inquiry to verify the API is working."
  }'
```

### Get All Inquiries:
```bash
curl http://localhost:3000/api/inquiries
```

## Troubleshooting

### Database Connection Issues

If you get a database connection error:
1. Verify PostgreSQL is running: `sudo systemctl status postgresql`
2. Check your DATABASE_URL in `.env`
3. Ensure the database exists: `psql -U postgres -l`

### Port Already in Use

If port 3000 is already in use, change the PORT in `.env`:
```env
PORT=3001
```

### Migration Errors

If migrations fail:
1. Check database credentials
2. Ensure the database exists
3. Try pushing schema directly (dev only): `npm run db:push`

## Next Steps

- Explore the API using Postman or any HTTP client
- Use Drizzle Studio to view your data: `npm run db:studio`
- Check the README.md for complete API documentation

