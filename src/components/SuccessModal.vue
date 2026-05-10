<script setup>
import '../styles/SuccessModal.css'

defineProps({
  eventTitle: { type: String, default: '' }
})

const emit = defineEmits(['close'])
</script>

<template>
  <div class="modal-overlay" @click.self="emit('close')">
    <div class="modal">
      <div class="modal-icon">✓</div>
      <h2 class="modal-title">Реєстрацію підтверджено!</h2>
      <p class="modal-text">Ви успішно зареєструвались на «{{ eventTitle }}».</p>
      <button class="btn" @click="emit('close')">Повернутись до події</button>
    </div>
  </div>
</template>
