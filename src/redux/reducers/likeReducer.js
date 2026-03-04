const initialState = {
  likes: {},
  loading: false,
  error: null,
}

const likeReducer = (state = initialState, action) => {
  switch (action.type) {
    case 'LIKE_POST_REQUEST':
    case 'UNLIKE_POST_REQUEST':
    case 'FETCH_LIKES_REQUEST':
      return {
        ...state,
        loading: true,
        error: null,
      }

    case 'LIKE_POST_SUCCESS':
      return {
        ...state,
        loading: false,
        likes: {
          ...state.likes,
          [action.payload.postId]: [
            ...(state.likes[action.payload.postId] || []),
            action.payload.like,
          ],
        },
        error: null,
      }

    case 'UNLIKE_POST_SUCCESS':
      return {
        ...state,
        loading: false,
        likes: {
          ...state.likes,
          [action.payload.postId]: (state.likes[action.payload.postId] || []).filter(
            like => like._id !== action.payload.likeId
          ),
        },
        error: null,
      }

    case 'FETCH_LIKES_SUCCESS':
      return {
        ...state,
        loading: false,
        likes: {
          ...state.likes,
          [action.payload.postId]: action.payload.likes,
        },
        error: null,
      }

    case 'LIKE_POST_FAILURE':
    case 'UNLIKE_POST_FAILURE':
    case 'FETCH_LIKES_FAILURE':
      return {
        ...state,
        loading: false,
        error: action.payload,
      }

    case 'CLEAR_LIKE_ERROR':
      return {
        ...state,
        error: null,
      }

    default:
      return state
  }
}

export default likeReducer
