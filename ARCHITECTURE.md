# Architecture Overview

## 🏗️ System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                         Client                               │
│                  (Browser/Mobile/API Client)                 │
└─────────────────────┬───────────────────────────────────────┘
                      │ HTTP Requests
                      ▼
┌─────────────────────────────────────────────────────────────┐
│                    Express.js Server                         │
│  ┌───────────────────────────────────────────────────────┐  │
│  │              Middleware Layer                         │  │
│  │  • Helmet (Security Headers)                          │  │
│  │  • CORS (Cross-Origin Resource Sharing)               │  │
│  │  • Morgan (Request Logging)                           │  │
│  │  • Body Parser (JSON/URL Encoded)                     │  │
│  └───────────────────┬───────────────────────────────────┘  │
│                      ▼                                       │
│  ┌───────────────────────────────────────────────────────┐  │
│  │              Validation Layer                         │  │
│  │  • Zod Schema Validation                              │  │
│  │  • Input Sanitization                                 │  │
│  └───────────────────┬───────────────────────────────────┘  │
│                      ▼                                       │
│  ┌───────────────────────────────────────────────────────┐  │
│  │              Routes Layer                             │  │
│  │  • /health                                            │  │
│  │  • /api/inquiries (CRUD endpoints)                    │  │
│  └───────────────────┬───────────────────────────────────┘  │
│                      ▼                                       │
│  ┌───────────────────────────────────────────────────────┐  │
│  │              Controllers Layer                        │  │
│  │  • InquiryController                                  │  │
│  │    - create()                                         │  │
│  │    - getAll()                                         │  │
│  │    - getById()                                        │  │
│  │    - update()                                         │  │
│  │    - delete()                                         │  │
│  └───────────────────┬───────────────────────────────────┘  │
│                      ▼                                       │
│  ┌───────────────────────────────────────────────────────┐  │
│  │              Database Layer                           │  │
│  │  • Drizzle ORM                                        │  │
│  │  • Type-safe queries                                  │  │
│  │  • Connection pooling                                 │  │
│  └───────────────────┬───────────────────────────────────┘  │
└────────────────────────────────────────────────────────────┘
                       ▼
┌─────────────────────────────────────────────────────────────┐
│                    PostgreSQL Database                       │
│  ┌───────────────────────────────────────────────────────┐  │
│  │              inquiries table                          │  │
│  │  • id (SERIAL PRIMARY KEY)                            │  │
│  │  • name (VARCHAR)                                     │  │
│  │  • email (VARCHAR)                                    │  │
│  │  • mobile (VARCHAR)                                   │  │
│  │  • description (TEXT)                                 │  │
│  │  • created_at (TIMESTAMP)                             │  │
│  │  • updated_at (TIMESTAMP)                             │  │
│  └───────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
```

## 📊 Request Flow

### Example: Creating an Inquiry

```
1. Client Request
   POST /api/inquiries
   {
     "name": "John Doe",
     "email": "john@example.com",
     "mobile": "+1234567890",
     "description": "Inquiry about services"
   }
   
   ↓

2. Middleware Processing
   • Helmet: Adds security headers
   • CORS: Validates origin
   • Morgan: Logs request
   • Body Parser: Parses JSON
   
   ↓

3. Route Matching
   POST /api/inquiries → inquiry.routes.ts
   
   ↓

4. Validation
   • validate(createInquirySchema) middleware
   • Checks: name length, email format, mobile format, description length
   • If invalid: Returns 400 with error details
   
   ↓

5. Controller
   InquiryController.create()
   • Receives validated data
   • Adds timestamps
   
   ↓

6. Database Layer
   • Drizzle ORM builds SQL query
   • INSERT INTO inquiries (name, email, mobile, description, created_at, updated_at)
   • Returns inserted record
   
   ↓

7. Response
   {
     "success": true,
     "message": "Inquiry created successfully",
     "data": { ...inquiry }
   }
```

## 🔄 Data Flow Diagram

```
┌──────────┐
│  Client  │
└────┬─────┘
     │
     │ 1. HTTP Request
     ▼
┌─────────────────┐
│   app.ts        │  Entry point
│   - Middleware  │
│   - Routes      │
└────┬────────────┘
     │
     │ 2. Route to endpoint
     ▼
┌─────────────────┐
│ Routes Layer    │
│ inquiry.routes  │
└────┬────────────┘
     │
     │ 3. Validate input
     ▼
┌─────────────────┐
│  Validators     │
│  Zod schemas    │
└────┬────────────┘
     │
     │ 4. Execute logic
     ▼
┌─────────────────┐
│  Controllers    │
│  Business logic │
└────┬────────────┘
     │
     │ 5. Database query
     ▼
┌─────────────────┐
│  Drizzle ORM    │
│  Type-safe SQL  │
└────┬────────────┘
     │
     │ 6. Execute query
     ▼
┌─────────────────┐
│  PostgreSQL     │
│  Data storage   │
└────┬────────────┘
     │
     │ 7. Return data
     ▼
