export const fetchLikes = (postId) => ({
  type: 'FETCH_LIKES_REQUEST',
  payload: postId,
})

export const likePost = (postId, userId) => ({
  type: 'LIKE_POST_REQUEST',
  payload: postId,
  userId,
})

export const unlikePost = (postId, userId) => ({
  type: 'UNLIKE_POST_REQUEST',
  payload: postId,
  userId,
})

export const clearLikeError = () => ({
  type: 'CLEAR_LIKE_ERROR',
})
