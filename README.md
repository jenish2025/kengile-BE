# Futuristic Bacancy Backend API

A robust Node.js backend application built with Express.js and MongoDB for handling landing page inquiries.

## Features

- ✅ RESTful API architecture
- ✅ MongoDB with Mongoose ODM
- ✅ Input validation with express-validator
- ✅ Security best practices (Helmet, CORS)
- ✅ Error handling middleware
- ✅ Request logging with Morgan
- ✅ Environment-based configuration
- ✅ Duplicate inquiry prevention (rate limiting per email)
- ✅ Clean code structure following MVC pattern

## Project Structure

```
futuristic-bacancy-BE/
├── src/
│   ├── config/
│   │   ├── config.js          # Application configuration
│   │   └── database.js        # MongoDB connection
│   ├── controllers/
│   │   └── inquiryController.js
│   ├── middlewares/
│   │   ├── errorHandler.js    # Global error handler
│   │   └── validate.js        # Validation middleware
│   ├── models/
│   │   └── Inquiry.js         # Inquiry schema
│   ├── routes/
│   │   ├── index.js           # Route aggregator
│   │   └── inquiryRoutes.js   # Inquiry routes
│   ├── utils/
│   │   ├── ApiError.js        # Custom error class
│   │   ├── ApiResponse.js     # Standard response format
│   │   └── asyncHandler.js    # Async error wrapper
│   ├── validators/
│   │   └── inquiryValidator.js
│   ├── app.js                 # Express app setup
│   └── server.js              # Server entry point
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (v4.4 or higher)
- npm or yarn

## Installation

1. Clone the repository:
```bash
cd /home/bacancy/Projects/futuristic-bacancy-BE
```

2. Install dependencies:
```bash
npm install
```

3. Create environment file:
```bash
cp .env.example .env
```

4. Configure your `.env` file:
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/futuristic-bacancy
ALLOWED_ORIGINS=http://localhost:3000
```

## Running the Application

### Development Mode (with auto-reload):
```bash
npm run dev
```

### Production Mode:
```bash
npm start
```

The server will start on `http://localhost:5000`

## API Endpoints

### Health Check
```
GET /api/health
```

### Create Inquiry
```
POST /api/inquiries
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "phoneNumber": "+1234567890",
  "description": "I'm interested in your services"
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "statusCode": 201,
  "message": "Inquiry submitted successfully. We will get back to you soon!",
  "data": {
    "inquiry": {
      "id": "...",
      "name": "John Doe",
      "email": "john@example.com",
      "phoneNumber": "+1234567890",
      "description": "I'm interested in your services",
      "status": "pending",
      "createdAt": "2025-11-27T..."
    }
  }
}
```

### Get All Inquiries (with pagination)
```
GET /api/inquiries?page=1&limit=10&status=pending
```

### Get Inquiry by ID
```
GET /api/inquiries/:id
```

## Validation Rules

### Name
- Required
- 2-100 characters
- Letters and spaces only

### Email
- Required
- Valid email format
- Auto-normalized

### Phone Number
- Required
- Valid international phone format

### Description
- Required
- 10-1000 characters

## Security Features

- **Helmet.js**: Sets secure HTTP headers
- **CORS**: Configurable cross-origin resource sharing
- **Rate Limiting**: Prevents duplicate inquiries from same email within 1 hour
- **Input Validation**: Comprehensive validation using express-validator
- **Error Handling**: Centralized error handling with detailed error messages

## Error Responses

All errors follow a consistent format:

```json
{
  "success": false,
  "message": "Error message",
  "errors": [],
  "stack": "..." // Only in development mode
}
```

## Best Practices Implemented

1. **Separation of Concerns**: MVC architecture
2. **Error Handling**: Global error handler and custom error classes
3. **Validation**: Input validation at route level
4. **Security**: Multiple security layers
5. **Configuration**: Environment-based configuration
6. **Logging**: Request logging for debugging
7. **Code Organization**: Modular and maintainable structure
8. **Database**: Proper indexing and schema validation
9. **Async Handling**: Proper async/await with error catching
10. **Documentation**: Comprehensive inline comments

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| PORT | Server port | 5000 |
| NODE_ENV | Environment mode | development |
| MONGODB_URI | MongoDB connection string | mongodb://localhost:27017/futuristic-bacancy |
| ALLOWED_ORIGINS | CORS allowed origins | http://localhost:3000 |

## MongoDB Setup

Make sure MongoDB is running locally or provide a cloud MongoDB URI (like MongoDB Atlas) in your `.env` file.

### Local MongoDB:
```bash
# Start MongoDB service
sudo systemctl start mongod

# Or using Docker
docker run -d -p 27017:27017 --name mongodb mongo
```

## Testing the API

You can test the API using:

### cURL:
```bash
curl -X POST http://localhost:5000/api/inquiries \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "phoneNumber": "+1234567890",
    "description": "I am interested in your services"
  }'
```

### Postman:
Import the endpoints and test directly in Postman.

## Future Enhancements

- [ ] Add authentication/authorization
- [ ] Implement email notifications
- [ ] Add unit and integration tests
- [ ] Set up CI/CD pipeline
- [ ] Add API documentation (Swagger)
- [ ] Implement request rate limiting
- [ ] Add file upload support
- [ ] Create admin dashboard endpoints

## License

ISC

## Support

For issues and questions, please contact the development team.
