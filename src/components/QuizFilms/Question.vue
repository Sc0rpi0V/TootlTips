<template>
  <div class="question">
    <h3>{{ question.question }}</h3>
    <ul>
      <li v-for="(choice, index) in randomChoices" :key="choice">
        <Answer
          :id="`answer-${index}`"
          :disabled="hasAnswer"
          :value="choice"
          :correctAnswer="question.correct_answer"
          v-model="answer"
          @change="handleAnswer"
        />
      </li>
    </ul>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted, watch } from 'vue';
import { shuffleArray } from '../../composables/array.js';
import Answer from './Answer.vue';

const props = defineProps({
  question: { type: Object, required: true }
});

const emits = defineEmits(['answer']);
const answer = ref(null);

const hasAnswer = computed(() => answer.value !== null);
const randomChoices = computed(() => shuffleArray(props.question.choices));

let timer = null;

const emitAnswer = () => {
  if (answer.value !== null) {
    emits('answer', answer.value);
  }
};

const handleAnswer = () => {
  clearTimeout(timer);
  timer = setTimeout(() => emitAnswer(), 1000);
};

onMounted(() => {
  timer = setTimeout(() => emitAnswer(), 5000);
});

onUnmounted(() => {
  clearTimeout(timer);
});

watch(
  () => props.question,
  () => {
    answer.value = null;
    clearTimeout(timer);
    timer = setTimeout(() => emitAnswer(), 5000);
  }
);
</script>

<style scoped>
.question {
  padding-top: 2rem;
}

.question button {
  margin-left: auto;
  display: block;
}
</style>
