import api from './api'

// Mock data for development
const mockPosts = [
  {
    _id: '1',
    user: {
      _id: '1',
      username: 'johndoe',
      avatar: 'https://i.pravatar.cc/150?img=1',
    },
    image: 'https://picsum.photos/600/600?random=1',
    caption: 'Beautiful sunset at the beach 🌅',
    likes: 125,
    comments: 24,
    createdAt: '2024-01-15T10:30:00Z',
  },
  {
    _id: '2',
    user: {
      _id: '2',
      username: 'janedoe',
      avatar: 'https://i.pravatar.cc/150?img=2',
    },
    image: 'https://picsum.photos/600/600?random=2',
    caption: 'Coffee time ☕ #coffee #morning',
    likes: 89,
    comments: 12,
    createdAt: '2024-01-15T09:15:00Z',
  },
  {
    _id: '3',
    user: {
      _id: '3',
      username: 'photographer',
      avatar: 'https://i.pravatar.cc/150?img=3',
    },
    image: 'https://picsum.photos/600/600?random=3',
    caption: 'City lights at night 🌃',
    likes: 256,
    comments: 45,
    createdAt: '2024-01-14T20:00:00Z',
  },
  {
    _id: '4',
    user: {
      _id: '4',
      username: 'traveler',
      avatar: 'https://i.pravatar.cc/150?img=4',
    },
    image: 'https://picsum.photos/600/600?random=4',
    caption: 'Exploring new places ✈️',
    likes: 178,
    comments: 32,
    createdAt: '2024-01-14T15:45:00Z',
  },
  {
    _id: '5',
    user: {
      _id: '5',
      username: 'foodie',
      avatar: 'https://i.pravatar.cc/150?img=5',
    },
    image: 'https://picsum.photos/600/600?random=5',
    caption: 'Delicious homemade pasta 🍝',
    likes: 312,
    comments: 56,
    createdAt: '2024-01-13T18:30:00Z',
  },
]

export const postService = {
  // Get all posts with pagination
  getPosts: async (page = 1, limit = 10) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const start = (page - 1) * limit
        const end = start + limit
        const posts = mockPosts.slice(start, end)
        resolve({
          data: {
            posts,
            pagination: {
              page,
              limit,
              total: mockPosts.length,
              hasMore: end < mockPosts.length,
            },
          },
        })
      }, 800)
    })
  },

  // Get single post
  getPost: async (postId) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const post = mockPosts.find((p) => p._id === postId)
        if (post) {
          resolve({ data: post })
        } else {
          reject({ response: { data: { message: 'Post not found' } } })
        }
      }, 500)
    })
  },

  // Create new post
  createPost: async (postData) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const newPost = {
          _id: Date.now().toString(),
          user: {
            _id: postData.userId || '1',
            username: postData.username || 'johndoe',
            avatar: postData.avatar || 'https://i.pravatar.cc/150?img=1',
          },
          image: postData.image || `https://picsum.photos/600/600?random=${Date.now()}`,
          caption: postData.caption || '',
          likes: 0,
          comments: 0,
          createdAt: new Date().toISOString(),
        }
        mockPosts.unshift(newPost)
        resolve({ data: newPost })
      }, 1000)
    })
  },

  // Update post
  updatePost: async (postId, postData) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const postIndex = mockPosts.findIndex((p) => p._id === postId)
        if (postIndex !== -1) {
          mockPosts[postIndex] = {
            ...mockPosts[postIndex],
            ...postData,
          }
          resolve({ data: mockPosts[postIndex] })
        } else {
          reject({ response: { data: { message: 'Post not found' } } })
        }
      }, 800)
    })
  },

  // Delete post
  deletePost: async (postId) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const postIndex = mockPosts.findIndex((p) => p._id === postId)
        if (postIndex !== -1) {
          mockPosts.splice(postIndex, 1)
          resolve({ data: { message: 'Post deleted successfully' } })
        } else {
          reject({ response: { data: { message: 'Post not found' } } })
        }
      }, 800)
    })
  },
}
