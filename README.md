# NAGAR-SEVA: Gamified Civic Issue Reporting & Municipal Response System

A modern, full-stack web application for citizens to report civic issues and for municipal authorities to manage and resolve them efficiently.

## Features

### Citizen App
- **Interactive Map Interface**: Visual representation of reported issues with real-time status updates
- **Issue Reporting**: Easy-to-use form with category selection and image upload
- **Gamification System**: 
  - Points for reporting and resolving issues
  - Achievement badges (First Report, Active Citizen, Community Champion)
  - Community leaderboard
  - Level progression system
- **Real-time Timeline**: Track issue status from reported to resolved
- **Before/After Slider**: Visual comparison of resolved issues
- **Upvoting System**: Citizens can support important issues

### Municipal Command Center
- **Dashboard Analytics**: Overview of all issues with status metrics
- **Interactive Map**: Geographical visualization of all reported issues
- **Worker Management**: Assign issues to appropriate workers
- **Status Tracking**: Update issue progress through lifecycle stages
- **Before/After Documentation**: Upload completion images for resolved issues
- **Real-time Updates**: Instant reflection of changes on citizen app

## Technology Stack

### Frontend
- **React 18** with TypeScript
- **TailwindCSS** for modern, responsive styling
- **Lucide React** for beautiful icons
- **Socket.IO Client** for real-time updates

### Backend
- **Node.js** with Express.js
- **Socket.IO** for real-time communication
- **UUID** for unique identifier generation
- **Multer** for file upload handling
- **CORS** for cross-origin requests

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd nagar-seva
   ```

2. **Install dependencies**
   ```bash
   npm run install-all
   ```

3. **Start the development servers**
   ```bash
   npm run dev
   ```

   This will start both the backend server (port 5000) and frontend development server (port 3000) concurrently.

### Manual Setup

If you prefer to start servers separately:

1. **Start Backend Server**
   ```bash
   cd backend
   npm install
   npm run dev
   ```

2. **Start Frontend Development Server**
   ```bash
   cd frontend
   npm install
   npm start
   ```

## API Endpoints

### Issues
- `GET /api/issues` - Get all issues
- `POST /api/issues` - Create new issue
- `PUT /api/issues/:id/assign` - Assign worker to issue
- `PUT /api/issues/:id/status` - Update issue status
- `PUT /api/issues/:id/upvote` - Upvote an issue

### Users
- `GET /api/users/:id` - Get user details
- `GET /api/leaderboard` - Get community leaderboard

## Real-time Features

The application uses Socket.IO for real-time updates:
- Issue creation notifications
- Status change updates
- Assignment notifications
- Resolution alerts

## Project Structure

```
nagar-seva/
├── backend/
│   ├── server.js          # Main server file
│   └── package.json       # Backend dependencies
├── frontend/
│   ├── src/
│   │   ├── components/    # Reusable React components
│   │   ├── pages/         # Main application pages
│   │   ├── types/         # TypeScript type definitions
│   │   └── App.tsx        # Main App component
│   ├── public/
│   └── package.json       # Frontend dependencies
├── package.json           # Root package.json
└── README.md             # This file
```

## Key Components

### Frontend Components
- **Map**: Interactive map with issue pins and status indicators
- **IssueCard**: Display individual issues with upvoting functionality
- **Timeline**: Visual progress tracker for issue lifecycle
- **Gamification**: Points, badges, and leaderboard system
- **BeforeAfterSlider**: Interactive comparison component

### Pages
- **CitizenApp**: Main citizen interface with map and issue management
- **MunicipalDashboard**: Admin interface for issue management and analytics

## Features Demonstration

1. **Citizen Experience**:
   - Browse issues on the interactive map
   - Report new issues with location and images
   - Track issue progress in real-time
   - Earn points and badges for community participation
   - View before/after comparisons of resolved issues

2. **Municipal Experience**:
   - View comprehensive dashboard with issue statistics
   - Assign issues to appropriate workers
   - Update issue status through resolution lifecycle
   - Upload completion images
   - Monitor community engagement metrics

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Future Enhancements

- Real GPS integration for precise location tracking
- Push notifications for issue updates
- Advanced analytics and reporting
- Mobile app development
- Integration with municipal databases
- AI-powered issue categorization
- Multi-language support
