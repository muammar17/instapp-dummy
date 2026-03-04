const initialState = {
  comments: {},
  loading: false,
  error: null,
}

const commentReducer = (state = initialState, action) => {
  switch (action.type) {
    case 'FETCH_COMMENTS_REQUEST':
    case 'CREATE_COMMENT_REQUEST':
    case 'UPDATE_COMMENT_REQUEST':
    case 'DELETE_COMMENT_REQUEST':
      return {
        ...state,
        loading: true,
        error: null,
      }

    case 'FETCH_COMMENTS_SUCCESS':
      return {
        ...state,
        loading: false,
        comments: {
          ...state.comments,
          [action.payload.postId]: action.payload.comments,
        },
        error: null,
      }

    case 'CREATE_COMMENT_SUCCESS':
      const postId = action.payload.postId
      const existingComments = state.comments[postId] || []
      const newComment = action.payload.comment || action.payload
      console.log('CREATE_COMMENT_SUCCESS - Reducer:', {
        postId,
        existingCommentsCount: existingComments.length,
        newComment,
        payload: action.payload
      })
      return {
        ...state,
        loading: false,
        comments: {
          ...state.comments,
          [postId]: [...existingComments, newComment],
        },
        error: null,
      }

    case 'UPDATE_COMMENT_SUCCESS':
      return {
        ...state,
        loading: false,
        comments: Object.keys(state.comments).reduce((acc, postId) => {
          acc[postId] = state.comments[postId].map(comment =>
            comment._id === action.payload._id ? action.payload : comment
          )
          return acc
        }, {}),
        error: null,
      }

    case 'DELETE_COMMENT_SUCCESS':
      const deletePostId = action.payload.postId
      const commentId = action.payload.commentId
      const postComments = state.comments[deletePostId] || []
      console.log('DELETE_COMMENT_SUCCESS - Reducer:', {
        deletePostId,
        commentId,
        postCommentsCount: postComments.length,
        payload: action.payload
      })
      return {
        ...state,
        loading: false,
        comments: {
          ...state.comments,
          [deletePostId]: postComments.filter(
            comment => comment._id !== commentId
          ),
        },
        error: null,
      }

    case 'FETCH_COMMENTS_FAILURE':
    case 'CREATE_COMMENT_FAILURE':
    case 'UPDATE_COMMENT_FAILURE':
    case 'DELETE_COMMENT_FAILURE':
      return {
        ...state,
        loading: false,
        error: action.payload,
      }

    case 'CLEAR_COMMENT_ERROR':
      return {
        ...state,
        error: null,
      }

    default:
      return state
  }
}

export default commentReducer
