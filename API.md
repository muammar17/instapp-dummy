# API Documentation - InstaApp

## Overview

InstaApp currently uses **dummy REST API services** for demonstration and development purposes. All services simulate real API calls using Promises with setTimeout to mimic network latency.

## Current Architecture

### 📁 Mock Services Location

All mock services are located in `src/services/`:

```
src/services/
├── authService.js      # Authentication endpoints (login, register, logout)
├── postService.js      # Post CRUD operations
├── likeService.js      # Like/unlike operations
└── commentService.js   # Comment CRUD operations
```

### 🔧 How Dummy API Works

Each service method:
1. Returns a **Promise** to simulate async operations
2. Uses **setTimeout** to mimic network latency (400-1000ms)
3. Maintains **in-memory data** with mock data arrays
4. Follows **RESTful conventions** for request/response structure

## API Endpoints Reference

### 🔐 Authentication

#### Register User
```javascript
// Method: authService.register(userData)
// Simulated: POST /auth/register

Request:
{
  username: "string",
  email: "string",
  fullName: "string",
  password: "string"
}

Success Response:
{
  message: "Registration successful",
  user: {
    _id: "string",
    username: "string",
    email: "string",
    fullName: "string",
    avatar: "string",
    bio: "string",
    followers: 0,
    following: 0
  }
}
```

#### Login User
```javascript
// Method: authService.login(credentials)
// Simulated: POST /auth/login

Request:
{
  email: "string",
  password: "string"
}

Success Response:
{
  token: "mock_jwt_token_1234567890",
  user: {
    _id: "string",
    username: "string",
    email: "string",
    fullName: "string",
    avatar: "string",
    bio: "string",
    followers: number,
    following: number
  }
}

Note: In demo mode, accepts any email/password combination
```

#### Load User Profile
```javascript
// Method: authService.loadUser()
// Simulated: GET /auth/me
// Headers: Authorization: Bearer {token}

Success Response:
{
  _id: "string",
  username: "string",
  email: "string",
  fullName: "string",
  avatar: "string",
  bio: "string",
  followers: number,
  following: number
}
```

#### Logout
```javascript
// Method: authService.logout()
// Simulated: POST /auth/logout

Success Response:
{
  message: "Logout successful"
}
```

---

### 📝 Posts

#### Get All Posts (Feed)
```javascript
// Method: postService.getPosts(page, limit)
// Simulated: GET /posts?page=1&limit=10

Request Parameters:
- page: number (default: 1)
- limit: number (default: 10)

Success Response:
{
  posts: [
    {
      _id: "string",
      user: {
        _id: "string",
        username: "string",
        avatar: "string"
      },
      image: "string",
      caption: "string",
      likes: number,
      comments: number,
      createdAt: "ISO8601 date"
    }
  ],
  pagination: {
    page: number,
    limit: number,
    total: number,
    hasMore: boolean
  }
}

Latency: ~800ms
```

#### Get Single Post
```javascript
// Method: postService.getPost(postId)
// Simulated: GET /posts/:id

Success Response:
{
  _id: "string",
  user: {
    _id: "string",
    username: "string",
    avatar: "string"
  },
  image: "string",
  caption: "string",
  likes: number,
  comments: number,
  createdAt: "ISO8601 date"
}

Error Response (404):
{
  message: "Post not found"
}

Latency: ~500ms
```

#### Create Post
```javascript
// Method: postService.createPost(postData)
// Simulated: POST /posts
// Content-Type: multipart/form-data (in production)

Request:
{
  userId: "string",
  username: "string",
  avatar: "string",
  image: "string", // base64 or URL
  caption: "string"
}

Validation:
- Image is REQUIRED
- Caption is REQUIRED
- Shows error if either is missing

Success Response:
{
  _id: "string",
  user: {
    _id: "string",
    username: "string",
    avatar: "string"
  },
  image: "string",
  caption: "string",
  likes: 0,
  comments: 0,
  createdAt: "ISO8601 date"
}

Latency: ~1000ms
```

#### Update Post
```javascript
// Method: postService.updatePost(postId, postData)
// Simulated: PUT /posts/:id

Request:
{
  caption: "string"
}

Success Response:
{
  _id: "string",
  user: {...},
  image: "string",
  caption: "string",
  likes: number,
  comments: number,
  createdAt: "ISO8601 date"
}

Error Response (404):
{
  message: "Post not found"
}

Latency: ~800ms
```

#### Delete Post
```javascript
// Method: postService.deletePost(postId)
// Simulated: DELETE /posts/:id

Success Response:
{
  message: "Post deleted successfully"
}

Error Response (404):
{
  message: "Post not found"
}

Latency: ~800ms
```

---

### 💝 Likes

#### Get Post Likes
```javascript
// Method: likeService.getLikes(postId)
// Simulated: GET /posts/:postId/likes

Success Response:
[
  {
    _id: "string",
    user: {
      _id: "string",
      username: "string",
      avatar: "string"
    },
    createdAt: "ISO8601 date"
  }
]

Latency: ~400ms
```

