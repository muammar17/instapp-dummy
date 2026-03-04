import { put, takeEvery, call } from 'redux-saga/effects'
import { likeService } from '../../services/likeService'

// Worker Sagas
function* fetchLikesSaga(action) {
  try {
    const response = yield call(likeService.getLikes, action.payload)
    yield put({
      type: 'FETCH_LIKES_SUCCESS',
      payload: {
        postId: action.payload,
        likes: response.data,
      },
    })
  } catch (error) {
    yield put({
      type: 'FETCH_LIKES_FAILURE',
      payload: error.response?.data?.message || 'Gagal memuat likes',
    })
  }
}

function* likePostSaga(action) {
  try {
    // Get userId from action or use default '1'
    const userId = action.userId || '1'
    const response = yield call(likeService.likePost, action.payload, userId)
    yield put({
      type: 'LIKE_POST_SUCCESS',
      payload: {
        postId: action.payload,
        like: response.data,
      },
    })
  } catch (error) {
    yield put({
      type: 'LIKE_POST_FAILURE',
      payload: error.response?.data?.message || 'Gagal like postingan',
    })
  }
}

function* unlikePostSaga(action) {
  try {
    // Get userId from action or use default '1'
    const userId = action.userId || '1'
    const response = yield call(likeService.unlikePost, action.payload, userId)
    yield put({
      type: 'UNLIKE_POST_SUCCESS',
      payload: {
        postId: action.payload,
        likeId: response.data.likeId,
      },
    })
  } catch (error) {
    yield put({
      type: 'UNLIKE_POST_FAILURE',
      payload: error.response?.data?.message || 'Gagal unlike postingan',
    })
  }
}

// Watcher Saga
function* likeSaga() {
  yield takeEvery('FETCH_LIKES_REQUEST', fetchLikesSaga)
  yield takeEvery('LIKE_POST_REQUEST', likePostSaga)
  yield takeEvery('UNLIKE_POST_REQUEST', unlikePostSaga)
}

export default likeSaga
