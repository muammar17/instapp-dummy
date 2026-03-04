import api from './api'

// Mock data for development
const mockUsers = [
  {
    _id: '1',
    username: 'johndoe',
    email: 'john@example.com',
    fullName: 'John Doe',
    avatar: 'https://i.pravatar.cc/150?img=1',
    bio: 'Photography enthusiast',
    followers: 1250,
    following: 450,
  },
]

export const authService = {
  // Register new user
  register: async (userData) => {
    // Simulate API call
    return new Promise((resolve) => {
      setTimeout(() => {
        const newUser = {
          _id: Date.now().toString(),
          ...userData,
          avatar: `https://i.pravatar.cc/150?img=${Math.floor(Math.random() * 70)}`,
          followers: 0,
          following: 0,
        }
        mockUsers.push(newUser)
        resolve({ data: { message: 'Registration successful', user: newUser } })
      }, 1000)
    })
  },

  // Login user
  login: async (credentials) => {
    // Simulate API call
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const user = mockUsers.find(
          (u) =>
            u.email === credentials.email && u.password === credentials.password
        )
        if (user) {
          const token = 'mock_jwt_token_' + Date.now()
          resolve({
            data: {
              token,
              user: { ...user, password: undefined },
            },
          })
        } else {
          // For demo, accept any login
          const token = 'mock_jwt_token_' + Date.now()
          resolve({
            data: {
              token,
              user: {
                _id: Date.now().toString(),
                username: credentials.email.split('@')[0],
                email: credentials.email,
                fullName: credentials.email.split('@')[0],
                avatar: `https://i.pravatar.cc/150?img=${Math.floor(Math.random() * 70)}`,
                bio: 'Hello world!',
                followers: 0,
                following: 0,
              },
            },
          })
        }
      }, 1000)
    })
  },

  // Load user data
  loadUser: async () => {
    // Simulate API call
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          data: {
            _id: '1',
            username: 'johndoe',
            email: 'john@example.com',
            fullName: 'John Doe',
            avatar: 'https://i.pravatar.cc/150?img=1',
            bio: 'Photography enthusiast',
            followers: 1250,
            following: 450,
          },
        })
      }, 500)
    })
  },

  // Logout
  logout: async () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ data: { message: 'Logout successful' } })
      }, 500)
    })
  },
}
