# 🔐 Production-Ready Authentication Starter Kit

A **fullstack, secure, and scalable** authentication system built with modern web technologies. This starter kit provides a complete authentication solution with industry-grade security, monitoring, and compliance features.

## 🚀 Features

### **Core Authentication**
- ✅ **User Registration** with email verification
- ✅ **Secure Login/Logout** with JWT tokens
- ✅ **Password Reset** via email
- ✅ **Profile Management** with image upload
- ✅ **Account Deletion** with cleanup

### **Security & Compliance**
- ✅ **GDPR/CCPA Compliant** audit logging
- ✅ **Rate Limiting** protection
- ✅ **Input Validation** & sanitization
- ✅ **CORS** configuration
- ✅ **Security Headers** (Helmet)
- ✅ **XSS Protection**
- ✅ **MongoDB Injection Protection**
- ✅ **HTTP Parameter Pollution Protection**

### **Monitoring & Logging**
- ✅ **Cloud Logging** (Better Stack/Logtail)
- ✅ **Structured Logging** (Winston)
- ✅ **Audit Trail** (MongoDB)
- ✅ **API Documentation** (Swagger/OpenAPI)
- ✅ **Health Checks**

### **Frontend Features**
- ✅ **Responsive Design** (Bootstrap 5)
- ✅ **Real-time Validation**
- ✅ **Loading States**
- ✅ **Error Handling**
- ✅ **File Upload Preview**

## 🛠️ Tech Stack

### **Backend**
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT (JSON Web Tokens)
- **File Storage**: Cloudinary
- **Email**: Nodemailer
- **Logging**: Winston + Better Stack
- **Validation**: Custom middleware
- **Documentation**: Swagger/OpenAPI

### **Frontend**
- **HTML5** + **CSS3** + **Vanilla JavaScript**
- **Bootstrap 5** for responsive design
- **No build process** required

### **Security**
- **Password Hashing**: bcrypt
- **Token Management**: crypto module
- **Rate Limiting**: express-rate-limit
- **Security Headers**: helmet
- **Input Sanitization**: express-mongo-sanitize, xss-clean, hpp

## 📁 Project Structure

```
auth-starter-kit/
├── backend/
│   ├── config/
│   │   ├── db.js          # MongoDB connection
│   │   └── logger.js       # Winston logging setup
│   ├── controllers/
│   │   ├── authController.js    # Authentication logic
│   │   └── userController.js    # User profile management
│   ├── middleware/
│   │   ├── auth.js             # JWT authentication
│   │   ├── errorHandler.js     # Error handling
│   │   ├── logging.js          # Request logging
│   │   ├── upload.js           # File upload (Multer + Cloudinary)
│   │   └── validation.js       # Input validation
│   ├── models/
│   │   ├── User.js             # User schema
│   │   └── AuditLog.js         # Audit logging schema
│   ├── routes/
│   │   ├── auth.js             # Authentication routes
│   │   └── user.js             # User profile routes
│   ├── services/
│   │   ├── auditService.js     # Audit logging service
│   │   └── emailService.js     # Email sending service
│   ├── utils/
│   │   └── tokenUtils.js       # Token generation utilities
│   ├── .env.example            # Environment variables template
│   ├── package.json            # Dependencies
│   └── server.js               # Express app entry point
├── frontend/
│   ├── css/
│   │   └── style.css           # Custom styles
│   ├── js/
│   │   └── auth.js             # Frontend authentication logic
│   ├── index.html              # Home page (protected)
│   ├── login.html              # Login page
│   ├── register.html           # Registration page
│   ├── profile.html            # Profile management
│   ├── forgot-password.html    # Password reset request
│   ├── reset-password.html     # Password reset form
│   └── verify-email.html       # Email verification
└── README.md                   # This file
```

## 🚀 Quick Start

### **Prerequisites**
- Node.js (v16 or higher)
- MongoDB database
- Cloudinary account
- Better Stack account (for logging)

### **1. Clone & Install**
```bash
git clone http://github.com/AadeshhhGavhane/auth-starter-kit
cd auth-starter-kit/backend
npm install
```

### **2. Environment Setup**
```bash
cp .env.example .env
```

Edit `.env` with your credentials:
```env
# Server
PORT=5000
NODE_ENV=development

# Database
MONGODB_URI=your_mongodb_connection_string

# JWT
JWT_SECRET=your_super_secret_jwt_key
JWT_EXPIRE=30d

# Cloudinary
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# Email (Gmail for development)
EMAIL_USER=your_email@gmail.com
EMAIL_PASSWORD=your_app_password
EMAIL_FROM=noreply@yourapp.com

# Logging
LOGTAIL_SOURCE_TOKEN=your_logtail_token
LOGTAIL_ENABLED=true

# Security
CORS_ORIGIN=http://localhost:3000
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
```

