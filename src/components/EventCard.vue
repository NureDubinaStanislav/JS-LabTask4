<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { useRegistration } from '../composables/useRegistration.js'
import '../styles/EventCard.css'

const props = defineProps({
  event: { type: Object, required: true }
})

const { getAttendees } = useRegistration(props.event.id)
const spotsLeft = computed(() => props.event.capacity - getAttendees().length)
</script>

<template>
  <RouterLink :to="`/events/${event.id}`" class="event-card">
    <img :src="event.image" :alt="event.title" class="card-image" loading="lazy" />
    <div class="card-body">
      <span class="card-category">{{ event.category }}</span>
      <h2 class="card-title">{{ event.title }}</h2>
      <div class="card-meta">
        <span>{{ event.date }}</span>
        <span>{{ event.location }}</span>
      </div>
      <div class="card-spots" :class="{ low: spotsLeft <= 5 }">
        {{ spotsLeft > 0 ? `Місць: ${spotsLeft}` : 'Місць немає' }}
      </div>
    </div>
  </RouterLink>
</template>
