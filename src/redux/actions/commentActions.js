export const fetchComments = (postId) => ({
  type: 'FETCH_COMMENTS_REQUEST',
  payload: postId,
})

export const createComment = (postId, text, userData = {}) => ({
  type: 'CREATE_COMMENT_REQUEST',
  payload: { postId, text, userData },
})

export const updateComment = (commentId, text) => ({
  type: 'UPDATE_COMMENT_REQUEST',
  payload: { commentId, text },
})

export const deleteComment = (commentId, postId) => ({
  type: 'DELETE_COMMENT_REQUEST',
  payload: { commentId, postId },
})

export const clearCommentError = () => ({
  type: 'CLEAR_COMMENT_ERROR',
})