### **3. Start Backend**
```bash
npm start          # Production
npm run dev        # Development (with nodemon)
```

### **4. Start Frontend**
```bash
# Option 1: Python HTTP server
cd ../frontend
python3 -m http.server 3000

# Option 2: Node HTTP server
npx http-server -p 3000
```

### **5. Access Application**
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **API Docs**: http://localhost:5000/api-docs
- **Health Check**: http://localhost:5000/api/health

## 🔐 Authentication Flow

### **Registration**
1. User fills registration form (name, email, password, optional profile picture)
2. Backend validates input and creates user account
3. Email verification token sent to user's email
4. User clicks verification link to activate account
5. User can now log in

### **Login**
1. User enters email and password
2. Backend validates credentials
3. JWT token generated and set as HttpOnly cookie
4. User redirected to protected pages

### **Password Reset**
1. User requests password reset via email
2. Reset token generated and sent via email
3. User clicks reset link and enters new password
4. Password updated and user can log in

### **Profile Management**
1. User can update name and profile picture
2. Email changes disabled for security
3. Profile picture uploaded to Cloudinary
4. Changes logged for audit trail

## 📊 Monitoring & Logging

### **Cloud Logging (Better Stack)**
- All application logs sent to Better Stack
- Real-time log monitoring
- Structured logging with metadata
- Error tracking and alerting

### **Audit Logging (MongoDB)**
- GDPR/CCPA compliant audit trail
- User actions logged for compliance
- Searchable audit logs
- Retention policy management

### **API Documentation**
- Swagger/OpenAPI documentation
- Interactive API explorer
- Request/response examples
- Authentication documentation

## 🔒 Security Features

### **Authentication Security**
- JWT tokens with expiration
- HttpOnly cookies for token storage
- Password hashing with bcrypt
- Rate limiting on auth endpoints
- Email verification required

### **Input Validation**
- Custom validation middleware
- SQL injection protection
- XSS protection
- File upload validation
- Content type validation

### **Security Headers**
- Helmet.js for security headers
- CORS configuration
- Content Security Policy
- X-Frame-Options
- X-Content-Type-Options

## 📧 Email Features

### **Email Templates**
- HTML email templates
- Password reset emails
- Email verification emails
- Password change notifications

### **Email Configuration**
- Gmail SMTP for development
- Configurable SMTP for production
- Email validation
- Error handling

## 🎨 Frontend Features

### **Responsive Design**
- Bootstrap 5 framework
- Mobile-first design
- Cross-browser compatibility
- Modern UI/UX

### **User Experience**
- Real-time form validation
- Loading states and feedback
- Error handling and display
- File upload preview
- Password strength indicator

### **Authentication State**
- Cookie-based authentication
- Protected route handling
- Automatic redirects
- Session management

## 🚀 Deployment

### **Environment Variables**
All configuration is environment-based:
- Database connections
- API keys and secrets
- Email settings
- Logging configuration
- Security settings

### **Production Checklist**
- [ ] Set `NODE_ENV=production`
- [ ] Configure production database
- [ ] Set up production email service
- [ ] Configure CORS for production domain
- [ ] Set secure cookie options
- [ ] Configure rate limiting
- [ ] Set up monitoring and alerting

### **Docker Support**
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
EXPOSE 5000
CMD ["npm", "start"]
```

## 🔧 API Endpoints

### **Authentication**
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout
- `GET /api/auth/me` - Get current user
- `POST /api/auth/forgot-password` - Request password reset
- `POST /api/auth/reset-password` - Reset password
- `GET /api/auth/verify-email` - Verify email
- `POST /api/auth/resend-verification` - Resend verification

### **User Management**
- `GET /api/user/me` - Get user profile
- `PUT /api/user/me` - Update user profile
- `DELETE /api/user/me` - Delete user account

### **System**
- `GET /api/health` - Health check
- `GET /api-docs` - API documentation

## 📈 Performance & Scalability

### **Database Optimization**
- Indexed queries
- Connection pooling
- Query optimization
- Data validation

### **Caching Strategy**
- JWT token caching
- User session management
- Static asset caching
- Database query caching

### **Monitoring**
- Application performance monitoring
- Database performance monitoring
- Error tracking and alerting
- User activity analytics

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Check the API documentation
- Review the audit logs for debugging

## 🔄 Version History

- **v1.0.0** - Initial release with core authentication
- **v1.1.0** - Added email verification and password reset
- **v1.2.0** - Added audit logging and compliance features
- **v1.3.0** - Added cloud logging and monitoring
- **v1.4.0** - Production-ready with security enhancements

---

**Built with ❤️ for secure, scalable authentication** 