/*
 * SocialHub Backend Server
 * Express.js server with mock SQL database layer
 * Handles authentication, posts, stories, and user management.
 */

const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3001;

/* البرمجيات الوسيطة*/ 
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'dist')));

/* sql*/
const Database = {
  /* الجداول*/ 
  tables: {
    users: [],
    posts: [],
    stories: [],
    suggestions: [],
    notifications: []
  },

  /* استعلام sql*/
  select: function(table, where = {}) {
    let results = [...this.tables[table] || []];
    
    if (Object.keys(where).length > 0) {
      results = results.filter(row => {
        return Object.entries(where).every(([key, value]) => {
          return row[key] === value;
        });
      });
    }
    
    return results;
  },

  insert: function(table, data) {
    const tableData = this.tables[table] || [];
    const newId = Math.max(...tableData.map(item => item.id || 0), 0) + 1;
    const newRow = { ...data, id: newId };
    tableData.push(newRow);
    this.tables[table] = tableData;
    return { success: true, id: newId, data: newRow };
  },

  update: function(table, data, where) {
    const tableData = this.tables[table] || [];
    const index = tableData.findIndex(row => {
      return Object.entries(where).every(([key, value]) => row[key] === value);
    });
    
    if (index !== -1) {
      tableData[index] = { ...tableData[index], ...data };
      this.tables[table] = tableData;
      return { success: true, data: tableData[index] };
    }
    
    return { success: false, error: 'Record not found' };
  },

  delete: function(table, where) {
    const tableData = this.tables[table] || [];
    const index = tableData.findIndex(row => {
      return Object.entries(where).every(([key, value]) => row[key] === value);
    });
    
    if (index !== -1) {
      tableData.splice(index, 1);
      this.tables[table] = tableData;
      return { success: true };
    }
    
    return { success: false, error: 'Record not found' };
  },

  /* مساعدة جداول المستخدمين*/
  findUserByUsername: function(username) {
    return this.select('users', { username })[0] || null;
  },

  findUserByEmail: function(email) {
    return this.select('users', { email })[0] || null;
  },

  findUserById: function(id) {
    return this.select('users', { id })[0] || null;
  },

  /* مساعدة جداول المنشورات*/ 
  findPostById: function(id) {
    return this.select('posts', { id })[0] || null;
  },

  getPostsByUserId: function(userId) {
    return this.select('posts', { userId });
  }
};

