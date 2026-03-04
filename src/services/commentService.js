// Mock data for development
const mockComments = {
  '1': [
    {
      _id: 'c1',
      user: { _id: '2', username: 'janedoe', avatar: 'https://i.pravatar.cc/150?img=2' },
      text: 'Amazing shot! 😍',
      createdAt: '2024-01-15T11:00:00Z',
    },
    {
      _id: 'c2',
      user: { _id: '3', username: 'photographer', avatar: 'https://i.pravatar.cc/150?img=3' },
      text: 'Love the colors!',
      createdAt: '2024-01-15T11:30:00Z',
    },
  ],
  '2': [
    {
      _id: 'c3',
      user: { _id: '1', username: 'johndoe', avatar: 'https://i.pravatar.cc/150?img=1' },
      text: 'Looks delicious! 😋',
      createdAt: '2024-01-15T09:45:00Z',
    },
  ],
}

export const commentService = {
  // Get comments for a post
  getComments: async (postId) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ data: mockComments[postId] || [] })
      }, 500)
    })
  },

  // Create comment
  createComment: async (postId, text, userData = {}) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const newComment = {
          _id: 'c' + Date.now(),
          user: {
            _id: userData.userId || '1',
            username: userData.username || 'johndoe',
            avatar: userData.avatar || 'https://i.pravatar.cc/150?img=1',
          },
          text: text,
          createdAt: new Date().toISOString(),
        }
        if (!mockComments[postId]) {
          mockComments[postId] = []
        }
        mockComments[postId].push(newComment)
        resolve({ data: newComment })
      }, 600)
    })
  },

  // Update comment
  updateComment: async (commentId, commentData) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        let found = false
        Object.keys(mockComments).forEach((postId) => {
          const commentIndex = mockComments[postId].findIndex(
            (c) => c._id === commentId
          )
          if (commentIndex !== -1) {
            mockComments[postId][commentIndex] = {
              ...mockComments[postId][commentIndex],
              ...commentData,
            }
            found = true
            resolve({ data: mockComments[postId][commentIndex] })
          }
        })
        if (!found) {
          reject({ response: { data: { message: 'Comment not found' } } })
        }
      }, 600)
    })
  },

  // Delete comment
  deleteComment: async (commentId) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        let found = false
        Object.keys(mockComments).forEach((postId) => {
          const commentIndex = mockComments[postId].findIndex(
            (c) => c._id === commentId
          )
          if (commentIndex !== -1) {
            mockComments[postId].splice(commentIndex, 1)
            found = true
            resolve({ data: { likeId: commentId } })
          }
        })
        if (!found) {
          reject({ response: { data: { message: 'Comment not found' } } })
        }
      }, 600)
    })
  },
}
