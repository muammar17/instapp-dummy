export const register = (userData) => ({
  type: 'REGISTER_REQUEST',
  payload: userData,
})

export const login = (credentials) => ({
  type: 'LOGIN_REQUEST',
  payload: credentials,
})

export const loadUser = () => ({
  type: 'LOAD_USER_REQUEST',
})

export const logout = () => ({
  type: 'LOGOUT',
})

export const clearError = () => ({
  type: 'CLEAR_ERROR',
})