┌──────────┐
│  Client  │
└──────────┘
```

## 📦 Module Dependencies

```
index.ts
  └── app.ts
       ├── config/index.ts (Environment variables)
       ├── middleware/
       │    ├── errorHandler.ts
       │    └── validate.ts
       ├── routes/
       │    └── inquiry.routes.ts
       │         ├── controllers/inquiry.controller.ts
       │         │    └── db/index.ts
       │         │         └── db/schema.ts
       │         └── validators/inquiry.validator.ts
       └── db/
            ├── index.ts (Database connection)
            └── schema.ts (Table definitions)
```

## 🔐 Security Layers

```
1. Network Layer
   └── CORS: Restricts allowed origins

2. HTTP Layer
   └── Helmet: Security headers (XSS, CSP, etc.)

3. Application Layer
   ├── Input Validation: Zod schemas
   ├── Type Safety: TypeScript
   └── Error Handling: Centralized error handler

4. Database Layer
   ├── Parameterized queries (SQL injection prevention)
   ├── Connection pooling
   └── Environment-based credentials
```

## 🗂️ File Responsibility Matrix

| File/Folder | Responsibility | Dependencies |
|-------------|----------------|--------------|
| `index.ts` | Application entry point | app.ts, config |
| `app.ts` | Express app setup | All middleware, routes |
| `config/` | Configuration management | dotenv |
| `routes/` | Endpoint definitions | Controllers, validators |
| `controllers/` | Business logic | Database, schema |
| `validators/` | Input validation | Zod |
| `middleware/` | Cross-cutting concerns | Express |
| `db/schema.ts` | Database schema | Drizzle ORM |
| `db/index.ts` | Database connection | postgres, Drizzle |
| `db/migrate.ts` | Migration runner | Drizzle migrator |

## 🎯 Design Patterns Used

### 1. **MVC Pattern (Modified)**
- **Model**: `db/schema.ts` - Database schema
- **View**: JSON responses
- **Controller**: `controllers/` - Business logic

### 2. **Middleware Pattern**
- Request processing pipeline
- Reusable validation, error handling

### 3. **Repository Pattern (Implicit)**
- Database access abstracted through Drizzle ORM
- Type-safe queries

### 4. **Factory Pattern**
- Database connection factory
- Drizzle instance creation

### 5. **Singleton Pattern**
- Database connection (single instance)
- Configuration object

## 🔧 Technology Stack

```
┌─────────────────────────────────────┐
│         Application Layer           │
│  • TypeScript (Type Safety)         │
│  • Express.js (Web Framework)       │
│  • Zod (Validation)                 │
└─────────────────────────────────────┘
                 ↓
┌─────────────────────────────────────┐
│         Database Layer              │
│  • Drizzle ORM (Type-safe queries)  │
│  • postgres (Driver)                │
└─────────────────────────────────────┘
                 ↓
┌─────────────────────────────────────┐
│         Data Storage                │
│  • PostgreSQL (Relational DB)       │
└─────────────────────────────────────┘
```

## 📈 Scalability Considerations

### Current Architecture Supports:

1. **Horizontal Scaling**
   - Stateless API design
   - Can run multiple instances behind load balancer

2. **Database Connection Pooling**
   - Efficient connection management
   - Handles concurrent requests

3. **Modular Structure**
   - Easy to add new features
   - Separation of concerns

### Future Enhancements:

1. **Caching Layer**
   - Redis for frequently accessed data
   - Reduce database load

2. **Message Queue**
   - RabbitMQ/Redis for async operations
   - Background job processing

3. **Microservices**
   - Split into smaller services
   - Independent scaling

4. **API Gateway**
   - Rate limiting
   - Request routing
   - Authentication

## 🧪 Testing Strategy

```
Unit Tests
  └── Controllers, Validators, Middleware

Integration Tests
  └── API Endpoints with Test Database

End-to-End Tests
  └── Complete user flows
```

## 📊 Performance Optimizations

1. **Database**
   - Connection pooling
   - Indexed columns (id)
   - Efficient queries

2. **Application**
   - Async/await for non-blocking I/O
   - Minimal middleware stack
   - Efficient error handling

3. **Network**
   - Compression (can be added)
   - Caching headers (can be added)
   - Response streaming (for large datasets)

## 🔍 Monitoring Points

```
1. Application Metrics
   • Request rate
   • Response time
   • Error rate

2. Database Metrics
   • Query performance
   • Connection pool usage
   • Active connections

3. System Metrics
   • CPU usage
   • Memory usage
   • Disk I/O
```

## 🎨 Best Practices Implemented

✅ **Separation of Concerns**: Each layer has specific responsibility  
✅ **Type Safety**: TypeScript throughout  
✅ **Input Validation**: Zod schemas  
✅ **Error Handling**: Centralized error handler  
✅ **Security**: Helmet, CORS, validation  
✅ **Code Organization**: Modular structure  
✅ **Configuration Management**: Environment variables  
✅ **Database Migrations**: Version-controlled schema  
✅ **Logging**: Request logging with Morgan  
✅ **Documentation**: Comprehensive docs  

---

This architecture provides a solid foundation for building scalable, maintainable, and secure APIs.

