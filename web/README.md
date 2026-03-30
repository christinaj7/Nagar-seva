# NAGAR-SEVA Web Application

A modern, responsive web application for citizens to report civic issues and for municipal authorities to manage and resolve them efficiently.

## Features

### Citizen Interface
- **Interactive Map**: Visual representation of reported issues with real-time status updates
- **Issue Reporting**: Easy-to-use form with category selection and image upload
- **Gamification System**: Points, badges, and community leaderboard
- **Real-time Timeline**: Track issue progress from reported to resolved
- **Before/After Slider**: Visual comparison of resolved issues
- **Upvoting System**: Citizens can support important issues

### Municipal Dashboard
- **Analytics Dashboard**: Overview of all issues with status metrics
- **Worker Management**: Assign issues to appropriate workers
- **Status Tracking**: Update issue progress through lifecycle stages
- **Interactive Map**: Geographical visualization of all reported issues
- **Real-time Updates**: Instant reflection of changes

## Technology Stack

- **HTML5**: Semantic markup structure
- **CSS3**: Modern styling with animations and transitions
- **JavaScript (ES6+)**: Interactive functionality and DOM manipulation
- **TailwindCSS**: Utility-first CSS framework (via CDN)
- **Font Awesome**: Icon library
- **Lucide**: Additional icon set

## Getting Started

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- Local web server (optional, for development)

### Installation

1. **Download the files**
   ```bash
   # Clone or download the web folder
   cd nagar-seva/web
   ```

2. **Open in browser**
   - Simply open `index.html` in your web browser
   - Or use a local server for better development experience

3. **Using local server (optional)**
   ```bash
   # Using Python
   python -m http.server 8000
   
   # Using Node.js
   npx serve .
   
   # Using PHP
   php -S localhost:8000
   ```

   Then open `http://localhost:8000` in your browser.

## File Structure

```
web/
├── index.html          # Main HTML file
├── styles.css         # Custom CSS styles
├── script.js          # JavaScript functionality
└── README.md          # This file
```

## Key Components

### HTML Structure
- **Semantic HTML5**: Proper use of header, main, section, article tags
- **Responsive Design**: Mobile-first approach with TailwindCSS
- **Accessibility**: ARIA labels and semantic markup

### CSS Features
- **Animations**: Smooth transitions and micro-interactions
- **Responsive Grid**: Flexible layouts for all screen sizes
- **Custom Components**: Styled cards, buttons, modals
- **Theme**: Consistent color scheme and typography

### JavaScript Functionality
- **State Management**: In-memory data storage for demo purposes
- **Event Handling**: User interactions and form submissions
- **Dynamic Rendering**: Real-time UI updates
- **Interactive Maps**: Click-to-report functionality
- **Before/After Slider**: Draggable comparison component

## Features Demonstration

### Citizen Experience
1. **Browse Issues**: View all reported issues on interactive map
2. **Report New Issues**: Click on map to select location and fill form
3. **Track Progress**: Monitor issue status through timeline
4. **Earn Rewards**: Gain points and badges for participation
5. **Community Engagement**: Upvote important issues

### Municipal Experience
1. **Dashboard Overview**: View comprehensive statistics
2. **Issue Management**: Assign workers and update status
3. **Geographic View**: Visualize issues on map
4. **Progress Tracking**: Monitor resolution lifecycle
5. **Before/After Documentation**: Upload completion images

## Interactive Elements

### Map Interface
- Click to report new issues
- Hover over pins for quick preview
- Color-coded status indicators
- Responsive grid background

### Issue Cards
- Expandable details view
- Status badges with colors
- Upvote functionality
- Image previews

### Before/After Slider
- Draggable comparison
- Touch-enabled for mobile
- Smooth animations
- Visual feedback

### Gamification
- Points system
- Achievement badges
- Community leaderboard
- Level progression

## Browser Compatibility

- **Chrome**: 60+
- **Firefox**: 55+
- **Safari**: 12+
- **Edge**: 79+

## Performance Optimizations

- **Lazy Loading**: Images load as needed
- **Efficient DOM Updates**: Minimal reflows and repaints
- **Optimized Animations**: CSS transforms for smooth performance
- **Compressed Assets**: Minified CSS and JavaScript

## Customization

### Theming
- Modify CSS custom properties in `styles.css`
- Update TailwindCSS configuration
- Adjust color schemes and typography

### Adding New Features
- Extend JavaScript modules in `script.js`
- Add new HTML components
- Style with existing CSS classes

## Future Enhancements

- **Real Backend Integration**: Connect to actual API
- **User Authentication**: Login and user management
- **Push Notifications**: Real-time updates
- **Offline Support**: Service worker implementation
- **PWA Features**: Installable web app

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For issues and questions:
- Check the browser console for errors
- Ensure all files are in the same directory
- Test in different browsers
- Verify local server setup if used

---

**Note**: This is a frontend-only demonstration. For full functionality, connect to a backend API or use the provided React/Node.js version.
