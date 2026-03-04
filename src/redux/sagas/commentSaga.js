import { put, takeEvery, call } from 'redux-saga/effects'
import { commentService } from '../../services/commentService'

// Worker Sagas
function* fetchCommentsSaga(action) {
  try {
    const response = yield call(commentService.getComments, action.payload)
    yield put({
      type: 'FETCH_COMMENTS_SUCCESS',
      payload: {
        postId: action.payload,
        comments: response.data,
      },
    })
  } catch (error) {
    yield put({
      type: 'FETCH_COMMENTS_FAILURE',
      payload: error.response?.data?.message || 'Gagal memuat komentar',
    })
  }
}

function* createCommentSaga(action) {
  try {
    const { postId, text, userData } = action.payload
    console.log('createCommentSaga called:', { postId, text, userData })
    const response = yield call(commentService.createComment, postId, text, userData)
    console.log('createCommentSaga response:', response.data)
    yield put({
      type: 'CREATE_COMMENT_SUCCESS',
      payload: {
        postId: postId,
        comment: response.data,
      },
    })
  } catch (error) {
    yield put({
      type: 'CREATE_COMMENT_FAILURE',
      payload: error.response?.data?.message || 'Gagal membuat komentar',
    })
    yield put({
      type: 'ADD_NOTIFICATION',
      payload: {
        type: 'error',
        message: error.response?.data?.message || 'Gagal membuat komentar',
      },
    })
  }
}

function* updateCommentSaga(action) {
  try {
    const { commentId, ...data } = action.payload
    const response = yield call(commentService.updateComment, commentId, data)
    yield put({
      type: 'UPDATE_COMMENT_SUCCESS',
      payload: response.data,
    })
    yield put({
      type: 'ADD_NOTIFICATION',
      payload: {
        type: 'success',
        message: 'Komentar berhasil diperbarui!',
      },
    })
  } catch (error) {
    yield put({
      type: 'UPDATE_COMMENT_FAILURE',
      payload: error.response?.data?.message || 'Gagal memperbarui komentar',
    })
  }
}

function* deleteCommentSaga(action) {
  try {
    const { commentId, postId } = action.payload
    yield call(commentService.deleteComment, commentId)
    yield put({
      type: 'DELETE_COMMENT_SUCCESS',
      payload: { commentId, postId },
    })
    yield put({
      type: 'ADD_NOTIFICATION',
      payload: {
        type: 'success',
        message: 'Komentar berhasil dihapus!',
      },
    })
  } catch (error) {
    yield put({
      type: 'DELETE_COMMENT_FAILURE',
      payload: error.response?.data?.message || 'Gagal menghapus komentar',
    })
  }
}

// Watcher Saga
function* commentSaga() {
  yield takeEvery('FETCH_COMMENTS_REQUEST', fetchCommentsSaga)
  yield takeEvery('CREATE_COMMENT_REQUEST', createCommentSaga)
  yield takeEvery('UPDATE_COMMENT_REQUEST', updateCommentSaga)
  yield takeEvery('DELETE_COMMENT_REQUEST', deleteCommentSaga)
}

export default commentSaga
