// Offline storage utilities for PWA

export const offlineStorage = {
  // Save data to IndexedDB for offline access
  savePost: async (post) => {
    try {
      const db = await openDB()
      const tx = db.transaction('posts', 'readwrite')
      const store = tx.objectStore('posts')
      await store.put(post)
      await tx.done
      db.close()
    } catch (error) {
      console.error('Error saving post offline:', error)
    }
  },

  // Get all offline posts
  getOfflinePosts: async () => {
    try {
      const db = await openDB()
      const tx = db.transaction('posts', 'readonly')
      const store = tx.objectStore('posts')
      const posts = await store.getAll()
      await tx.done
      db.close()
      return posts
    } catch (error) {
      console.error('Error getting offline posts:', error)
      return []
    }
  },

  // Save comments offline
  saveComment: async (comment) => {
    try {
      const db = await openDB()
      const tx = db.transaction('comments', 'readwrite')
      const store = tx.objectStore('comments')
      await store.put(comment)
      await tx.done
      db.close()
    } catch (error) {
      console.error('Error saving comment offline:', error)
    }
  },

  // Queue actions for when back online
  queueAction: async (action) => {
    try {
      const queue = JSON.parse(localStorage.getItem('actionQueue') || '[]')
      queue.push({
        ...action,
        timestamp: Date.now(),
      })
      localStorage.setItem('actionQueue', JSON.stringify(queue))
    } catch (error) {
      console.error('Error queuing action:', error)
    }
  },

  // Process queued actions when back online
  processQueue: async () => {
    try {
      const queue = JSON.parse(localStorage.getItem('actionQueue') || '[]')
      const processed = []

      for (const action of queue) {
        try {
          // Process each action based on its type
          await processAction(action)
          processed.push(action)
        } catch (error) {
          console.error('Error processing action:', error)
        }
      }

      // Remove processed actions from queue
      const remaining = queue.filter(
        (action) => !processed.includes(action)
      )
      localStorage.setItem('actionQueue', JSON.stringify(remaining))
    } catch (error) {
      console.error('Error processing queue:', error)
    }
  },

  // Cache images for offline access
  cacheImage: async (url) => {
    try {
      const cache = await caches.open('instapp-images')
      await cache.add(url)
    } catch (error) {
      console.error('Error caching image:', error)
    }
  },

  // Get cached image
  getCachedImage: async (url) => {
    try {
      const cache = await caches.open('instapp-images')
      const response = await cache.match(url)
      return response
    } catch (error) {
      console.error('Error getting cached image:', error)
      return null
    }
  },
}

// Open IndexedDB
function openDB() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open('InstaAppDB', 1)

    request.onerror = () => reject(request.error)
    request.onsuccess = () => resolve(request.result)

    request.onupgradeneeded = (event) => {
      const db = event.target.result

      // Create stores if they don't exist
      if (!db.objectStoreNames.contains('posts')) {
        db.createObjectStore('posts', { keyPath: '_id' })
      }
      if (!db.objectStoreNames.contains('comments')) {
        db.createObjectStore('comments', { keyPath: '_id' })
      }
      if (!db.objectStoreNames.contains('likes')) {
        db.createObjectStore('likes', { keyPath: '_id' })
      }
    }
  })
}

// Process individual action
async function processAction(action) {
  // This would integrate with your API to sync offline actions
  console.log('Processing action:', action.type)
  // Implementation depends on your action types
}

// Export utility to check online status
export const isOnline = () => navigator.onLine

// Export utility to listen for online/offline events
export const onOnlineStatusChange = (callback) => {
  window.addEventListener('online', () => callback(true))
  window.addEventListener('offline', () => callback(false))
}
