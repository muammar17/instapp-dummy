import { useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { PulseLoader } from 'react-spinners'
import { fetchLikes } from '../redux/actions/likeActions'
import { fetchComments } from '../redux/actions/commentActions'
import { likePost, unlikePost } from '../redux/actions/likeActions'

const ProfilePage = () => {
  const { username } = useParams()
  const dispatch = useDispatch()
  const { user: currentUser, loading: authLoading } = useSelector((state) => state.auth)
  const { posts, loading: postsLoading } = useSelector((state) => state.posts)
  const { likes } = useSelector((state) => state.likes)
  const { comments } = useSelector((state) => state.comments)

  // For demo, using currentUser. In real app, fetch profile data based on username
  const profileUser = currentUser

  // Filter posts by current user
  const userPosts = posts.filter(
    (post) => post.user && post.user.username === (username || profileUser?.username)
  )

  // Load likes and comments for user posts
  useEffect(() => {
    userPosts.forEach((post) => {
      if (!likes[post._id]) {
        dispatch(fetchLikes(post._id))
      }
      if (!comments[post._id]) {
        dispatch(fetchComments(post._id))
      }
    })
  }, [userPosts, dispatch, likes, comments])

  // Show loading while auth is loading or user is not available
  if (authLoading || !profileUser) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <PulseLoader color="#E1306C" size={15} />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Profile Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row items-center md:items-start space-y-4 md:space-y-0 md:space-x-12">
            {/* Profile Picture */}
            <div className="flex-shrink-0">
              <img
                src={profileUser.avatar}
                alt={profileUser.username}
                className="w-32 h-32 md:w-40 md:h-40 rounded-full object-cover border-4 border-pink-500"
              />
            </div>

            {/* Profile Info */}
            <div className="flex-1 text-center md:text-left">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                <div>
                  <h1 className="text-2xl font-light mb-4 md:mb-0">
                    {profileUser.username}
                  </h1>
                </div>
                <div className="flex space-x-2">
                  <button className="px-6 py-2 bg-pink-600 text-white rounded-lg font-semibold hover:bg-pink-700 transition-colors">
                    Edit Profile
                  </button>
                  <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                    ⚙️
                  </button>
                </div>
              </div>

              {/* Stats */}
              <div className="flex justify-center md:justify-start space-x-8 mb-4">
                <div>
                  <span className="font-semibold">{userPosts.length}</span>{' '}
                  <span className="text-gray-600">posts</span>
                </div>
                <div>
                  <span className="font-semibold">
                    {profileUser.followers}
                  </span>{' '}
                  <span className="text-gray-600">followers</span>
                </div>
                <div>
                  <span className="font-semibold">
                    {profileUser.following}
                  </span>{' '}
                  <span className="text-gray-600">following</span>
                </div>
              </div>

              {/* Bio */}
              <div>
                <p className="font-semibold">{profileUser.fullName}</p>
                <p className="text-gray-600">{profileUser.bio}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Profile Navigation */}
      <div className="bg-white border-b border-gray-200 sticky top-16 z-10">
        <div className="max-w-4xl mx-auto px-4">
          <div className="flex space-x-12">
            <button className="py-4 border-t-2 border-pink-600 text-pink-600 font-semibold flex items-center space-x-2">
              <svg
                className="w-4 h-4"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" />
              </svg>
              <span>POSTS</span>
            </button>
            <button className="py-4 text-gray-600 font-semibold hover:text-gray-800 flex items-center space-x-2">
              <svg
                className="w-4 h-4"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M4 5a2 2 0 012-2h8a2 2 0 012 2v10a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm9 1H7v8h6V6z"
                  clipRule="evenodd"
                />
              </svg>
              <span>SAVED</span>
            </button>
            <button className="py-4 text-gray-600 font-semibold hover:text-gray-800 flex items-center space-x-2">
              <svg
                className="w-4 h-4"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M18 10c0 3.866-3.582 7-8 7a8.841 8.841 0 01-4.083-.98L2 17l1.338-3.123C2.493 12.767 2 11.434 2 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM7 9H5v2h2V9zm8 0h-2v2h2V9zM9 9h2v2H9V9z"
                  clipRule="evenodd"
                />
              </svg>
              <span>TAGGED</span>
            </button>
          </div>
        </div>
      </div>

      {/* Posts Grid */}
      <div className="max-w-4xl mx-auto px-4 py-6">
        {userPosts.length > 0 ? (
          <div className="grid grid-cols-3 gap-1 md:gap-4">
            {userPosts.map((post) => (
              <div key={post._id} className="aspect-square relative group">
                <Link to={`/post/${post._id}`}>
                  <img
                    src={post.image}
                    alt={post.caption}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center space-x-4">
                    <div className="flex items-center space-x-1 text-white">
                      <svg
                        className="w-5 h-5"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z"
                          clipRule="evenodd"
                        />
                      </svg>
                      <span className="font-semibold">
                        {(likes[post._id] || []).length}
                      </span>
                    </div>
                    <div className="flex items-center space-x-1 text-white">
                      <svg
                        className="w-5 h-5"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M18 10c0 3.866-3.582 7-8 7a8.841 8.841 0 01-4.083-.98L2 17l1.338-3.123C2.493 12.767 2 11.434 2 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM7 9H5v2h2V9zm8 0h-2v2h2V9zM9 9h2v2H9V9z"
                          clipRule="evenodd"
                        />
                      </svg>
                      <span className="font-semibold">
                        {(comments[post._id] || []).length}
                      </span>
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">📷</div>
            <h3 className="text-xl font-semibold text-gray-700 mb-2">
              No Posts Yet
            </h3>
            <p className="text-gray-500">
              When you post, they'll appear here.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

export default ProfilePage
