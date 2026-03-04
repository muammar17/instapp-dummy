import { put, takeEvery, call, takeLatest } from 'redux-saga/effects'
import { authService } from '../../services/authService'
import { TOKEN } from '../../utils/constants'

// Worker Sagas
function* registerSaga(action) {
  try {
    const response = yield call(authService.register, action.payload)
    yield put({ type: 'REGISTER_SUCCESS', payload: response.data })
    yield put({
      type: 'ADD_NOTIFICATION',
      payload: {
        type: 'success',
        message: 'Registrasi berhasil! Silakan login.',
      },
    })
  } catch (error) {
    yield put({
      type: 'REGISTER_FAILURE',
      payload: error.response?.data?.message || 'Registrasi gagal',
    })
    yield put({
      type: 'ADD_NOTIFICATION',
      payload: {
        type: 'error',
        message: error.response?.data?.message || 'Registrasi gagal',
      },
    })
  }
}

function* loginSaga(action) {
  try {
    const response = yield call(authService.login, action.payload)
    yield put({ type: 'LOGIN_SUCCESS', payload: response.data })
    yield put({
      type: 'ADD_NOTIFICATION',
      payload: {
        type: 'success',
        message: 'Login berhasil!',
      },
    })
  } catch (error) {
    yield put({
      type: 'LOGIN_FAILURE',
      payload: error.response?.data?.message || 'Login gagal',
    })
    yield put({
      type: 'ADD_NOTIFICATION',
      payload: {
        type: 'error',
        message: error.response?.data?.message || 'Login gagal',
      },
    })
  }
}

function* loadUserSaga() {
  try {
    const token = localStorage.getItem(TOKEN)
    if (!token) {
      yield put({ type: 'LOAD_USER_FAILURE', payload: 'No token found' })
      return
    }

    const response = yield call(authService.loadUser)
    yield put({ type: 'LOAD_USER_SUCCESS', payload: response.data })
  } catch (error) {
    yield put({
      type: 'LOAD_USER_FAILURE',
      payload: error.response?.data?.message || 'Gagal memuat user',
    })
    localStorage.removeItem(TOKEN)
  }
}

// Watcher Saga
function* authSaga() {
  yield takeEvery('REGISTER_REQUEST', registerSaga)
  yield takeEvery('LOGIN_REQUEST', loginSaga)
  yield takeLatest('LOAD_USER_REQUEST', loadUserSaga)
}

export default authSaga
