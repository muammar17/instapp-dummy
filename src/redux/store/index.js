import { createStore, combineReducers, applyMiddleware } from 'redux'
import createSagaMiddleware from 'redux-saga'
import { persistStore, persistReducer } from 'redux-persist'
import storage from 'redux-persist/lib/storage'

// Reducers
import authReducer from '../reducers/authReducer'
import postReducer from '../reducers/postReducer'
import commentReducer from '../reducers/commentReducer'
import likeReducer from '../reducers/likeReducer'
import uiReducer from '../reducers/uiReducer'

// Root Saga
import rootSaga from '../sagas/rootSaga'

// Persist config
const persistConfig = {
  key: 'root',
  storage,
  whitelist: ['auth', 'posts', 'comments', 'likes'], // Only persist these reducers
}

// Root reducer
const rootReducer = combineReducers({
  auth: authReducer,
  posts: postReducer,
  comments: commentReducer,
  likes: likeReducer,
  ui: uiReducer,
})

const persistedReducer = persistReducer(persistConfig, rootReducer)

// Create saga middleware
const sagaMiddleware = createSagaMiddleware()

// Create store
const store = createStore(
  persistedReducer,
  applyMiddleware(sagaMiddleware)
)

// Run saga
sagaMiddleware.run(rootSaga)

// Persistor
const persistor = persistStore(store)

export { store, persistor }
export default store
