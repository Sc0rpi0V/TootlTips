<template>
  <div class="recap">
    <h1 class="recap-title">Récapitulatif</h1>

    <p class="recap-message">
      {{ hasWon ? quiz.success_message : quiz.failure_message }}
    </p>

    <p class="recap-score">
      Score : {{ score }} / {{ quiz.questions.length }}
    </p>

    <div class="recap-actions">
      <button
        v-if="!hasWon"
        @click="handleRestart"
        class="btn-restart"
      >
        Recommencer
      </button>

      <button
        v-else
        @click="handleNext"
        class="btn-other"
      >
        Quiz suivant
      </button>
    </div>

  </div>
</template>

<script setup>
import { computed } from 'vue';

const props = defineProps({
  quiz: { type: Object, required: true },
  answers: { type: Array, required: true }
});

const emit = defineEmits(['restart', 'next']);

const score = computed(() =>
  props.quiz.questions.reduce((acc, question, index) => {
    return question.correct_answer === props.answers[index] ? acc + 1 : acc;
  }, 0)
);

const hasWon = computed(() => score.value >= props.quiz.minimum_score);

const handleRestart = () => {
  emit('restart');
};

const handleNext = () => {
  emit('next');
};
</script>

<style scoped>
.recap {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  padding: 1rem;
}

.recap-title {
  font-size: 1.75rem;
  font-weight: bold;
}

.recap-message {
  font-size: 1.25rem;
  color: #333;
}

.recap-score {
  font-weight: 500;
}

.recap-actions {
  display: flex;
  gap: 0.5rem;
}

.btn-restart,
.btn-other {
  padding: 0.5rem 1rem;
  border: none;
  border-radius: 0.25rem;
  cursor: pointer;
}

.btn-restart {
  background-color: #ef4444; 
  color: #fff;
}

.btn-other {
  background-color: #3b82f6;
  color: #fff;
}
</style>
