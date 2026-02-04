export default ({ app, store }, inject) => {
  inject('activityTracker', {
    add (activity) {
      if (!activity || typeof activity !== 'string') {
        return
      }

      const storageKey = 'activity'
      let activities = []

      try {
        const stored = localStorage.getItem(storageKey)
        if (stored) {
          activities = JSON.parse(stored)
        }
      } catch (error) {
        console.error('Failed to parse stored activities:', error)
        activities = []
      }

      if (!Array.isArray(activities)) {
        activities = []
      }

      activities.unshift(activity)

      if (activities.length > 50) {
        activities = activities.slice(0, 50)
      }

      try {
        localStorage.setItem(storageKey, JSON.stringify(activities))
      } catch (error) {
        console.error('Failed to save activity to localStorage:', error)
      }
    },

    get () {
      try {
        const stored = localStorage.getItem('activity')
        if (stored) {
          const activities = JSON.parse(stored)
          return Array.isArray(activities) ? activities : []
        }
      } catch (error) {
        console.error('Failed to retrieve activities:', error)
      }
      return []
    },

    clear () {
      try {
        localStorage.removeItem('activity')
      } catch (error) {
        console.error('Failed to clear activities:', error)
      }
    }
  })
}