/* البيانات*/ 
function initializeMockData() {
 /*المستخدمون*/
  Database.tables.users = [
    { 
      id: 1, 
      username: 'johndoe', 
      email: 'john@example.com', 
      password: 'password123', 
      name: 'John Doe', 
      bio: 'Software developer passionate about React and Node.js', 
      avatar: 'https://i.pravatar.cc/150?img=1', 
      followers: 1234, 
      following: 567, 
      posts: 45,
      createdAt: new Date().toISOString()
    },
    { 
      id: 2, 
      username: 'janedoe', 
      email: 'jane@example.com', 
      password: 'password123', 
      name: 'Jane Smith', 
      bio: 'UX Designer | Creative Mind', 
      avatar: 'https://i.pravatar.cc/150?img=2', 
      followers: 2345, 
      following: 432, 
      posts: 67,
      createdAt: new Date().toISOString()
    },
    { 
      id: 3, 
      username: 'mikechen', 
      email: 'mike@example.com', 
      password: 'password123', 
      name: 'Mike Chen', 
      bio: 'Photographer & Travel Enthusiast', 
      avatar: 'https://i.pravatar.cc/150?img=3', 
      followers: 3456, 
      following: 321, 
      posts: 89,
      createdAt: new Date().toISOString()
    },
    { 
      id: 4, 
      username: 'sarahlee', 
      email: 'sarah@example.com', 
      password: 'password123', 
      name: 'Sarah Lee', 
      bio: 'Food blogger | Recipe creator', 
      avatar: 'https://i.pravatar.cc/150?img=4', 
      followers: 4567, 
      following: 234, 
      posts: 123,
      createdAt: new Date().toISOString()
    },
    { 
      id: 5, 
      username: 'davidkim', 
      email: 'david@example.com', 
      password: 'password123', 
      name: 'David Kim', 
      bio: 'Fitness coach | Health advocate', 
      avatar: 'https://i.pravatar.cc/150?img=5', 
      followers: 5678, 
      following: 123, 
      posts: 56,
      createdAt: new Date().toISOString()
    }
  ];

  /*المنشورات*/
  Database.tables.posts = [
    { 
      id: 1, 
      userId: 1, 
      content: 'Just finished building my first React app! The component-based architecture is amazing. 🚀 #react #webdev', 
      image: 'https://picsum.photos/seed/react/800/400', 
      likes: 234, 
      comments: 45, 
      shares: 12, 
      timestamp: '2 hours ago',
      createdAt: new Date().toISOString()
    },
    { 
      id: 2, 
      userId: 2, 
      content: 'Design is not just what it looks like and feels like. Design is how it works. - Steve Jobs', 
      image: 'https://picsum.photos/seed/design/800/500', 
      likes: 567, 
      comments: 89, 
      shares: 34, 
      timestamp: '4 hours ago',
      createdAt: new Date().toISOString()
    },
    { 
      id: 3, 
      userId: 3, 
      content: 'Golden hour in Tokyo! This city never fails to amaze me with its beauty. 📸', 
      image: 'https://picsum.photos/seed/tokyo/800/600', 
      likes: 892, 
      comments: 123, 
      shares: 67, 
      timestamp: '6 hours ago',
      createdAt: new Date().toISOString()
    },
    { 
      id: 4, 
      userId: 4, 
      content: 'New recipe alert! 🍝 Homemade pasta with fresh basil. Recipe in my bio!', 
      image: 'https://picsum.photos/seed/pasta/800/450', 
      likes: 445, 
      comments: 67, 
      shares: 23, 
      timestamp: '8 hours ago',
      createdAt: new Date().toISOString()
    },
    { 
      id: 5, 
      userId: 5, 
      content: 'Remember: The only bad workout is the one that didn\'t happen! 💪', 
      image: 'https://picsum.photos/seed/fitness/800/400', 
      likes: 678, 
      comments: 98, 
      shares: 45, 
      timestamp: '10 hours ago',
      createdAt: new Date().toISOString()
    },
    { 
      id: 6, 
      userId: 1, 
      content: 'Exploring the new Vite features. Build times are incredibly fast! ⚡', 
      image: null, 
      likes: 189, 
      comments: 34, 
      shares: 8, 
      timestamp: '12 hours ago',
      createdAt: new Date().toISOString()
    },
    { 
      id: 7, 
      userId: 2, 
      content: 'Color theory in UI design: Understanding how colors affect user emotions.', 
      image: 'https://picsum.photos/seed/colors/800/500', 
      likes: 356, 
      comments: 56, 
      shares: 19, 
      timestamp: '1 day ago',
      createdAt: new Date().toISOString()
    }
  ];

  /*المنشورات*/ 
  Database.tables.stories = [
    { id: 1, userId: 2, image: 'https://picsum.photos/seed/story1/200/400', timestamp: '2h', createdAt: new Date().toISOString() },
    { id: 2, userId: 3, image: 'https://picsum.photos/seed/story2/200/400', timestamp: '4h', createdAt: new Date().toISOString() },
    { id: 3, userId: 4, image: 'https://picsum.photos/seed/story3/200/400', timestamp: '6h', createdAt: new Date().toISOString() },
    { id: 4, userId: 5, image: 'https://picsum.photos/seed/story4/200/400', timestamp: '8h', createdAt: new Date().toISOString() },
    { id: 5, userId: 1, image: 'https://picsum.photos/seed/story5/200/400', timestamp: '10h', createdAt: new Date().toISOString() },
    { id: 6, userId: 3, image: 'https://picsum.photos/seed/story6/200/400', timestamp: '12h', createdAt: new Date().toISOString() }
  ];

  /*الاقتراحات*/ 
  Database.tables.suggestions = [
    { id: 6, username: 'alexwang', name: 'Alex Wang', avatar: 'https://i.pravatar.cc/150?img=6', mutualFollowers: 12 },
    { id: 7, username: 'emilybrown', name: 'Emily Brown', avatar: 'https://i.pravatar.cc/150?img=7', mutualFollowers: 8 },
    { id: 8, username: 'chrisjohnson', name: 'Chris Johnson', avatar: 'https://i.pravatar.cc/150?img=8', mutualFollowers: 15 },
    { id: 9, username: 'lisagarcia', name: 'Lisa Garcia', avatar: 'https://i.pravatar.cc/150?img=9', mutualFollowers: 6 }
  ];

  /*الاشعارات*/ 
  Database.tables.notifications = [
    { id: 1, type: 'like', userId: 2, content: 'liked your post', timestamp: '5m ago', read: false, createdAt: new Date().toISOString() },
    { id: 2, type: 'comment', userId: 3, content: 'commented on your post', timestamp: '15m ago', read: false, createdAt: new Date().toISOString() },
    { id: 3, type: 'follow', userId: 4, content: 'started following you', timestamp: '1h ago', read: true, createdAt: new Date().toISOString() },
    { id: 4, type: 'mention', userId: 5, content: 'mentioned you in a post', timestamp: '2h ago', read: true, createdAt: new Date().toISOString() }
  ];
}

