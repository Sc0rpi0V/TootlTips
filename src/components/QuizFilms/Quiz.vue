<template>
  <div class="quiz-container">
    <h1 class="quiz-title">{{ quiz.title }}</h1>

    <Progress 
      :value="step" 
      :max="quiz.questions.length - 1" 
    />

    <Question
      v-if="state === 'question'"
      :key="currentQuestion.question"
      :question="currentQuestion"
      @answer="handleAnswer"
    />

    <Recap
      v-if="state === 'recap'"
      :answers="answers"
      :quiz="quiz"
      @restart="restartQuiz"
      @next="emitNext"
    />
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue';
import Progress from './Progress.vue';
import Question from './Question.vue';
import Recap from './Recap.vue';

const props = defineProps({
  quiz: { type: Object, required: true }
});

const state = ref('question');

const step = ref(0);

const answers = ref(props.quiz.questions.map(() => null));

const currentQuestion = computed(() => props.quiz.questions[step.value]);

const resetQuizState = () => {
  step.value = 0;
  state.value = 'question';
  answers.value = props.quiz.questions.map(() => null);
};

watch(
  () => props.quiz,
  () => {
    resetQuizState();
  },
  { immediate: true }
);

const handleAnswer = (answer) => {
  answers.value[step.value] = answer;

  if (step.value >= props.quiz.questions.length - 1) {
    state.value = 'recap';
  } else {
    step.value += 1;
  }
};

const restartQuiz = () => {
  step.value = 0;
  state.value = 'question';
  answers.value = props.quiz.questions.map(() => null);
};

const emit = defineEmits(['restart', 'next']);

const emitNext = () => {
  emit('next');
};

</script>

<style scoped>
.quiz-container {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.quiz-title {
  font-size: 1.75rem;
  font-weight: bold;
  margin-bottom: 1rem;
}
</style>
