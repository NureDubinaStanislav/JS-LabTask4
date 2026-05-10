<script setup>
import { computed } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import { useEvents } from '../composables/useEvents.js'
import { useRegistration } from '../composables/useRegistration.js'
import AttendeeList from '../components/AttendeeList.vue'
import '../styles/EventDetailView.css'

const route = useRoute()
const { getById } = useEvents()

const event = computed(() => getById(route.params.id))
const { getAttendees, registrations } = useRegistration(route.params.id)

const attendees = computed(() => getAttendees())
const spotsLeft = computed(() => event.value ? event.value.capacity - attendees.value.length : 0)
</script>

<template>
  <div class="detail-page">
    <div v-if="!event" class="not-found">
      <p>Подію не знайдено</p>
      <RouterLink to="/" class="btn">До списку</RouterLink>
    </div>

    <template v-else>
      <img :src="event.image" :alt="event.title" class="detail-image" />

      <div class="detail-body">
        <div class="detail-header">
          <span class="category-badge">{{ event.category }}</span>
          <h1 class="detail-title">{{ event.title }}</h1>
        </div>

        <dl class="detail-meta">
          <dt>Дата</dt><dd>{{ event.date }}</dd>
          <dt>Місце</dt><dd>{{ event.location }}</dd>
          <dt>Місць залишилось</dt>
          <dd :class="{ 'spots-low': spotsLeft <= 5 }">{{ spotsLeft }} з {{ event.capacity }}</dd>
        </dl>

        <p class="detail-desc">{{ event.description }}</p>

        <RouterLink
          v-if="spotsLeft > 0"
          :to="`/events/${event.id}/register`"
          class="btn"
        >
          Зареєструватися
        </RouterLink>
        <p v-else class="no-spots">Місця закінчились</p>

        <AttendeeList :attendees="attendees" />
      </div>
    </template>
  </div>
</template>
