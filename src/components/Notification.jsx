import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'

const Notification = () => {
  const dispatch = useDispatch()
  const { notifications } = useSelector((state) => state.ui)

  useEffect(() => {
    if (notifications.length > 0) {
      const timer = setTimeout(() => {
        dispatch({
          type: 'REMOVE_NOTIFICATION',
          payload: notifications[0].id,
        })
      }, 3000)

      return () => clearTimeout(timer)
    }
  }, [notifications, dispatch])

  return (
    <div className="fixed top-20 right-4 z-50 space-y-2">
      {notifications.map((notification) => (
        <div
          key={notification.id}
          className={`px-4 py-3 rounded-lg shadow-lg slide-up ${
            notification.type === 'success'
              ? 'bg-green-500 text-white'
              : notification.type === 'error'
              ? 'bg-red-500 text-white'
              : 'bg-blue-500 text-white'
          }`}
        >
          <p className="text-sm font-medium">{notification.message}</p>
        </div>
      ))}
    </div>
  )
}

export default Notification