#### Like Post
```javascript
// Method: likeService.likePost(postId, userId)
// Simulated: POST /posts/:postId/likes

Validation:
- Checks if user already liked the post
- Rejects if duplicate like detected

Success Response:
{
  _id: "string",
  user: {
    _id: "string",
    username: "string",
    avatar: "string"
  },
  createdAt: "ISO8601 date"
}

Error Response (400):
{
  message: "User already liked this post"
}

Latency: ~500ms
```

#### Unlike Post
```javascript
// Method: likeService.unlikePost(postId, userId)
// Simulated: DELETE /posts/:postId/likes

Validation:
- Checks if user has liked the post
- Removes only the user's specific like

Success Response:
{
  likeId: "string"
}

Error Response (404):
{
  message: "User has not liked this post"
}

Latency: ~500ms
```

---

### 💬 Comments

#### Get Post Comments
```javascript
// Method: commentService.getComments(postId)
// Simulated: GET /posts/:postId/comments

Success Response:
[
  {
    _id: "string",
    user: {
      _id: "string",
      username: "string",
      avatar: "string"
    },
    text: "string",
    createdAt: "ISO8601 date"
  }
]

Latency: ~500ms
```

#### Create Comment
```javascript
// Method: commentService.createComment(postId, text, userData)
// Simulated: POST /posts/:postId/comments

Request:
{
  postId: "string",
  text: "string",
  userData: {
    userId: "string",
    username: "string",
    avatar: "string"
  }
}

Success Response:
{
  _id: "string",
  user: {
    _id: "string",
    username: "string",
    avatar: "string"
  },
  text: "string",
  createdAt: "ISO8601 date"
}

Latency: ~600ms
```

#### Update Comment
```javascript
// Method: commentService.updateComment(commentId, commentData)
// Simulated: PUT /comments/:id

Request:
{
  text: "string"
}

Success Response:
{
  _id: "string",
  user: {...},
  text: "string",
  createdAt: "ISO8601 date"
}

Error Response (404):
{
  message: "Comment not found"
}

Latency: ~600ms
```

#### Delete Comment
```javascript
// Method: commentService.deleteComment(commentId)
// Simulated: DELETE /comments/:id

Success Response:
{
  likeId: "string"
}

Error Response (404):
{
  message: "Comment not found"
}

Latency: ~600ms
```

---

## Redux Integration

### Data Flow

```
Component
  ↓ dispatch(Action)
Saga
  ↓ call(Service)
Dummy API (Promise + setTimeout)
  ↓ resolve/reject
Saga
  ↓ put(Success/Failure Action)
Reducer
  ↓ Update State
Component
  ↓ Re-render with new data
```

### Action Types

#### Authentication
- `LOGIN_REQUEST` / `LOGIN_SUCCESS` / `LOGIN_FAILURE`
- `REGISTER_REQUEST` / `REGISTER_SUCCESS` / `REGISTER_FAILURE`
- `LOAD_USER_REQUEST` / `LOAD_USER_SUCCESS` / `LOAD_USER_FAILURE`
- `LOGOUT`

#### Posts
- `FETCH_POSTS_REQUEST` / `FETCH_POSTS_SUCCESS` / `FETCH_POSTS_FAILURE`
- `FETCH_POST_REQUEST` / `FETCH_POST_SUCCESS` / `FETCH_POST_FAILURE`
- `CREATE_POST_REQUEST` / `CREATE_POST_SUCCESS` / `CREATE_POST_FAILURE`
- `UPDATE_POST_REQUEST` / `UPDATE_POST_SUCCESS` / `UPDATE_POST_FAILURE`
- `DELETE_POST_REQUEST` / `DELETE_POST_SUCCESS` / `DELETE_POST_FAILURE`

#### Likes
- `FETCH_LIKES_REQUEST` / `FETCH_LIKES_SUCCESS` / `FETCH_LIKES_FAILURE`
- `LIKE_POST_REQUEST` / `LIKE_POST_SUCCESS` / `LIKE_POST_FAILURE`
- `UNLIKE_POST_REQUEST` / `UNLIKE_POST_SUCCESS` / `UNLIKE_POST_FAILURE`

#### Comments
- `FETCH_COMMENTS_REQUEST` / `FETCH_COMMENTS_SUCCESS` / `FETCH_COMMENTS_FAILURE`
- `CREATE_COMMENT_REQUEST` / `CREATE_COMMENT_SUCCESS` / `CREATE_COMMENT_FAILURE`
- `UPDATE_COMMENT_REQUEST` / `UPDATE_COMMENT_SUCCESS` / `UPDATE_COMMENT_FAILURE`
- `DELETE_COMMENT_REQUEST` / `DELETE_COMMENT_SUCCESS` / `DELETE_COMMENT_FAILURE`

---

## State Management

### Redux Store Structure

