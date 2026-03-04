import { useState, useEffect } from 'react'
import { isOnline, onOnlineStatusChange } from '../utils/offlineStorage'

export const useOffline = () => {
  const [isOffline, setIsOffline] = useState(!isOnline())
  const [queueLength, setQueueLength] = useState(0)

  useEffect(() => {
    const updateQueueLength = () => {
      try {
        const queue = JSON.parse(localStorage.getItem('actionQueue') || '[]')
        setQueueLength(queue.length)
      } catch (error) {
        console.error('Error reading queue length:', error)
      }
    }

    // Initial check
    updateQueueLength()

    // Listen for online status changes
    const unsubscribe = onOnlineStatusChange((online) => {
      setIsOffline(!online)

      // If coming back online, process the queue
      if (online) {
        updateQueueLength()
        // Process queue would be triggered here
      }
    })

    return unsubscribe
  }, [])

  return {
    isOffline,
    queueLength,
  }
}
