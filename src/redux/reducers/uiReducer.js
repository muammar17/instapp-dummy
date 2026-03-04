const initialState = {
  sidebarOpen: false,
  modalOpen: false,
  modalType: null,
  modalData: null,
  notifications: [],
  theme: localStorage.getItem('theme') || 'light',
  isOnline: navigator.onLine,
}

const uiReducer = (state = initialState, action) => {
  switch (action.type) {
    case 'TOGGLE_SIDEBAR':
      return {
        ...state,
        sidebarOpen: !state.sidebarOpen,
      }

    case 'OPEN_MODAL':
      return {
        ...state,
        modalOpen: true,
        modalType: action.payload.type,
        modalData: action.payload.data || null,
      }

    case 'CLOSE_MODAL':
      return {
        ...state,
        modalOpen: false,
        modalType: null,
        modalData: null,
      }

    case 'ADD_NOTIFICATION':
      return {
        ...state,
        notifications: [
          ...state.notifications,
          {
            id: Date.now(),
            ...action.payload,
          },
        ],
      }

    case 'REMOVE_NOTIFICATION':
      return {
        ...state,
        notifications: state.notifications.filter(
          notification => notification.id !== action.payload
        ),
      }

    case 'SET_THEME':
      localStorage.setItem('theme', action.payload)
      return {
        ...state,
        theme: action.payload,
      }

    case 'SET_ONLINE_STATUS':
      return {
        ...state,
        isOnline: action.payload,
      }

    default:
      return state
  }
}

export default uiReducer