```javascript
{
  auth: {
    user: {},
    token: "string",
    isAuthenticated: boolean,
    loading: boolean,
    error: string
  },
  posts: {
    posts: [],
    currentPost: {},
    loading: boolean,
    error: string,
    pagination: {
      page: number,
      limit: number,
      total: number,
      hasMore: boolean
    }
  },
  likes: {
    likes: {
      "postId": [array of likes]
    },
    loading: boolean,
    error: string
  },
  comments: {
    comments: {
      "postId": [array of comments]
    },
    loading: boolean,
    error: string
  },
  ui: {
    isOnline: boolean
  }
}
```

---

## Error Handling

### Standard Error Format

```javascript
{
  response: {
    data: {
      message: "Error description"
    }
  }
}
```

### Common Errors

| Error Code | Message | Scenario |
|------------|---------|----------|
| 400 | User already liked this post | Duplicate like attempt |
| 404 | Post not found | Invalid post ID |
| 404 | Comment not found | Invalid comment ID |
| 404 | User has not liked this post | Unlike without like |
| 400 | Validation failed | Missing required fields |

---

## Mock Data

### Initial Mock Users

```javascript
{
  _id: '1',
  username: 'johndoe',
  email: 'john@example.com',
  fullName: 'John Doe',
  avatar: 'https://i.pravatar.cc/150?img=1',
  bio: 'Photography enthusiast',
  followers: 1250,
  following: 450
}
```

### Initial Mock Posts

```javascript
{
  _id: '1',
  user: {
    _id: '1',
    username: 'johndoe',
    avatar: 'https://i.pravatar.cc/150?img=1'
  },
  image: 'https://picsum.photos/600/600?random=1',
  caption: 'Beautiful sunset at the beach 🌅',
  likes: 125,
  comments: 24,
  createdAt: '2024-01-15T10:30:00Z'
}
```

---

## Integration with Real Backend

### Step 1: Replace Service Methods

Replace each mock service with real API calls:

```javascript
// Example: authService.js
import api from './api'

export const authService = {
  register: async (userData) => {
    const response = await api.post('/auth/register', userData)
    return response.data
  },

  login: async (credentials) => {
    const response = await api.post('/auth/login', credentials)
    return response.data
  },

  loadUser: async () => {
    const response = await api.get('/auth/me')
    return response.data
  },

  logout: async () => {
    await api.post('/auth/logout')
  }
}
```

### Step 2: Configure API Client

Create/update `src/services/api.js`:

```javascript
import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000/api',
  headers: {
    'Content-Type': 'application/json'
  }
})

// Request interceptor - Add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('instapp_token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => Promise.reject(error)
)

// Response interceptor - Handle errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('instapp_token')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

export default api
```

### Step 3: Environment Variables

Create `.env` file:

```bash
VITE_API_URL=http://localhost:3000/api
```

For production:

```bash
VITE_API_URL=https://your-api.com/api
```

---

## Testing

### Test Dummy API

```javascript
// Test in browser console
import { authService } from './services/authService'

// Test login
authService.login({ email: 'test@test.com', password: 'test123' })
  .then(res => console.log('Login:', res))
  .catch(err => console.error('Error:', err))

// Test register
authService.register({
  username: 'testuser',
  email: 'test@test.com',
  fullName: 'Test User',
  password: 'test123'
})
  .then(res => console.log('Register:', res))
  .catch(err => console.error('Error:', err))
```

---

## Performance

### Simulated Latency

| Service | Latency | Purpose |
|---------|---------|---------|
| authService.register | 1000ms | Simulate server processing |
| authService.login | 1000ms | Simulate authentication |
| authService.loadUser | 500ms | Simulate database query |
| postService.getPosts | 800ms | Simulate pagination query |
| postService.getPost | 500ms | Simulate single query |
| postService.createPost | 1000ms | Simulate image upload |
| postService.updatePost | 800ms | Simulate update operation |
| postService.deletePost | 800ms | Simulate deletion |
| likeService.getLikes | 400ms | Simulate query |
| likeService.likePost | 500ms | Simulate insert |
| likeService.unlikePost | 500ms | Simulate delete |
| commentService.getComments | 500ms | Simulate query |
| commentService.createComment | 600ms | Simulate insert |
| commentService.updateComment | 600ms | Simulate update |
| commentService.deleteComment | 600ms | Simulate delete |

---

## Migration Checklist

When migrating to real API:

- [ ] Set up backend server with endpoints
- [ ] Configure CORS for frontend origin
- [ ] Implement JWT authentication
- [ ] Create database schema (users, posts, likes, comments)
- [ ] Replace all mock service methods
- [ ] Test each endpoint with Postman/cURL
- [ ] Update environment variables
- [ ] Implement file upload for post images
- [ ] Add input validation on backend
- [ ] Implement error handling
- [ ] Test with real data
- [ ] Deploy backend to production
- [ ] Update production environment variables

---

## Support

For API integration issues:
1. Check browser console for errors
2. Check network tab for request/response
3. Verify Redux DevTools for state changes
4. Review service method implementation
5. Check saga middleware configuration

---

## Notes

- All dummy services maintain state in memory (resets on refresh)
- Data persists via Redux Persist for user session only
- No actual data is stored on any server
- All operations are client-side only
- Perfect for UI/UX development and testing
