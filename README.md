# Login System with Dashboard

A complete login system with modern UI, data connectivity, and a simple dashboard.

## Features

- 🔐 Secure user authentication with bcrypt password hashing
- 💾 SQLite database for user data storage
- 🎨 Modern, responsive UI design
- 📊 Simple dashboard with user profile
- 🔒 Session management
- 📱 Mobile-friendly responsive design

## Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the server:**
   ```bash
   npm start
   ```

3. **Access the application:**
   - Open your browser and go to `http://localhost:3000`
   - Use the demo credentials:
     - Username: `admin`
     - Password: `admin123`

## Project Structure

```
login project/
├── server.js          # Main server file
├── package.json       # Dependencies
├── users.db          # SQLite database (created automatically)
├── public/
│   ├── login.html    # Login page
│   ├── dashboard.html # Dashboard page
│   └── styles.css    # CSS styles
└── README.md         # This file
```

## Technologies Used

- **Backend:** Node.js, Express.js
- **Database:** SQLite3
- **Authentication:** bcrypt, express-session
- **Frontend:** HTML5, CSS3, JavaScript (ES6+)

## Default User

The system creates a default admin user:
- Username: `admin`
- Email: `admin@example.com`
- Password: `admin123`

## Development

For development with auto-restart:
```bash
npm run dev
```

## Security Features

- Password hashing with bcrypt
- Session-based authentication
- SQL injection protection with parameterized queries
- Input validation and sanitization