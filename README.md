# Kengile Inquiries API

A robust Node.js REST API for managing customer inquiries, built with Express, PostgreSQL, and Drizzle ORM.

## 🚀 Features

- **RESTful API** for CRUD operations on inquiries
- **PostgreSQL** database with Drizzle ORM
- **TypeScript** for type safety
- **Input validation** using Zod
- **Error handling** middleware
- **CORS** and security headers with Helmet
- **Request logging** with Morgan
- **Database migrations** support
- **Hot reload** in development mode

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18 or higher)
- **npm** or **yarn**
- **PostgreSQL** (v13 or higher)

## 🛠️ Installation

1. **Clone or navigate to the project directory:**

```bash
cd /home/bacancy/Projects/kengile-postgress-BE
```

2. **Install dependencies:**

```bash
npm install
```

3. **Setup environment variables:**

Create a `.env` file in the root directory:

```bash
cp .env.example .env
```

Edit the `.env` file with your configuration:

```env
PORT=3000
NODE_ENV=development
DATABASE_URL=postgresql://username:password@localhost:5432/kengile_db
ALLOWED_ORIGINS=http://localhost:3000,http://localhost:5173
```

4. **Setup PostgreSQL database:**

Create a new database:

```bash
# Login to PostgreSQL
psql -U postgres

# Create database
CREATE DATABASE kengile_db;

# Exit psql
\q
```

5. **Generate and run migrations:**

```bash
# Generate migration files
npm run db:generate

# Run migrations
npm run db:migrate
```

## 🏃 Running the Application

### Development Mode (with hot reload):

```bash
npm run dev
```

### Production Mode:

```bash
# Build the project
npm run build

# Start the server
npm start
```

The server will start on `http://localhost:3000` (or the port specified in your `.env` file).

## 📡 API Endpoints

### Health Check

```
GET /health
```

Returns server status.

### Inquiries

| Method | Endpoint              | Description              |
|--------|-----------------------|--------------------------|
| POST   | `/api/inquiries`      | Create a new inquiry     |
| GET    | `/api/inquiries`      | Get all inquiries        |
| GET    | `/api/inquiries/:id`  | Get inquiry by ID        |
| PUT    | `/api/inquiries/:id`  | Update inquiry by ID     |
| DELETE | `/api/inquiries/:id`  | Delete inquiry by ID     |

## 📝 API Usage Examples

### Create Inquiry

```bash
curl -X POST http://localhost:3000/api/inquiries \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john.doe@example.com",
    "mobile": "+1234567890",
    "description": "I would like to inquire about your services."
  }'
```

**Response:**

```json
{
  "success": true,
  "message": "Inquiry created successfully",
  "data": {
    "id": 1,
    "name": "John Doe",
    "email": "john.doe@example.com",
    "mobile": "+1234567890",
    "description": "I would like to inquire about your services.",
    "createdAt": "2025-12-01T10:30:00.000Z",
    "updatedAt": "2025-12-01T10:30:00.000Z"
  }
}
```

### Get All Inquiries

```bash
curl http://localhost:3000/api/inquiries
```

### Get Inquiry by ID

```bash
curl http://localhost:3000/api/inquiries/1
```

### Update Inquiry

```bash
curl -X PUT http://localhost:3000/api/inquiries/1 \
  -H "Content-Type: application/json" \
  -d '{
    "description": "Updated description for the inquiry."
  }'
```

### Delete Inquiry

```bash
curl -X DELETE http://localhost:3000/api/inquiries/1
```

## 🗄️ Database Schema

### Inquiries Table

| Column      | Type         | Constraints    |
|-------------|--------------|----------------|
| id          | SERIAL       | PRIMARY KEY    |
| name        | VARCHAR(255) | NOT NULL       |
| email       | VARCHAR(255) | NOT NULL       |
| mobile      | VARCHAR(20)  | NOT NULL       |
| description | TEXT         | NOT NULL       |
| created_at  | TIMESTAMP    | DEFAULT NOW()  |
| updated_at  | TIMESTAMP    | DEFAULT NOW()  |

## 🧪 Validation Rules

### Create/Update Inquiry

- **name**: 2-255 characters
- **email**: Valid email format, max 255 characters
- **mobile**: 10-20 characters, numbers and special chars (+, -, spaces, parentheses)
- **description**: Minimum 10 characters

## 📁 Project Structure

```
kengile-postgress-BE/
├── src/
│   ├── config/
│   │   └── index.ts              # Configuration management
│   ├── controllers/
│   │   └── inquiry.controller.ts # Business logic for inquiries
│   ├── db/
│   │   ├── index.ts              # Database connection
│   │   ├── migrate.ts            # Migration runner
│   │   └── schema.ts             # Database schema definitions
│   ├── middleware/
│   │   ├── errorHandler.ts       # Error handling middleware
│   │   └── validate.ts           # Validation middleware
│   ├── routes/
│   │   └── inquiry.routes.ts     # API routes
│   ├── validators/
│   │   └── inquiry.validator.ts  # Zod validation schemas
│   ├── app.ts                    # Express app configuration
│   └── index.ts                  # Application entry point
├── drizzle/                      # Migration files (generated)
├── .env.example                  # Environment variables template
├── .gitignore                    # Git ignore rules
├── drizzle.config.ts             # Drizzle configuration
├── package.json                  # Dependencies and scripts
├── tsconfig.json                 # TypeScript configuration
└── README.md                     # Project documentation
```

## 🔧 Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run db:generate` - Generate migration files
- `npm run db:migrate` - Run database migrations
- `npm run db:push` - Push schema changes directly to database
- `npm run db:studio` - Open Drizzle Studio (database GUI)
- `npm run lint` - Run ESLint
- `npm run format` - Format code with Prettier

## 🔐 Security Features

- **Helmet**: Security headers
- **CORS**: Configurable cross-origin resource sharing
- **Input Validation**: Zod schema validation
- **Error Handling**: Centralized error handling
- **Environment Variables**: Sensitive data protection

## 🐛 Error Handling

The API uses a centralized error handling system that returns consistent error responses:

```json
{
  "success": false,
  "message": "Error message here",
  "errors": [
    {
      "field": "email",
      "message": "Invalid email address"
    }
  ]
}
```

## 📊 Database Management

### Using Drizzle Studio

Drizzle Studio provides a GUI to view and manage your database:

```bash
npm run db:studio
```

This will open a web interface at `http://localhost:4983`

### Direct Schema Push (Development Only)

For quick schema changes in development:

```bash
npm run db:push
```

⚠️ **Warning**: This bypasses migrations and should only be used in development.

## 🚀 Deployment

### Environment Variables for Production

Ensure these are set in your production environment:

```env
NODE_ENV=production
PORT=3000
DATABASE_URL=postgresql://user:password@host:5432/database
ALLOWED_ORIGINS=https://yourdomain.com
```

### Build and Start

```bash
npm run build
npm start
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 👨‍💻 Author

Kengile Development Team

## 📞 Support

For support, email support@kengile.com or open an issue in the repository.

