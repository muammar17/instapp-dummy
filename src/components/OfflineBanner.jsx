import { useSelector } from 'react-redux'

const OfflineBanner = () => {
  const { isOnline } = useSelector((state) => state.ui)

  return (
    !isOnline && (
      <div className="fixed top-0 left-0 right-0 bg-gray-800 text-white text-center py-2 z-50">
        <p className="text-sm">
          ⚠️ Anda sedang offline. Beberapa fitur mungkin tidak tersedia.
        </p>
      </div>
    )
  )
}

export default OfflineBanner
