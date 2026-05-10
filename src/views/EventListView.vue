<script setup>
import { ref, computed } from 'vue'
import { useEvents } from '../composables/useEvents.js'
import EventCard from '../components/EventCard.vue'
import '../styles/EventListView.css'

const { events } = useEvents()

const search = ref('')
const filterCategory = ref('')

const categories = computed(() => [...new Set(events.value.map(e => e.category))])

const filtered = computed(() => {
  let list = events.value
  if (filterCategory.value) list = list.filter(e => e.category === filterCategory.value)
  if (search.value.trim()) {
    const q = search.value.trim().toLowerCase()
    list = list.filter(e => e.title.toLowerCase().includes(q) || e.location.toLowerCase().includes(q))
  }
  return list
})
</script>

<template>
  <div class="list-page">
    <h1 class="page-title">Найближчі події</h1>

    <div class="filters">
      <input v-model="search" class="filter-input" placeholder="Пошук за назвою або місцем..." />
      <select v-model="filterCategory" class="filter-select">
        <option value="">Усі категорії</option>
        <option v-for="c in categories" :key="c" :value="c">{{ c }}</option>
      </select>
    </div>

    <p v-if="filtered.length === 0" class="empty">Подій не знайдено</p>

    <div v-else class="events-grid">
      <EventCard v-for="event in filtered" :key="event.id" :event="event" />
    </div>
  </div>
</template>
