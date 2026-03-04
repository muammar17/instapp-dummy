import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { fetchPost } from '../redux/actions/postActions'
import { fetchComments } from '../redux/actions/commentActions'
import { likePost, unlikePost, fetchLikes } from '../redux/actions/likeActions'
import { PulseLoader } from 'react-spinners'
import { formatDistanceToNow } from 'date-fns'
import CommentSection from '../components/CommentSection'

const PostDetailPage = () => {
  const { postId } = useParams()
  const dispatch = useDispatch()
  const { currentPost, loading } = useSelector((state) => state.posts)
  const { user } = useSelector((state) => state.auth)
  const { likes } = useSelector((state) => state.likes)
  const { comments } = useSelector((state) => state.comments)
  const [isLiked, setIsLiked] = useState(false)

  useEffect(() => {
    dispatch(fetchPost(postId))
    dispatch(fetchComments(postId))
    dispatch(fetchLikes(postId))
  }, [postId, dispatch])

  useEffect(() => {
    if (likes[postId]) {
      const liked = likes[postId].some((like) => like.user._id === user?._id)
      setIsLiked(liked)
    }
  }, [likes, postId, user])

  const handleLike = () => {
    if (isLiked) {
      dispatch(unlikePost(postId))
    } else {
      dispatch(likePost(postId))
    }
    setIsLiked(!isLiked)
  }

  if (loading || !currentPost) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <PulseLoader color="#E1306C" size={15} />
      </div>
    )
  }

  const postLikes = likes[postId] || []
  const postComments = comments[postId] || []

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-5xl mx-auto px-4">
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="flex flex-col md:flex-row">
            {/* Image Section */}
            <div className="md:w-2/3 bg-black flex items-center justify-center">
              <img
                src={currentPost.image}
                alt={currentPost.caption}
                className="max-h-[80vh] w-full object-contain"
              />
            </div>

            {/* Info Section */}
            <div className="md:w-1/3 flex flex-col">
              {/* Header */}
              <div className="p-4 border-b">
                <div className="flex items-center justify-between">
                  <Link
                    to={`/profile/${currentPost.user.username}`}
                    className="flex items-center space-x-3"
                  >
                    <img
                      src={currentPost.user.avatar}
                      alt={currentPost.user.username}
                      className="w-10 h-10 rounded-full object-cover"
                    />
                    <p className="font-semibold">
                      {currentPost.user.username}
                    </p>
                  </Link>
                  <button className="text-gray-400 hover:text-gray-600">
                    <svg
                      className="w-5 h-5"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Caption */}
              <div className="p-4 flex-1 overflow-y-auto">
                <div className="flex space-x-3 mb-4">
                  <img
                    src={currentPost.user.avatar}
                    alt={currentPost.user.username}
                    className="w-8 h-8 rounded-full object-cover flex-shrink-0"
                  />
                  <div>
                    <p className="text-sm">
                      <Link
                        to={`/profile/${currentPost.user.username}`}
                        className="font-semibold mr-2"
                      >
                        {currentPost.user.username}
                      </Link>
                      {currentPost.caption}
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      {formatDistanceToNow(new Date(currentPost.createdAt), {
                        addSuffix: true,
                      })}
                    </p>
                  </div>
                </div>

                {/* Comments */}
                {postComments.length > 0 && (
                  <CommentSection postId={postId} comments={postComments} />
                )}
              </div>

              {/* Actions */}
              <div className="p-4 border-t">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-4">
                    <button
                      onClick={handleLike}
                      className={`transition-transform active:scale-90 ${
                        isLiked ? 'text-pink-600' : 'text-gray-700'
                      }`}
                    >
                      <svg
                        className="w-7 h-7"
                        fill={isLiked ? 'currentColor' : 'none'}
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                        />
                      </svg>
                    </button>
                    <button className="text-gray-700 transition-transform active:scale-90">
                      <svg
                        className="w-7 h-7"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                        />
                      </svg>
                    </button>
                    <button className="text-gray-700 transition-transform active:scale-90">
                      <svg
                        className="w-7 h-7"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"
                        />
                      </svg>
                    </button>
                  </div>
                  <button className="text-gray-700 transition-transform active:scale-90">
                    <svg
                      className="w-7 h-7"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"
                      />
                    </svg>
                  </button>
                </div>

                {/* Likes Count */}
                {postLikes.length > 0 && (
                  <p className="font-semibold text-sm mb-2">
                    {postLikes.length} {postLikes.length === 1 ? 'like' : 'likes'}
                  </p>
                )}

                {/* Timestamp */}
                <p className="text-xs text-gray-500">
                  {formatDistanceToNow(new Date(currentPost.createdAt), {
                    addSuffix: true,
                  })}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PostDetailPage
