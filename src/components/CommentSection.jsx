import { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { formatDistanceToNow } from 'date-fns'
import { createComment, deleteComment } from '../redux/actions/commentActions'

const CommentSection = ({ postId, comments = [] }) => {
  const dispatch = useDispatch()
  const { user } = useSelector((state) => state.auth)
  const [newComment, setNewComment] = useState('')

  // Debug: Track renders
  useEffect(() => {
    console.log('CommentSection rendered:', {
      postId,
      commentsCount: comments.length,
      commentIds: comments.map(c => c._id)
    })
  })

  const handleSubmitComment = (e) => {
    e.preventDefault()
    if (newComment.trim()) {
      console.log('Submitting comment:', {
        postId,
        text: newComment,
        user,
        currentCommentsCount: comments.length
      })
      dispatch(
        createComment(postId, newComment, {
          userId: user?._id,
          username: user?.username,
          avatar: user?.avatar,
        })
      )
      setNewComment('')
    }
  }

  const handleDeleteComment = (commentId) => {
    console.log('Deleting comment:', {
      commentId,
      postId,
      currentCommentsCount: comments.length
    })
    dispatch(deleteComment(commentId, postId))
  }

  return (
    <div className="border-t border-gray-200 p-4 space-y-4">
      {comments.map((comment) => (
        <div key={comment._id} className="flex space-x-3">
          <img
            src={comment.user.avatar}
            alt={comment.user.username}
            className="w-8 h-8 rounded-full object-cover flex-shrink-0"
          />
          <div className="flex-1">
            <div className="bg-gray-100 rounded-2xl px-3 py-2">
              <p className="font-semibold text-sm">{comment.user.username}</p>
              <p className="text-sm">{comment.text}</p>
            </div>
            <div className="flex items-center space-x-4 mt-1 text-xs text-gray-500">
              <span>
                {formatDistanceToNow(new Date(comment.createdAt), {
                  addSuffix: true,
                })}
              </span>
              <button className="font-semibold hover:text-gray-700">Like</button>
              <button className="font-semibold hover:text-gray-700">Reply</button>
              {comment.user._id === user?._id && (
                <button
                  onClick={() => handleDeleteComment(comment._id)}
                  className="font-semibold text-red-500 hover:text-red-700"
                >
                  Delete
                </button>
              )}
            </div>
          </div>
        </div>
      ))}

      <form onSubmit={handleSubmitComment} className="flex space-x-3">
        <img
          src={user?.avatar || 'https://via.placeholder.com/32'}
          alt={user?.username}
          className="w-8 h-8 rounded-full object-cover flex-shrink-0"
        />
        <input
          type="text"
          value={newComment}
          onChange={(e) => setNewComment(e.target.value)}
          placeholder="Add a comment..."
          className="flex-1 bg-gray-100 rounded-full px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-pink-500"
        />
        <button
          type="submit"
          disabled={!newComment.trim()}
          className="text-gray-700 font-semibold disabled:opacity-50 hover:text-gray-900 transition-colors"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
            />
          </svg>
        </button>
      </form>
    </div>
  )
}

export default CommentSection
