# Blog Management API

A comprehensive Blog Management API built with Node.js and Express, following the MVC architecture pattern. This API provides full CRUD operations for blog management with image upload capabilities.

## Features

- **MVC Architecture**: Clean separation of concerns with Models, Views, and Controllers
- **File-based Database**: Uses `db.json` for data persistence
- **Image Upload**: Multer integration for blog image uploads
- **Custom Middlewares**: Input validation and request logging
- **Search & Pagination**: Search blogs by title with paginated results
- **Error Handling**: Comprehensive error handling throughout the application
- **RESTful API**: Clean and intuitive API endpoints

## Project Structure

```
Blog-Management/
├── controllers/
│   ├── blogController.js      # Blog CRUD operations
│   └── imageController.js     # Image serving logic
├── middlewares/
│   ├── validateBlog.js        # Custom validation middleware
│   ├── requestLogger.js       # Request logging middleware
│   └── upload.js              # Multer configuration
├── models/
│   └── blogModel.js           # Data access layer for blogs
├── routes/
│   ├── blogRoutes.js          # Blog API routes
│   └── imageRoutes.js         # Image serving routes
├── uploads/                   # Image storage directory
├── db.json                    # JSON database file
├── server.js                  # Application entry point
└── package.json               # Project dependencies
```

## Installation & Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Blog-Management
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the server**
   ```bash
   # Development mode with auto-restart
   npm run dev
   
   # Production mode
   npm start
   ```

4. **Access the API**
   - Server runs on `http://localhost:3000`
   - API documentation available at the root endpoint

## API Endpoints

### Blog Management

| Method | Endpoint | Description | Body/Query Parameters |
|--------|----------|-------------|----------------------|
| POST | `/blogs/create` | Create a new blog | `title`, `content`, `image` (optional) |
| GET | `/blogs` | Get all blogs | `?page=1&limit=10&search=keyword` |
| GET | `/blogs/:id` | Get blog by ID | - |
| PUT | `/blogs/:id` | Update blog | `title`, `content`, `image` (optional) |
| DELETE | `/blogs/:id` | Delete blog | - |

### Image Management

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/images/:filename` | Get image by filename |

## Data Structure

Each blog in `db.json` follows this structure:

```json
{
  "id": 1,
  "title": "Sample Blog Title",
  "content": "Blog content here...",
  "image": "image-filename.jpg",
  "createdAt": "2025-11-04T10:00:00.000Z",
  "updatedAt": "2025-11-04T10:00:00.000Z"
}
```

## Middleware Details

### Custom Middlewares
- **validateBlogMiddleware**: Validates required fields (`title`, `content`)
- **requestLogger**: Logs HTTP method, URL, status code, and response time

### Built-in Middlewares
- **express.json()**: Parses JSON request bodies
- **express.urlencoded()**: Parses URL-encoded data
- **express.static()**: Serves uploaded images directly

### External Middleware
- **multer**: Handles file uploads with size limits and file type validation

## API Usage Examples

### Create a Blog with Image
```bash
curl -X POST http://localhost:3000/blogs/create \
  -F "title=My First Blog" \
  -F "content=This is the blog content" \
  -F "image=@/path/to/image.jpg"
```

### Get All Blogs with Pagination
```bash
curl "http://localhost:3000/blogs?page=1&limit=5"
```

### Search Blogs
```bash
curl "http://localhost:3000/blogs?search=javascript&page=1&limit=10"
```

### Update a Blog
```bash
curl -X PUT http://localhost:3000/blogs/1 \
  -F "title=Updated Blog Title" \
  -F "content=Updated content"
```

### Delete a Blog
```bash
curl -X DELETE http://localhost:3000/blogs/1
```

## Response Format

All API responses follow this structure:

```json
{
  "success": true,
  "message": "Operation successful",
  "data": { /* response data */ },
  "pagination": { /* pagination info for list endpoints */ }
}
```

## Bonus Features Implemented

1. **Search Functionality**: Search blogs by title using query parameter
2. **Pagination**: Configurable page size and page number
3. **Request Logger**: Logs all requests with response times
4. **File Management**: Automatic cleanup of images when blogs are deleted
5. **Error Handling**: Comprehensive error responses with appropriate status codes

## Security Features

- File type validation for image uploads
- File size limits (5MB max)
- Input sanitization and validation
- Proper error handling without exposing sensitive information

## Testing the API

You can test the API using:
- **Postman**: Import the endpoints and test with form data
- **cURL**: Use the examples provided above
- **Thunder Client** (VS Code extension): Great for quick testing

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Author

**RUSHIKESHI**
