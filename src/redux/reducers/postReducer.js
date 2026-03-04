const initialState = {
  posts: [],
  currentPost: null,
  loading: false,
  error: null,
  uploadProgress: 0,
  pagination: {
    page: 1,
    limit: 10,
    total: 0,
    hasMore: true,
  },
}

const postReducer = (state = initialState, action) => {
  switch (action.type) {
    case 'FETCH_POSTS_REQUEST':
    case 'FETCH_POST_REQUEST':
    case 'CREATE_POST_REQUEST':
    case 'UPDATE_POST_REQUEST':
    case 'DELETE_POST_REQUEST':
      return {
        ...state,
        loading: true,
        error: null,
      }

    case 'FETCH_POSTS_SUCCESS':
      return {
        ...state,
        loading: false,
        posts: action.payload.reset
          ? action.payload.posts
          : [...state.posts, ...action.payload.posts],
        pagination: {
          ...state.pagination,
          ...action.payload.pagination,
        },
        error: null,
      }

    case 'FETCH_POST_SUCCESS':
      return {
        ...state,
        loading: false,
        currentPost: action.payload,
        error: null,
      }

    case 'CREATE_POST_SUCCESS':
      return {
        ...state,
        loading: false,
        posts: [action.payload, ...state.posts],
        uploadProgress: 0,
        error: null,
      }

    case 'UPDATE_POST_SUCCESS':
      return {
        ...state,
        loading: false,
        posts: state.posts.map(post =>
          post._id === action.payload._id ? action.payload : post
        ),
        currentPost: state.currentPost?._id === action.payload._id
          ? action.payload
          : state.currentPost,
        error: null,
      }

    case 'DELETE_POST_SUCCESS':
      return {
        ...state,
        loading: false,
        posts: state.posts.filter(post => post._id !== action.payload),
        currentPost: state.currentPost?._id === action.payload
          ? null
          : state.currentPost,
        error: null,
      }

    case 'FETCH_POSTS_FAILURE':
    case 'FETCH_POST_FAILURE':
    case 'CREATE_POST_FAILURE':
    case 'UPDATE_POST_FAILURE':
    case 'DELETE_POST_FAILURE':
      return {
        ...state,
        loading: false,
        error: action.payload,
      }

    case 'UPLOAD_PROGRESS':
      return {
        ...state,
        uploadProgress: action.payload,
      }

    case 'CLEAR_POST_ERROR':
      return {
        ...state,
        error: null,
      }

    case 'RESET_POSTS':
      return {
        ...state,
        posts: [],
        pagination: {
          ...initialState.pagination,
        },
      }

    default:
      return state
  }
}

export default postReducer
