import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Routes, Route, Navigate } from 'react-router-dom'
import { loadUser as loadUserAction } from './redux/actions/authActions'

// Pages
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import FeedPage from './pages/FeedPage'
import ProfilePage from './pages/ProfilePage'
import PostDetailPage from './pages/PostDetailPage'

// Components
import ProtectedRoute from './components/ProtectedRoute'
import Navbar from './components/Navbar'
import Notification from './components/Notification'
import OfflineBanner from './components/OfflineBanner'

// Styles
import './App.css'

function App() {
  const dispatch = useDispatch()
  const { isAuthenticated } = useSelector((state) => state.auth)
  const { isOnline } = useSelector((state) => state.ui)
  const [showCreatePost, setShowCreatePost] = useState(false)

  useEffect(() => {
    const token = localStorage.getItem('instapp_token')
    if (token) {
      dispatch(loadUserAction())
    }

    // Listen for online/offline events
    const handleOnline = () => dispatch({ type: 'SET_ONLINE_STATUS', payload: true })
    const handleOffline = () => dispatch({ type: 'SET_ONLINE_STATUS', payload: false })

    window.addEventListener('online', handleOnline)
    window.addEventListener('offline', handleOffline)

    return () => {
      window.removeEventListener('online', handleOnline)
      window.removeEventListener('offline', handleOffline)
    }
  }, [dispatch])

  return (
    <div className="min-h-screen bg-gray-50">
      {!isOnline && <OfflineBanner />}

      {isAuthenticated && (
        <Navbar onCreatePost={() => setShowCreatePost(true)} />
      )}

      <main className={isAuthenticated ? 'pt-16' : ''}>
        <Routes>
          {/* Public routes */}
          <Route
            path="/login"
            element={
              isAuthenticated ? <Navigate to="/" replace /> : <LoginPage />
            }
          />
          <Route
            path="/register"
            element={
              isAuthenticated ? <Navigate to="/" replace /> : <RegisterPage />
            }
          />

          {/* Protected routes */}
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <FeedPage showCreatePost={showCreatePost} setShowCreatePost={setShowCreatePost} />
              </ProtectedRoute>
            }
          />
          <Route
            path="/profile/:username?"
            element={
              <ProtectedRoute>
                <ProfilePage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/post/:postId"
            element={
              <ProtectedRoute>
                <PostDetailPage />
              </ProtectedRoute>
            }
          />

          {/* Catch all - redirect to home or login */}
          <Route
            path="*"
            element={
              <Navigate to={isAuthenticated ? '/' : '/login'} replace />
            }
          />
        </Routes>
      </main>

      <Notification />
    </div>
  )
}

export default App
