# SocialHub - Full-Stack React Social Networking Platform

A complete, responsive social networking website built with **React (JSX)**, **Express.js Backend**, and **SCSS**. Features a modern purple/blue gradient design with mobile-first responsive layout and native JavaScript fetch API integration.

## 🚀 Features

### Frontend (React + JSX)
- **User Authentication**: Login/Register with backend validation
- **Dynamic Feed**: Real-time posts with likes, comments, shares
- **Stories**: Horizontal scrollable stories section
- **User Profiles**: Complete profile pages with stats
- **Mobile Responsive**: Native mobile app-like experience
- **Touch-Friendly**: Optimized for mobile devices

### Backend (Express.js + Mock SQL)
- **RESTful API**: Complete CRUD operations
- **Mock SQL Database Layer**: SQL-like query methods
- **User Management**: Authentication and profile management
- **Content Management**: Posts and stories creation/fetching
- **CORS Enabled**: Secure cross-origin requests

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 19, JSX |
| Styling | SCSS with CSS Variables |
| Backend | Express.js 5.x |
| Database | Mock SQL (In-Memory) |
| Build Tool | Vite |
| HTTP Client | Native Fetch API |

## 📁 Project Structure

```
socialhub/
├── src/
│   ├── components/
│   │   ├── App.jsx              # Main app component
│   │   ├── Login.jsx            # Login page with backend auth
│   │   ├── Register.jsx         # Registration with backend API
│   │   ├── HomePage.jsx         # Main feed with data fetching
│   │   ├── Header.jsx           # Navigation header
│   │   ├── LeftBar.jsx          # Left sidebar navigation
│   │   ├── RightBar.jsx         # Right sidebar suggestions
│   │   ├── Stories.jsx          # Stories carousel
│   │   ├── CreatePost.jsx       # Post creation component
│   │   ├── Post.jsx             # Individual post display
│   │   └── Profile.jsx          # User profile page
│   ├── styles/
│   │   └── main.scss            # Complete SCSS styling
│   ├── index.css                # Global CSS
│   └── main.jsx                 # React entry point
├── server.js                    # Express backend server
├── package.json                 # Dependencies & scripts
├── vite.config.js              # Vite configuration
├── index.html                   # HTML entry point
└── README.md                    # This file
```

## 🏃‍♂️ Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Backend Server (Terminal 1)
```bash
npm run server
```
Server runs on: `http://localhost:3001`

### 3. Run Frontend Dev Server (Terminal 2)
```bash
npm run dev
```
Frontend runs on: `http://localhost:5173`

### Alternative: Run Both Together
```bash
npm run dev:full
```

### Production Build
```bash
npm run build
npm run preview
```

## 🔑 Demo Accounts

| Username | Password |
|----------|----------|
| johndoe | password123 |
| janedoe | password123 |
| mikechen | password123 |
| sarahlee | password123 |
| davidkim | password123 |

## 🔌 Backend API Endpoints

### Authentication
```http
POST /api/login
Body: { "username": "johndoe", "password": "password123" }
Response: { "success": true, "user": {...}, "redirect": "home" }

POST /api/register
Body: { "username", "email", "password", "name", "bio" }
Response: { "success": true, "user": {...} }
```

### Users
```http
GET /api/users              # Get all users
GET /api/users/:id          # Get user by ID
```

### Posts
```http
GET /api/posts              # Get all posts
GET /api/posts/:id          # Get post by ID
GET /api/posts/user/:userId # Get posts by user
POST /api/posts             # Create new post
Body: { "userId", "content", "image?", "likes?", "comments?", "shares?" }
```

### Stories
```http
GET /api/stories              # Get all stories
GET /api/stories/:id          # Get story by ID
GET /api/stories/user/:userId # Get stories by user
POST /api/stories             # Create new story
Body: { "userId", "image" }
```

### Suggestions & Notifications
```http
GET /api/suggestions         # Get friend suggestions
GET /api/notifications       # Get all notifications
GET /api/notifications/unread # Get unread notifications
```

## 💾 Mock SQL Database Layer

The backend includes a complete SQL-like database layer:

```javascript
// Database Methods
Database.select(table, where = {})     // SELECT * FROM table WHERE...
Database.insert(table, data)           // INSERT INTO table VALUES...
Database.update(table, data, where)    // UPDATE table SET... WHERE...
Database.delete(table, where)          // DELETE FROM table WHERE...

// Helper Methods
Database.findUserByUsername(username)
Database.findUserByEmail(email)
Database.findUserById(id)
Database.findPostById(id)
Database.getPostsByUserId(userId)
```

## 📱 Mobile Responsive Features

### Breakpoints
- **Mobile**: `< 768px` - Full-width feed, bottom navigation
- **Tablet**: `768px - 1023px` - Feed + right sidebar
- **Desktop**: `≥ 1024px` - Full 3-column layout

### Mobile Optimizations
- ✅ Bottom navigation bar (native app feel)
- ✅ Hidden sidebars on mobile
- ✅ Touch-friendly 44px minimum tap targets
- ✅ Swipeable stories with horizontal scroll
- ✅ Safe area support for notched devices
- ✅ Prevents iOS zoom on input focus
- ✅ Smooth animations with hardware acceleration

## 🎨 Design Features

### Color Scheme
```scss
--primary-color: #6366f1      // Indigo
--secondary-color: #8b5cf6    // Purple
--accent-color: #ec4899       // Pink
--background-color: #f8fafc   // Light gray
--card-background: #ffffff    // White
```

### UI Components
- Gradient buttons with hover effects
- Card-based layout with shadows
- Sticky header and sidebars
- Custom scrollbars
- Smooth fade-in/slide-up animations

## 🔐 Frontend-Backend Integration

All frontend components use **native JavaScript fetch API**:

### Login.jsx Example
```javascript
const response = await fetch('/api/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ username, password }),
});

const data = await response.json();
if (data.success) {
  onLogin(data.user);  // Redirect to home
} else {
  onNavigate('register');  // Redirect to register
}
```

### HomePage.jsx Example
```javascript
useEffect(() => {
  const fetchAllData = async () => {
    const [postsRes, storiesRes, suggestionsRes, usersRes] = 
      await Promise.all([
        fetch('/api/posts'),
        fetch('/api/stories'),
        fetch('/api/suggestions'),
        fetch('/api/users'),
      ]);
    
    // Process and set state...
  };
  
  fetchAllData();
}, []);
```

## 📝 Package.json Scripts

```json
{
  "dev": "vite",                    // Frontend dev server
  "build": "vite build",            // Production build
  "preview": "vite preview",        // Preview production build
  "server": "node server.js",       // Backend server
  "dev:full": "concurrently \"npm run server\" \"npm run dev\""  // Both
}
```

## 🌐 Browser Support

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## 🔒 Security Notes

- Password validation (min 6 characters)
- Username/email uniqueness checks
- CORS enabled for API access
- Input sanitization on backend
- Session persistence via localStorage

## 📄 License

MIT License - Feel free to use this project for learning or production!

---

**Built with ❤️ using React, Express.js, and SCSS**

**Full-Stack JavaScript • No TypeScript • Mobile-First • Production Ready**
