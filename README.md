# InstaApp - Instagram Clone PWA

A modern Progressive Web Application (PWA) Instagram clone built with React, Redux Saga, and Tailwind CSS. Features complete CRUD operations for posts, likes, and comments with a beautiful Instagram-inspired UI.

![InstaApp](https://img.shields.io/badge/React-19-blue)
![Redux](https://img.shields.io/badge/Redux-Saga-purple)
![Tailwind](https://img.shields.io/badge/Tailwind-3.0-38bdf8)
![Vite](https://img.shields.io/badge/Vite-Latest-646cff)

## ✨ Features

### 🔐 Authentication
- ✅ User registration with form validation
- ✅ Login with credential validation
- ✅ JWT token management (simulated)
- ✅ Protected routes
- ✅ Logout functionality
- ✅ Persistent sessions with Redux Persist

### 📝 Posts
- ✅ Create posts with images and captions
- ✅ **Image upload validation** (required)
- ✅ **Caption validation** (required)
- ✅ View feed with infinite scroll
- ✅ Edit post captions
- ✅ Delete posts with confirmation modal
- ✅ Image preview before posting
- ✅ Instagram-style post cards

### 💝 Likes
- ✅ Like/unlike posts
- ✅ Real-time like count
- ✅ **Prevents duplicate likes**
- ✅ **User-specific like tracking**
- ✅ Optimistic UI updates
- ✅ Heart animation on like

### 💬 Comments
- ✅ Add comments to posts
- ✅ View all comments
- ✅ Delete own comments
- ✅ Real-time comment updates
- ✅ **Fixed duplicate comment bug**
- ✅ Send icon for posting (Instagram-style)

### 🎨 UI/UX
- ✅ Instagram-inspired gradient design
- ✅ **Modern navbar** with centered logo
- ✅ **Create post button** in navbar (plus icon)
- ✅ **User dropdown menu** (Profile & Logout)
- ✅ Responsive design (mobile, tablet, desktop)
- ✅ Smooth animations and transitions
- ✅ Loading spinners
- ✅ Toast notifications
- ✅ Beautiful modal dialogs
- ✅ **Confirmation modal for delete**
- ✅ Click outside to close menus

### 🚀 Technical Features
- ✅ Redux for state management
- ✅ Redux Saga for async operations
- ✅ Redux Persist for data persistence
- ✅ Dummy REST API (simulated backend)
- ✅ React Router v7 for navigation
- ✅ Infinite scroll pagination
- ✅ Form validations
- ✅ Error handling
- ✅ Optimistic updates

## 🛠 Tech Stack

| Technology | Purpose |
|------------|---------|
| **React 19** | Frontend framework |
| **Vite** | Build tool and dev server |
| **Redux** | State management |
| **Redux Saga** | Async side effects |
| **Redux Persist** | State persistence |
| **React Router v7** | Client-side routing |
| **Tailwind CSS** | Styling |
| **date-fns** | Date formatting |
| **React Spinners** | Loading animations |
| **Axios** | HTTP client (configured) |

## 📦 Installation

### Prerequisites
- Node.js 18+ or higher
- npm, yarn, or pnpm

### Setup Instructions

1. **Clone the repository**
```bash
git clone <repository-url>
cd instapp-dummy
```

2. **Install dependencies**
```bash
npm install
```

3. **Start development server**
```bash
npm run dev
```

4. **Open in browser**
```
http://localhost:3000
```

5. **Build for production**
```bash
npm run build
```

6. **Preview production build**
```bash
npm run preview
```

## 📁 Project Structure

```
instapp-dummy/
├── public/
│   ├── assets/              # Static assets
│   ├── sw.js               # Service worker
│   └── manifest.json       # PWA manifest
│
├── src/
│   ├── components/         # Reusable components
│   │   ├── Navbar.jsx              # Main navigation
│   │   ├── PostCard.jsx            # Post display card
│   │   ├── CommentSection.jsx      # Comment component
│   │   ├── CreatePostModal.jsx     # Post creation modal
│   │   ├── Notification.jsx        # Toast notifications
│   │   ├── OfflineBanner.jsx       # Offline indicator
│   │   └── ProtectedRoute.jsx      # Route guard
│   │
│   ├── pages/              # Page components
│   │   ├── LoginPage.jsx           # Login page
│   │   ├── RegisterPage.jsx        # Registration page
│   │   ├── FeedPage.jsx            # Main feed
│   │   ├── ProfilePage.jsx         # User profile
│   │   └── PostDetailPage.jsx      # Single post view
│   │
│   ├── redux/              # Redux configuration
│   │   ├── store/
│   │   │   └── index.js           # Redux store setup
│   │   ├── reducers/              # State reducers
│   │   │   ├── authReducer.js
│   │   │   ├── postReducer.js
│   │   │   ├── likeReducer.js
│   │   │   ├── commentReducer.js
│   │   │   └── uiReducer.js
│   │   ├── sagas/                 # Async sagas
│   │   │   ├── rootSaga.js
│   │   │   ├── authSaga.js
│   │   │   ├── postSaga.js
│   │   │   ├── likeSaga.js
│   │   │   └── commentSaga.js
│   │   └── actions/               # Action creators
│   │       ├── authActions.js
│   │       ├── postActions.js
│   │       ├── likeActions.js
│   │       └── commentActions.js
│   │
│   ├── services/           # Dummy API services
│   │   ├── authService.js          # Auth endpoints
│   │   ├── postService.js          # Post CRUD
│   │   ├── likeService.js          # Like operations
│   │   └── commentService.js       # Comment CRUD
│   │
│   ├── utils/              # Utilities
│   │   └── constants.js
│   │
│   ├── App.jsx             # Root component
│   ├── main.jsx            # Entry point
│   └── index.css           # Global styles
│
├── package.json
├── vite.config.js
├── tailwind.config.js
└── README.md
```

## 🎯 Core Features Deep Dive

### 1. Authentication Flow

```
User → Login/Register → authService → Redux Saga → Reducer → Update UI
                                              ↓
                                       Store Token (localStorage)
                                              ↓
                                       Redirect to Feed
```

**Validation:**
- Email format validation
- Password length check
- Username requirements
- Form error handling

### 2. Post Management

**Create Post:**
1. Click ➕ button in navbar
2. Upload image (required)
3. Add caption (required)
4. Preview before posting
5. Submit → Redux → Service → Update UI

**Edit Post:**
1. Click ⋯ on own post
2. Select "Edit Post"
3. Modify caption in modal
4. Save → Redux → Service → Update UI

**Delete Post:**
1. Click ⋯ on own post
2. Select "Delete Post"
3. Confirm in modal
4. Delete → Redux → Service → Remove from UI

### 3. Like System

**Smart Like Logic:**
- ✅ Checks if user already liked
- ✅ Prevents duplicate likes
- ✅ Removes only user's like on unlike
- ✅ Updates count in real-time

```
User clicks ❤️
    ↓
Check current like status
    ↓
If liked: Dispatch unlike action
If not liked: Dispatch like action
    ↓
Saga calls service
    ↓
Service validates
    ↓
Reducer updates state
    ↓
UI re-renders with new count
```

### 4. Comment System

**Features:**
- ✅ Add comments with send icon
- ✅ Delete own comments
- ✅ No duplicate comments (fixed)
- ✅ Real-time updates
- ✅ Optimistic UI updates

**Comment Flow:**
```
User types comment → Click send → Redux → Service → Add to array → UI updates
User deletes comment → Redux → Service → Remove from array → UI updates
```

### 5. Navbar Design

**Layout:**
```
┌─────────────────────────────────────┐
│ ➖  InstaApp               👤 Avatar │
│      (Center)               (Right)  │
└─────────────────────────────────────┘
```

**Features:**
- **Left:** Plus icon (➕) for creating posts
- **Center:** "InstaApp" logo (links to home)
- **Right:** User avatar with dropdown menu

**Dropdown Menu:**
- Profile link
- Logout button

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the root:

```bash
# API URL (for real backend integration)
VITE_API_URL=http://localhost:3000/api
```

### Tailwind Configuration

Customize colors and styles in `tailwind.config.js`:

```javascript
module.exports = {
  theme: {
    extend: {
      colors: {
        pink: {
          50: '#fff1f2',
          600: '#E1306C', // Instagram pink
        }
      }
    }
  }
}
```

## 📊 State Management

### Redux Store Structure

```javascript
{
  auth: {
    user: { _id, username, email, avatar, bio },
    token: 'jwt_token',
    isAuthenticated: true,
    loading: false
  },
  posts: {
    posts: [...],
    currentPost: {},
    loading: false,
    pagination: { page, limit, total, hasMore }
  },
  likes: {
    likes: {
      'postId1': [{ user, createdAt }],
      'postId2': [{ user, createdAt }]
    }
  },
  comments: {
    comments: {
      'postId1': [{ user, text, createdAt }],
      'postId2': [{ user, text, createdAt }]
    }
  },
  ui: {
    isOnline: true
  }
}
```

## 🎨 UI Components

### Post Card
- User avatar and username
- Post timestamp (relative)
- Post image (square aspect ratio)
- Action buttons (❤️ Like, 💬 Comment, ➤ Share, 🔖 Save)
- Like count
- Caption with username
- Comment preview
- Comment section (expandable)
- Edit/Delete menu (post owner only)

### Modals
- **Create Post Modal**
  - User info display
  - Caption textarea
  - Image upload (drag & drop)
  - Image preview
  - Required field validation
  - Error messages

- **Edit Post Modal**
  - Current caption editing
  - Image preview
  - Cancel/Save buttons

- **Delete Confirmation Modal**
  - Warning icon
  - Confirmation message
  - Cancel/Delete buttons

## 🐛 Bug Fixes

### Fixed Issues

1. ✅ **Duplicate Comments Bug**
   - Removed React StrictMode (caused double renders)
   - Fixed reducer payload structure
   - Added proper comment tracking

2. ✅ **Like System Issues**
   - Added duplicate like prevention in service
   - Fixed unlike to remove only user's like
   - Improved state synchronization

3. ✅ **Navbar Layout**
   - Centered logo
   - Create button moved to navbar
   - User dropdown menu added

## 🚀 Deployment

### Build for Production

```bash
npm run build
```

This creates an optimized `dist/` folder ready for deployment.

### Deployment Platforms

- **Vercel:** `npm run build` → Deploy `dist/`
- **Netlify:** Drag and drop `dist/` folder
- **GitHub Pages:** Use `gh-pages` branch
- **AWS S3:** Upload `dist/` to S3 bucket

### Environment Setup for Production

Create `.env.production`:
```bash
VITE_API_URL=https://your-api.com/api
```

## 🔮 Future Enhancements

- [ ] Real backend API integration
- [ ] WebSocket for real-time updates
- [ ] Video upload support
- [ ] Stories feature
- [ ] Direct messaging
- [ ] Push notifications
- [ ] Search functionality
- [ ] Hashtags support
- [ ] Multiple image posts
- [ ] Image filters
- [ ] Follow/Unfollow users
- [ ] Explore page
- [ ] Activity feed
- [ ] Settings page

## 📱 Browser Support

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Mobile Safari (iOS)
- ✅ Chrome Mobile (Android)

## 🧪 Testing

### Manual Testing Checklist

- [ ] User registration
- [ ] User login
- [ ] Create post with image
- [ ] Create post validation (no image)
- [ ] Create post validation (no caption)
- [ ] Like/unlike post
- [ ] Prevent duplicate likes
- [ ] Add comment
- [ ] Delete comment
- [ ] Edit post
- [ ] Delete post with confirmation
- [ ] Navigate to profile
- [ ] Logout
- [ ] Persistent login after refresh

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👨‍💻 Author

**Your Name**

- GitHub: [@username](https://github.com/username)
- Twitter: [@username](https://twitter.com/username)

## 🙏 Acknowledgments

- **Instagram** for the design inspiration
- **React Team** for the amazing framework
- **Redux Team** for state management solution
- **Tailwind CSS** for the utility-first CSS framework
- **Vite** for the lightning-fast build tool

## 📞 Support

For support, email support@instaapp.com or open an issue in the GitHub repository.

---

**Built with ❤️ using React, Redux Saga, and Tailwind CSS**