/*المصادقة*/ */
function sanitizeUser(user) {
  if (!user) return null;
  const { password, ...userWithoutPassword } = user;
  return userWithoutPassword;
}


/* API مسارات*/


/* post /api/login - المستخدم*/
app.post('/api/login', (req, res) => {
  const { username, password } = req.body;
  
  /*التحقق*/ */
  if (!username || !password) {
    return res.status(400).json({ 
      success: false, 
      error: 'Username and password are required',
      redirect: null
    });
  }
  
  /* Query database الاستعام من قاعده البيانات*/
  const user = Database.findUserByUsername(username);
  
  if (user && user.password === password) {
    const sanitizedUser = sanitizeUser(user);
    res.json({ 
      success: true, 
      user: sanitizedUser,
      message: 'Login successful',
      redirect: 'home'
    });
  } else {
    res.status(401).json({ 
      success: false, 
      error: 'Invalid username or password',
      redirect: 'register'
    });
  }
});

/* POST /api/register  انشاء حساب مستخدم جديد*/
app.post('/api/register', (req, res) => {
  const { username, email, password, name, bio } = req.body;
  
  /* التحقق*/ 
  if (!username || !email || !password || !name) {
    return res.status(400).json({ 
      success: false, 
      error: 'All required fields must be filled (username, email, password, name)'
    });
  }
  
  if (password.length < 6) {
    return res.status(400).json({ 
      success: false, 
      error: 'Password must be at least 6 characters'
    });
  }
  
  /* التحقق من اسم المستخدم وجودته*/
  if (Database.findUserByUsername(username)) {
    return res.status(409).json({ 
      success: false, 
      error: 'Username already exists'
    });
  }
  
  /*التحقق من البريد الالكتروني وجودته*/
  if (Database.findUserByEmail(email)) {
    return res.status(409).json({ 
      success: false, 
      error: 'Email already registered'
    });
  }
  
  /*انشاء مستخدم جديد*/
  const avatarIndex = Math.floor(Math.random() * 10) + 1;
  const newUser = {
    username,
    email,
    password,
    name,
    bio: bio || 'New to SocialHub!',
    avatar: `https://i.pravatar.cc/150?img=${avatarIndex}`,
    followers: 0,
    following: 0,
    posts: 0
  };
  
  const result = Database.insert('users', newUser);
  
  if (result.success) {
    const sanitizedUser = sanitizeUser(result.data);
    res.status(201).json({ 
      success: true, 
      user: sanitizedUser,
      message: 'Account created successfully'
    });
  } else {
    res.status(500).json({ 
      success: false, 
      error: 'Failed to create account'
    });
  }
});

/*المسارات*/

/* GET /api/users  جميع المستخدمين للحصول على*/
app.get('/api/users', (req, res) => {
  const users = Database.tables.users.map(sanitizeUser);
  res.json({ success: true, users });
});

// GET /api/users/:id الحصول على المستخدم بواسطة ID*/
app.get('/api/users/:id', (req, res) => {
  const user = Database.findUserById(parseInt(req.params.id));
  if (user) {
    res.json({ success: true, user: sanitizeUser(user) });
  } else {
    res.status(404).json({ success: false, error: 'User not found' });
  }
});

/*مسارات المنشورات*/

/* GET /api/posts - جلب المنشورات جميعها*/
app.get('/api/posts', (req, res) => {
  res.json({ success: true, posts: Database.tables.posts });
});

/* GET /api/posts/:id جلب المنشور بواسطة المعرف ID*/
app.get('/api/posts/:id', (req, res) => {
  const post = Database.findPostById(parseInt(req.params.id));
  if (post) {
    res.json({ success: true, post });
  } else {
    res.status(404).json({ success: false, error: 'Post not found' });
  }
});

/* GET /api/posts/user/ استرجاع المنشورات حسب المستخدم*/
app.get('/api/posts/user/:userId', (req, res) => {
  const userId = parseInt(req.params.userId);
  const userPosts = Database.getPostsByUserId(userId);
  res.json({ success: true, posts: userPosts });
});

