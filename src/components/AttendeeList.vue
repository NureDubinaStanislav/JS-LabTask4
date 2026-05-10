<script setup>
import '../styles/AttendeeList.css'

defineProps({
  attendees: { type: Array, required: true }
})
</script>

<template>
  <div v-if="attendees.length > 0" class="attendee-block">
    <h3 class="attendee-title">Зареєстровані учасники ({{ attendees.length }})</h3>
    <ul class="attendee-list">
      <li v-for="a in attendees" :key="a.email" class="attendee-item">
        <span class="attendee-name">{{ a.name }}</span>
        <span class="attendee-email">{{ a.email }}</span>
      </li>
    </ul>
  </div>
</template>
