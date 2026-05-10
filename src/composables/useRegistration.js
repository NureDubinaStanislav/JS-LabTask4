import { ref } from 'vue'
import { useLocalStorage } from './useLocalStorage.js'

const registrations = useLocalStorage('event-registrations', {})

function fakeRequest(shouldFail = false) {
  return new Promise((resolve, reject) =>
    setTimeout(() => (shouldFail ? reject(new Error('Помилка сервера')) : resolve()), 1000)
  )
}

export function useRegistration(eventId) {
  const isLoading = ref(false)
  const error = ref(null)

  const id = Number(eventId)

  function getAttendees() {
    return registrations.value[id] ?? []
  }

  function isRegistered(email) {
    return getAttendees().some(a => a.email === email)
  }

  async function register(formData) {
    isLoading.value = true
    error.value = null

    const attendee = { ...formData, registeredAt: new Date().toISOString() }

    if (!registrations.value[id]) registrations.value[id] = []
    registrations.value[id].push(attendee)

    try {
      await fakeRequest(false)
    } catch (err) {
      registrations.value[id] = registrations.value[id].filter(a => a.email !== formData.email)
      error.value = err.message
      isLoading.value = false
      return false
    }

    isLoading.value = false
    return true
  }

  return { isLoading, error, getAttendees, isRegistered, register, registrations }
}