/* POST /api/posts انشاء منشور جديد*/
app.post('/api/posts', (req, res) => {
  const { userId, content, image, likes, comments, shares, timestamp } = req.body;
  
  /* تصديق*/
  if (!userId || !content) {
    return res.status(400).json({ 
      success: false, 
      error: 'User ID and content are required'
    });
  }
  
  const newPost = {
    userId,
    content,
    image: image || null,
    likes: likes || 0,
    comments: comments || 0,
    shares: shares || 0,
    timestamp: timestamp || 'Just now'
  };
  
  const result = Database.insert('posts', newPost);
  
  if (result.success) {
    /*تحديث منشورات المستخدم*/
    const user = Database.findUserById(userId);
    if (user) {
      Database.update('users', { posts: user.posts + 1 }, { id: userId });
    }
    
    res.status(201).json({ 
      success: true, 
      post: result.data,
      message: 'Post created successfully'
    });
  } else {
    res.status(500).json({ 
      success: false, 
      error: 'Failed to create post'
    });
  }
});

/*مسارات القصص*/

/* GET /api/stories للحصول على جميع القصص*/
app.get('/api/stories', (req, res) => {
  res.json({ success: true, stories: Database.tables.stories });
});

/* GET /api/stories/:id للحصول على القصص بواسطة المعرف ID*/
app.get('/api/stories/:id', (req, res) => {
  const story = Database.select('stories', { id: parseInt(req.params.id) })[0];
  if (story) {
    res.json({ success: true, story });
  } else {
    res.status(404).json({ success: false, error: 'Story not found' });
  }
});

/* GET /api/stories/user/ القصص حسب المستخدم*/
app.get('/api/stories/user/:userId', (req, res) => {
  const userId = parseInt(req.params.userId);
  const userStories = Database.select('stories', { userId });
  res.json({ success: true, stories: userStories });
});

/* POST /api/stories انشاء قصة جديدة*/
app.post('/api/stories', (req, res) => {
  const { userId, image } = req.body;
  
  /*التحقق*/
  if (!userId || !image) {
    return res.status(400).json({ 
      success: false, 
      error: 'User ID and image URL are required'
    });
  }
  
  const newStory = {
    userId,
    image,
    timestamp: 'Just now'
  };
  
  const result = Database.insert('stories', newStory);
  
  if (result.success) {
    res.status(201).json({ 
      success: true, 
      story: result.data,
      message: 'Story created successfully'
    });
  } else {
    res.status(500).json({ 
      success: false, 
      error: 'Failed to create story'
    });
  }
});

/*مسار الاقتراحات*/

/* GET /api/suggestions للحصول على اقتراحات الاصدقاء*/
app.get('/api/suggestions', (req, res) => {
  res.json({ success: true, suggestions: Database.tables.suggestions });
});

/*مسار الاشعارات*/

/* GET /api/notifications  للحصول على جميع الاشعارات*/
app.get('/api/notifications', (req, res) => {
  res.json({ success: true, notifications: Database.tables.notifications });
});

/* GET /api/notifications/unread للحصول على الاشعارات الغير مقروءة*/
app.get('/api/notifications/unread', (req, res) => {
  const unread = Database.select('notifications', { read: false });
  res.json({ success: true, notifications: unread });
});

/*الواجهة الامامية*/

app.get('/{*path}', (req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

/*بداية الخادم*/
initializeMockData();

app.listen(PORT, () => {
  console.log('='.repeat(60));
  console.log('🚀 SocialHub Backend Server');
  console.log('='.repeat(60));
  console.log(`📡 Server running on http://localhost:${PORT}`);
  console.log('');
  console.log('📱 Demo Accounts:');
  console.log('   Username: johndoe    | Password: password123');
  console.log('   Username: janedoe    | Password: password123');
  console.log('   Username: mikechen   | Password: password123');
  console.log('   Username: sarahlee   | Password: password123');
  console.log('   Username: davidkim   | Password: password123');
  console.log('');
  console.log('🔌 API Endpoints:');
  console.log('   POST   /api/login        - User authentication');
  console.log('   POST   /api/register     - Create new account');
  console.log('   GET    /api/users        - Get all users');
  console.log('   GET    /api/posts        - Get all posts');
  console.log('   POST   /api/posts        - Create new post');
  console.log('   GET    /api/stories      - Get all stories');
  console.log('   POST   /api/stories      - Create new story');
  console.log('   GET    /api/suggestions  - Get friend suggestions');
  console.log('='.repeat(60));
});

module.exports = app;
