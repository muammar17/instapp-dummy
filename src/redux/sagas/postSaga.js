import { put, takeEvery, call, takeLatest } from 'redux-saga/effects'
import { postService } from '../../services/postService'

// Worker Sagas
function* fetchPostsSaga(action) {
  try {
    const response = yield call(
      postService.getPosts,
      action.payload.page,
      action.payload.limit
    )
    yield put({
      type: 'FETCH_POSTS_SUCCESS',
      payload: {
        posts: response.data.posts,
        pagination: response.data.pagination,
        reset: action.payload.reset || false,
      },
    })
  } catch (error) {
    yield put({
      type: 'FETCH_POSTS_FAILURE',
      payload: error.response?.data?.message || 'Gagal memuat postingan',
    })
  }
}

function* fetchPostSaga(action) {
  try {
    const response = yield call(postService.getPost, action.payload)
    yield put({
      type: 'FETCH_POST_SUCCESS',
      payload: response.data,
    })
  } catch (error) {
    yield put({
      type: 'FETCH_POST_FAILURE',
      payload: error.response?.data?.message || 'Gagal memuat postingan',
    })
  }
}

function* createPostSaga(action) {
  try {
    const response = yield call(postService.createPost, action.payload)
    yield put({
      type: 'CREATE_POST_SUCCESS',
      payload: response.data,
    })
    yield put({
      type: 'ADD_NOTIFICATION',
      payload: {
        type: 'success',
        message: 'Postingan berhasil dibuat!',
      },
    })
  } catch (error) {
    yield put({
      type: 'CREATE_POST_FAILURE',
      payload: error.response?.data?.message || 'Gagal membuat postingan',
    })
    yield put({
      type: 'ADD_NOTIFICATION',
      payload: {
        type: 'error',
        message: error.response?.data?.message || 'Gagal membuat postingan',
      },
    })
  }
}

function* updatePostSaga(action) {
  try {
    const { postId, ...data } = action.payload
    const response = yield call(postService.updatePost, postId, data)
    yield put({
      type: 'UPDATE_POST_SUCCESS',
      payload: response.data,
    })
    yield put({
      type: 'ADD_NOTIFICATION',
      payload: {
        type: 'success',
        message: 'Postingan berhasil diperbarui!',
      },
    })
  } catch (error) {
    yield put({
      type: 'UPDATE_POST_FAILURE',
      payload: error.response?.data?.message || 'Gagal memperbarui postingan',
    })
  }
}

function* deletePostSaga(action) {
  try {
    yield call(postService.deletePost, action.payload)
    yield put({
      type: 'DELETE_POST_SUCCESS',
      payload: action.payload,
    })
    yield put({
      type: 'ADD_NOTIFICATION',
      payload: {
        type: 'success',
        message: 'Postingan berhasil dihapus!',
      },
    })
  } catch (error) {
    yield put({
      type: 'DELETE_POST_FAILURE',
      payload: error.response?.data?.message || 'Gagal menghapus postingan',
    })
    yield put({
      type: 'ADD_NOTIFICATION',
      payload: {
        type: 'error',
        message: error.response?.data?.message || 'Gagal menghapus postingan',
      },
    })
  }
}

// Watcher Saga
function* postSaga() {
  yield takeLatest('FETCH_POSTS_REQUEST', fetchPostsSaga)
  yield takeEvery('FETCH_POST_REQUEST', fetchPostSaga)
  yield takeEvery('CREATE_POST_REQUEST', createPostSaga)
  yield takeEvery('UPDATE_POST_REQUEST', updatePostSaga)
  yield takeEvery('DELETE_POST_REQUEST', deletePostSaga)
}

export default postSaga
