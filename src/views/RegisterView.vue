<script setup>
import { ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useEvents } from '../composables/useEvents.js'
import { useRegistration } from '../composables/useRegistration.js'
import SuccessModal from '../components/SuccessModal.vue'
import '../styles/RegisterView.css'

const route = useRoute()
const router = useRouter()
const { getById } = useEvents()

const event = computed(() => getById(route.params.id))
const { isLoading, error, isRegistered, register } = useRegistration(route.params.id)

const form = ref({ name: '', email: '', phone: '' })
const errors = ref({})
const showSuccess = ref(false)

function validate() {
  errors.value = {}
  if (!form.value.name.trim()) errors.value.name = "Ім'я є обов'язковим"
  if (!form.value.email.trim()) {
    errors.value.email = 'Email є обов\'язковим'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.value.email)) {
    errors.value.email = 'Невірний формат email'
  } else if (isRegistered(form.value.email)) {
    errors.value.email = 'Цей email вже зареєстровано на подію'
  }
  return Object.keys(errors.value).length === 0
}

async function submit() {
  if (!validate()) return
  const ok = await register(form.value)
  if (ok) showSuccess.value = true
}

function onClose() {
  showSuccess.value = false
  router.push(`/events/${route.params.id}`)
}
</script>

<template>
  <div class="register-page">
    <RouterLink :to="`/events/${route.params.id}`" class="back-link">← До події</RouterLink>

    <div v-if="!event" class="not-found">Подію не знайдено</div>

    <template v-else>
      <h1 class="page-title">Реєстрація на «{{ event.title }}»</h1>

      <form class="reg-form" @submit.prevent="submit">
        <div class="field">
          <label>Ім'я та прізвище</label>
          <input v-model="form.name" class="input" />
          <span v-if="errors.name" class="error">{{ errors.name }}</span>
        </div>

        <div class="field">
          <label>Email</label>
          <input v-model="form.email" type="email" class="input" />
          <span v-if="errors.email" class="error">{{ errors.email }}</span>
        </div>

        <div class="field">
          <label>Телефон (необов'язково)</label>
          <input v-model="form.phone" type="tel" class="input" placeholder="+380..." />
        </div>

        <span v-if="error" class="error">{{ error }}</span>

        <button type="submit" class="btn" :disabled="isLoading">
          {{ isLoading ? 'Реєстрація...' : 'Підтвердити реєстрацію' }}
        </button>
      </form>
    </template>

    <Teleport to="body">
      <SuccessModal v-if="showSuccess" :event-title="event?.title" @close="onClose" />
    </Teleport>
  </div>
</template>
