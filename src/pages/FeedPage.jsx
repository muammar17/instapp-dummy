import { useEffect, useState, useRef } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchPosts, createPost, updatePost, deletePost } from '../redux/actions/postActions'
import { fetchComments } from '../redux/actions/commentActions'
import { likePost, unlikePost, fetchLikes } from '../redux/actions/likeActions'
import PostCard from '../components/PostCard'
import CreatePostModal from '../components/CreatePostModal'
import { PulseLoader } from 'react-spinners'

const FeedPage = ({ showCreatePost: propShowCreatePost, setShowCreatePost: propSetShowCreatePost }) => {
  const dispatch = useDispatch()
  const { posts, loading, pagination } = useSelector((state) => state.posts)
  const { user } = useSelector((state) => state.auth)
  const { likes } = useSelector((state) => state.likes)
  const { comments } = useSelector((state) => state.comments)

  // Use internal state if props not provided (backward compatibility)
  const [internalShowCreatePost, setInternalShowCreatePost] = useState(false)
  const showCreatePost = propShowCreatePost !== undefined ? propShowCreatePost : internalShowCreatePost
  const setShowCreatePost = propSetShowCreatePost || setInternalShowCreatePost

  const observerTarget = useRef(null)

  useEffect(() => {
    dispatch(fetchPosts(1, 10, true))
  }, [dispatch])

  useEffect(() => {
    // Load likes for all posts
    posts.forEach((post) => {
      if (!likes[post._id]) {
        dispatch(fetchLikes(post._id))
      }
    })
  }, [posts, dispatch, likes])

  // Infinite scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && pagination.hasMore && !loading) {
          dispatch(fetchPosts(pagination.page + 1, 10))
        }
      },
      { threshold: 1.0 }
    )

    if (observerTarget.current) {
      observer.observe(observerTarget.current)
    }

    return () => {
      if (observerTarget.current) {
        observer.unobserve(observerTarget.current)
      }
    }
  }, [observerTarget, pagination, loading, dispatch])

  const handleLike = (postId) => {
    const postLikes = likes[postId] || []
    const isLiked = postLikes.some((like) => like.user._id === user?._id)

    console.log('handleLike called:', {
      postId,
      userId: user?._id,
      isLiked,
      currentLikes: postLikes.length,
      postLikes
    })

    if (isLiked) {
      console.log('Dispatching UNLIKE for post:', postId)
      dispatch(unlikePost(postId, user?._id))
    } else {
      console.log('Dispatching LIKE for post:', postId)
      dispatch(likePost(postId, user?._id))
    }
  }

  const handleLoadComments = (postId) => {
    if (!comments[postId]) {
      dispatch(fetchComments(postId))
    }
  }

  const handleEditPost = (postId, postData) => {
    dispatch(updatePost(postId, postData))
  }

  const handleDeletePost = (postId) => {
    dispatch(deletePost(postId))
  }

  const handleCreatePost = (postData) => {
    dispatch(createPost(postData))
    setShowCreatePost(false)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Feed */}
          <div className="lg:col-span-2 space-y-6">
            {/* Posts */}
            {posts.map((post) => (
              <PostCard
                key={post._id}
                post={post}
                likes={likes[post._id] || []}
                comments={comments[post._id] || []}
                onLike={handleLike}
                onLoadComments={handleLoadComments}
                onEdit={handleEditPost}
                onDelete={handleDeletePost}
              />
            ))}

            {/* Loading Indicator */}
            {loading && (
              <div className="flex justify-center py-4">
                <PulseLoader color="#E1306C" size={15} />
              </div>
            )}

            {/* Observer Target for Infinite Scroll */}
            {pagination.hasMore && !loading && (
              <div ref={observerTarget} className="h-10" />
            )}

            {/* No More Posts */}
            {!pagination.hasMore && posts.length > 0 && (
              <div className="text-center py-6 text-gray-500">
                <p>You're all caught up!</p>
              </div>
            )}

            {/* Empty State */}
            {!loading && posts.length === 0 && (
              <div className="text-center py-12">
                <div className="text-6xl mb-4">📸</div>
                <h3 className="text-xl font-semibold text-gray-700 mb-2">
                  No Posts Yet
                </h3>
                <p className="text-gray-500">
                  Be the first to share a moment!
                </p>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="hidden lg:block">
            <div className="bg-white rounded-xl shadow-md p-6 sticky top-20">
              <h3 className="font-semibold text-gray-700 mb-4">
                Suggestions For You
              </h3>
              <div className="space-y-4">
                {[
                  { username: 'photographer', name: 'Pro Photographer' },
                  { username: 'traveler', name: 'World Traveler' },
                  { username: 'foodie', name: 'Food Lover' },
                ].map((suggestion, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between"
                  >
                    <div className="flex items-center space-x-3">
                      <img
                        src={`https://i.pravatar.cc/150?img=${index + 10}`}
                        alt={suggestion.username}
                        className="w-10 h-10 rounded-full object-cover"
                      />
                      <div>
                        <p className="font-medium text-sm">
                          {suggestion.username}
                        </p>
                        <p className="text-xs text-gray-500">
                          {suggestion.name}
                        </p>
                      </div>
                    </div>
                    <button className="text-pink-600 text-sm font-medium hover:text-pink-700">
                      Follow
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Create Post Modal */}
      {showCreatePost && (
        <CreatePostModal
          onClose={() => setShowCreatePost(false)}
          onCreatePost={handleCreatePost}
        />
      )}
    </div>
  )
}

export default FeedPage
