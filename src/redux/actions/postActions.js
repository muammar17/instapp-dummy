export const fetchPosts = (page, limit, reset = false) => ({
  type: 'FETCH_POSTS_REQUEST',
  payload: { page, limit, reset },
})

export const fetchPost = (postId) => ({
  type: 'FETCH_POST_REQUEST',
  payload: postId,
})

export const createPost = (postData) => ({
  type: 'CREATE_POST_REQUEST',
  payload: postData,
})

export const updatePost = (postId, postData) => ({
  type: 'UPDATE_POST_REQUEST',
  payload: { postId, ...postData },
})

export const deletePost = (postId) => ({
  type: 'DELETE_POST_REQUEST',
  payload: postId,
})

export const clearPostError = () => ({
  type: 'CLEAR_POST_ERROR',
})

export const resetPosts = () => ({
  type: 'RESET_POSTS',
})
