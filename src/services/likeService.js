// Mock data for development
const mockLikes = {
  '1': [
    {
      _id: 'l1',
      user: { _id: '2', username: 'janedoe', avatar: 'https://i.pravatar.cc/150?img=2' },
      createdAt: '2024-01-15T10:35:00Z',
    },
  ],
  '2': [
    {
      _id: 'l2',
      user: { _id: '1', username: 'johndoe', avatar: 'https://i.pravatar.cc/150?img=1' },
      createdAt: '2024-01-15T09:20:00Z',
    },
  ],
}

export const likeService = {
  // Get likes for a post
  getLikes: async (postId) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ data: mockLikes[postId] || [] })
      }, 400)
    })
  },

  // Like a post
  likePost: async (postId, userId = '1') => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (!mockLikes[postId]) {
          mockLikes[postId] = []
        }

        // Check if user already liked this post
        const alreadyLiked = mockLikes[postId].some(
          (like) => like.user._id === userId
        )

        if (alreadyLiked) {
          reject({
            response: {
              data: { message: 'User already liked this post' }
            }
          })
          return
        }

        const newLike = {
          _id: 'l' + Date.now(),
          user: {
            _id: userId,
            username: 'johndoe',
            avatar: 'https://i.pravatar.cc/150?img=1',
          },
          createdAt: new Date().toISOString(),
        }

        mockLikes[postId].push(newLike)
        resolve({ data: newLike })
      }, 500)
    })
  },

  // Unlike a post
  unlikePost: async (postId, userId = '1') => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (!mockLikes[postId]) {
          reject({
            response: { data: { message: 'No likes found' } }
          })
          return
        }

        // Find the user's like
        const likeIndex = mockLikes[postId].findIndex(
          (like) => like.user._id === userId
        )

        if (likeIndex === -1) {
          reject({
            response: { data: { message: 'User has not liked this post' } }
          })
          return
        }

        // Remove the user's like
        const removedLike = mockLikes[postId].splice(likeIndex, 1)[0]
        resolve({ data: { likeId: removedLike._id } })
      }, 500)
    })
  },
}
