# Blog Platform

A full-featured blog platform built with Node.js, Express, and MongoDB. This application allows users to create, read, update, and delete blog posts, along with user authentication and profile management. This project is craated as a live project for the book "Node.js for Web Development" by Thaddydore. You can clone this repository and extend the functionalities for your learning purposes.

## Features

-  User authentication (signup, login, logout)
-  Create, read, update, and delete articles
-  User profiles with article management
-  Secure password hashing with bcrypt
-  Session management with MongoDB store
-  File uploads for article images
-  Rate limiting and security headers
-  Responsive design with Handlebars templating
-  Email notifications

## Tech Stack

-  **Backend**: Node.js, Express
-  **Database**: MongoDB with Mongoose ODM
-  **Authentication**: Session-based with bcrypt
-  **Templating**: Handlebars
-  **Security**: Helmet, express-rate-limit, CORS
-  **File Uploads**: Multer
-  **Email**: Nodemailer with Handlebars templates

## Prerequisites

-  Node.js (v20 or higher)
-  MongoDB (local or Atlas)
-  npm or yarn

## Installation

1. Clone the repository:

   ```bash
   git clone <repository-url>
   cd blog_for_book
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Create a `.env` file in the root directory with the following variables:

   ```
   PORT=3000
   DB_URL=your_mongodb_connection_string
   SESSION_SECRET=your_session_secret
   EMAIL_USER=your_email@example.com
   EMAIL_PASS=your_email_password
   ```

4. Start the development server:

   ```bash
   npm start
   ```

5. Open your browser and visit: `http://localhost:3000` .

## Project Structure

```
blog_for_book/
├── config/           # Database configuration
├── controller/       # Route controllers
├── middleware/       # Custom middleware
├── model/            # Database models
├── public/           # Static files (CSS, JS, images)
├── routes/           # Route definitions
├── uploads/          # Uploaded files
├── util/             # Utility functions
└── views/            # Handlebars templates
```

## API Endpoints

### Authentication

-  `POST /auth/signup` - Register a new user
-  `POST /auth/login` - User login
-  `POST /auth/logout` - User logout

### Articles

-  `GET /articles` - Get all articles
-  `GET /articles/new` - Show new article form
-  `POST /articles` - Create a new article
-  `GET /articles/:id` - Get a specific article
-  `GET /articles/:id/edit` - Show edit article form
-  `PUT /articles/:id` - Update an article
-  `DELETE /articles/:id` - Delete an article

## Security

-  Password hashing with bcrypt
-  CSRF protection
-  Rate limiting on authentication routes
-  Security headers with Helmet
-  Secure session configuration

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Contact

For any questions or feedback, please open an issue in the repository.
