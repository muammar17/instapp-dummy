# InstaApp - Setup Guide

## Prerequisites

Before you begin, ensure you have the following installed:
- Node.js 18+ (Note: Some packages may show warnings for Node.js 18, but the app will work)
- npm or yarn
- Git (for cloning)

## Installation Steps

### 1. Clone or Navigate to Project Directory

```bash
cd "C:\xampp 7.1\htdocs\instapp-dummy"
```

### 2. Install Dependencies

```bash
npm install
```

**Note:** You may see some warnings about Node.js version requirements. These can be safely ignored as the app will still function properly.

### 3. Start Development Server

```bash
npm run dev
```

The application will start on `http://localhost:3000` (or the next available port if 3000 is in use).

### 4. Access the Application

Open your browser and navigate to:
- Local: `http://localhost:3000` (or the port shown in terminal)
- Network: `http://192.168.0.104:3000` (for mobile testing on same network)

## Features Overview

### Authentication
- **Registration**: Create a new account with username, email, and password
- **Login**: Sign in with your credentials
- **Demo Mode**: Any email/password combination works for testing

### Posts
- **Create Posts**: Upload images with captions
- **View Feed**: Instagram-style feed with infinite scroll
- **Like Posts**: Double-tap or click the heart icon
- **Comment**: Add comments to any post
- **Delete**: Remove your own posts and comments

### User Features
- **Profile Page**: View your posts and stats
- **Responsive Design**: Works on mobile, tablet, and desktop
- **Offline Mode**: Access cached content when offline
- **PWA**: Install as an app on mobile devices

## Development

### Build for Production

```bash
npm run build
```

This creates an optimized production build in the `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

### Project Structure

```
instapp-dummy/
├── public/           # Static assets and service worker
├── src/
│   ├── components/   # Reusable UI components
│   ├── pages/        # Page-level components
│   ├── redux/        # State management
│   │   ├── actions/  # Redux actions
│   │   ├── reducers/ # Redux reducers
│   │   ├── sagas/    # Redux sagas (async operations)
│   │   └── store/    # Redux store configuration
│   ├── services/     # API services (mock implementation)
│   ├── utils/        # Utility functions
│   └── hooks/        # Custom React hooks
└── package.json      # Dependencies and scripts
```

## Testing the Application

### 1. Test Registration
1. Navigate to `/register`
2. Fill in the form with any data
3. Submit and you'll be redirected to login

### 2. Test Login
1. Navigate to `/login`
2. Use any email/password combination
3. You'll be logged in and redirected to the feed

### 3. Test Posts
1. Click "What's on your mind?" button
2. Add a caption and optionally an image
3. Click "Share Post"

### 4. Test Likes & Comments
1. Click the heart icon on any post to like/unlike
2. Click the comment icon to view/add comments

### 5. Test Offline Mode
1. Load the app while online
2. Disconnect from internet
3. Navigate through cached content
4. Reconnect and see the offline banner disappear

## Mobile Testing

### Option 1: Same Network
1. Ensure your phone and computer are on the same WiFi
2. Start the dev server and note the network URL (e.g., `http://192.168.0.104:3000`)
3. Open this URL on your mobile browser

### Option 2: Local Testing
1. Build the app: `npm run build`
2. Serve the dist folder using a local server
3. Access via your computer's IP address

## Troubleshooting

### Port Already in Use
If you see "Port 3000 is in use", Vite will automatically try the next available port (3001, 3002, etc.).

### Module Not Found Errors
If you see import errors:
```bash
rm -rf node_modules package-lock.json
npm install
```

### Styling Issues
If Tailwind CSS styles aren't loading:
1. Check that `postcss.config.js` and `tailwind.config.js` exist
2. Restart the dev server
3. Clear browser cache

### Service Worker Issues
If the PWA features aren't working:
1. Open browser DevTools (F12)
2. Go to Application/Service Workers
3. Check for errors in the service worker registration
4. Try unregistering and refreshing the page

## Configuration

### Environment Variables
Create a `.env` file in the root directory:
```
VITE_API_URL=your-api-url
```

### API Integration
The app currently uses mock API services in `src/services/`. To integrate with a real backend:

1. Replace mock implementations in:
   - `authService.js`
   - `postService.js`
   - `commentService.js`
   - `likeService.js`

2. Update API base URL in `.env`

3. Implement proper authentication tokens

## Performance Optimization

### Current Optimizations
- Code splitting via dynamic imports
- Image lazy loading
- Service worker caching
- Redux persist for local state
- Optimistic UI updates

### Further Optimizations
- Implement image compression
- Add virtual scrolling for large lists
- Use Web Workers for heavy computations
- Implement proper caching strategy

## Security Notes

This is a demo application with:
- Mock authentication (no real JWT validation)
- Client-side only state management
- No server-side validation
- Dummy API endpoints

For production, implement:
- Real JWT authentication
- Server-side validation
- HTTPS only
- Proper CORS configuration
- Rate limiting
- Input sanitization

## Support

For issues or questions:
1. Check the console for error messages
2. Review browser DevTools
3. Check the README.md for additional information
4. Review code comments for implementation details

## Next Steps

1. **Replace Mock APIs**: Integrate with your backend
2. **Add Real Auth**: Implement proper JWT authentication
3. **Add Tests**: Write unit and integration tests
4. **Add Analytics**: Track user behavior
5. **Optimize**: Profile and optimize performance
6. **Deploy**: Deploy to a hosting service (Vercel, Netlify, etc.)

Enjoy using InstaApp! 📸
