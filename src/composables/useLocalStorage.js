import { ref, watch } from 'vue'

export function useLocalStorage(key, defaultValue) {
  function read() {
    try {
      const raw = localStorage.getItem(key)
      return raw ? JSON.parse(raw) : defaultValue
    } catch {
      return defaultValue
    }
  }

  const data = ref(read())

  watch(data, val => localStorage.setItem(key, JSON.stringify(val)), { deep: true })

  return data
}
