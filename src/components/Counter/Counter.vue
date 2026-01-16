<template>
    <div class="counter__display" :class="{ 'counter--high': count >= threshold }">
      <p>Compteur : <strong>{{ count }}</strong></p>
    </div>

    <!-- Messages conditionnels -->
    <p v-if="count >= threshold" class="counter__message success">
      Bravo, vous avez cliqué plus de {{ threshold }} fois !
    </p>
    <p v-else class="counter__message info">
      Cliquez plus de {{ threshold }} fois pour débloquer un message spécial.
    </p>

    <!-- Boutons -->
    <div class="counter__actions">
      <button @click="increment">Incrémenter</button>
      <button @click="decrement">Décrémenter</button>
      <button @click="reset">Réinitialiser</button>
    </div>
</template>

<script setup>
import { ref } from 'vue'

const count = ref(0)
const threshold = 5

const increment = () => count.value++
const decrement = () => count.value--
const reset = () => count.value = 0
</script>

<style scoped>

.counter__display {
  font-size: 1.5rem;
  margin-bottom: 1rem;
  padding: 1rem;
  border-radius: 8px;
  background-color: #e2e8f0;
  color: #0f172a;
  transition: background-color 0.3s ease, color 0.3s ease;
}

.counter__display.counter--high {
  background-color: #fee2e2;
  color: #b91c1c;
}

.counter__message {
  margin-bottom: 1rem;
  font-weight: 500;
}

.counter__message.success {
  color: #16a34a;
}

.counter__message.info {
  color: #2563eb;
}

.counter__actions button {
  margin: 0 0.25rem;
  padding: 0.5rem 1rem;
  border-radius: 6px;
  border: none;
  cursor: pointer;
  font-weight: 500;
  transition: background-color 0.2s ease, color 0.2s ease;
}

.counter__actions button:nth-child(1) {
  background-color: #0f172a;
  color: #fff;
}

.counter__actions button:nth-child(1):hover {
  background-color: #020617;
}

.counter__actions button:nth-child(2) {
  background-color: #ef4444;
  color: #fff;
}

.counter__actions button:nth-child(2):hover {
  background-color: #b91c1c;
}

.counter__actions button:nth-child(3) {
  background-color: #64748b;
  color: #fff;
}

.counter__actions button:nth-child(3):hover {
  background-color: #475569;
}
</style>
