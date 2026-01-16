<template>
  <div class="step-progress">
    <p class="step-text">
      Étape {{ value + 1 }} / {{ max + 1 }}
    </p>
    <progress
      class="progress-bar"
      :value="value + 1"
      :max="max + 1"
      :aria-valuenow="value + 1"
      :aria-valuemax="max + 1"
      aria-label="Progression du quiz"
    />
  </div>
</template>

<script setup>
const props = defineProps({
  value: { type: Number, required: true },
  max: { type: Number, required: true }
});
</script>

<style scoped>
.step-progress {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.step-text {
  font-weight: 500;
}

.progress-bar {
  width: 100%;
  height: 1rem;
  appearance: none;
}

.progress-bar::-webkit-progress-bar {
  background-color: #e5e7eb;
  border-radius: 0.25rem;
}

.progress-bar::-webkit-progress-value {
  background-color: #3b82f6;
  border-radius: 0.25rem;
}

.progress-bar::-moz-progress-bar {
  background-color: #3b82f6;
  border-radius: 0.25rem;
}
</style>
