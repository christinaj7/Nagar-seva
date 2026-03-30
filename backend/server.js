const express = require('express');
const cors = require('cors');
const { v4: uuidv4 } = require('uuid');
const http = require('http');
const socketIo = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: "http://localhost:3000",
    methods: ["GET", "POST"]
  }
});

app.use(cors());
app.use(express.json());

// In-memory storage for demo purposes
let issues = [];
let users = [];

// Initialize with sample data
const initializeData = () => {
  // Sample issues
  issues = [
    {
      id: uuidv4(),
      title: "Large pothole on Main Street",
      description: "Dangerous pothole causing traffic issues",
      category: "pothole",
      status: "reported",
      location: { lat: 19.0760, lng: 72.8777 },
      reportedBy: "citizen1",
      reportedAt: new Date().toISOString(),
      imageUrl: "https://via.placeholder.com/300x200?text=Pothole+Image",
      upvotes: 5,
      assignedTo: null,
      resolvedAt: null,
      beforeImage: "https://via.placeholder.com/300x200?text=Before+Repair",
      afterImage: null
    },
    {
      id: uuidv4(),
      title: "Garbage overflow in Park Area",
      description: "Trash bins overflowing, needs immediate attention",
      category: "garbage",
      status: "in_progress",
      location: { lat: 19.0750, lng: 72.8767 },
      reportedBy: "citizen2",
      reportedAt: new Date(Date.now() - 86400000).toISOString(),
      imageUrl: "https://via.placeholder.com/300x200?text=Garbage+Image",
      upvotes: 8,
      assignedTo: "worker1",
      resolvedAt: null,
      beforeImage: "https://via.placeholder.com/300x200?text=Before+Cleanup",
      afterImage: null
    }
  ];

  // Sample users
  users = [
    {
      id: "citizen1",
      name: "Rahul Sharma",
      email: "rahul@example.com",
      type: "citizen",
      points: 150,
      badges: ["First Report", "Active Citizen"],
      reports: 3
    },
    {
      id: "citizen2",
      name: "Priya Patel",
      email: "priya@example.com",
      type: "citizen",
      points: 280,
      badges: ["First Report", "Active Citizen", "Problem Solver"],
      reports: 7
    }
  ];
};

initializeData();

// Socket.IO connection handling
io.on('connection', (socket) => {
  console.log('User connected:', socket.id);

  socket.on('join', (userType) => {
    socket.join(userType);
    console.log(`User ${socket.id} joined ${userType}`);
  });

  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
  });
});

// API Routes
app.get('/api/issues', (req, res) => {
  res.json(issues);
});

app.post('/api/issues', (req, res) => {
  const { title, description, category, location, reportedBy, imageUrl } = req.body;
  
  const newIssue = {
    id: uuidv4(),
    title,
    description,
    category,
    status: 'reported',
    location,
    reportedBy,
    reportedAt: new Date().toISOString(),
    imageUrl,
    upvotes: 0,
    assignedTo: null,
    resolvedAt: null,
    beforeImage: imageUrl,
    afterImage: null
  };

  issues.push(newIssue);
  
  // Update user points
  const user = users.find(u => u.id === reportedBy);
  if (user) {
    user.points += 10;
    user.reports += 1;
    if (user.reports === 1) {
      user.badges.push("First Report");
    }
  }

  // Emit real-time update
  io.emit('issue_created', newIssue);
  
  res.status(201).json(newIssue);
});

app.put('/api/issues/:id/assign', (req, res) => {
  const { id } = req.params;
  const { assignedTo } = req.body;
  
  const issue = issues.find(i => i.id === id);
  if (issue) {
    issue.assignedTo = assignedTo;
    issue.status = 'assigned';
    
    // Emit real-time update
    io.emit('issue_updated', issue);
    
    res.json(issue);
  } else {
    res.status(404).json({ error: 'Issue not found' });
  }
});

app.put('/api/issues/:id/status', (req, res) => {
  const { id } = req.params;
  const { status, afterImage } = req.body;
  
  const issue = issues.find(i => i.id === id);
  if (issue) {
    issue.status = status;
    if (status === 'resolved') {
      issue.resolvedAt = new Date().toISOString();
      issue.afterImage = afterImage;
      
      // Award points to reporter
      const user = users.find(u => u.id === issue.reportedBy);
      if (user) {
        user.points += 50;
        if (user.points >= 500) {
          user.badges.push("Community Champion");
        }
      }
    }
    
    // Emit real-time update
    io.emit('issue_updated', issue);
    
    res.json(issue);
  } else {
    res.status(404).json({ error: 'Issue not found' });
  }
});

app.put('/api/issues/:id/upvote', (req, res) => {
  const { id } = req.params;
  
  const issue = issues.find(i => i.id === id);
  if (issue) {
    issue.upvotes += 1;
    res.json(issue);
  } else {
    res.status(404).json({ error: 'Issue not found' });
  }
});

app.get('/api/users/:id', (req, res) => {
  const { id } = req.params;
  const user = users.find(u => u.id === id);
  if (user) {
    res.json(user);
  } else {
    res.status(404).json({ error: 'User not found' });
  }
});

app.get('/api/leaderboard', (req, res) => {
  const leaderboard = users
    .filter(u => u.type === 'citizen')
    .sort((a, b) => b.points - a.points)
    .slice(0, 10);
  res.json(leaderboard);
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
