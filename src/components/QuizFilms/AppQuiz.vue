<template>
  <div class="container">
    <div v-if="state === 'error'" role="alert">
      <p>Impossible de charger les quiz</p>
    </div>

    <div v-if="state === 'loading'" aria-busy="true">
      Chargement…
    </div>

    <Quiz
      v-if="currentQuiz"
      :quiz="currentQuiz"
      @restart="restartQuiz"
      @next="goToNextQuiz"
    />
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import Quiz from './Quiz.vue';

const quizzes = ref([]);
const currentQuizIndex = ref(0);
const state = ref('loading');

const quizFiles = [
  '/quiz.json',
  '/quiz_2.json',
  '/quiz_3.json'
];

const currentQuiz = computed(() => quizzes.value[currentQuizIndex.value]);

const restartQuiz = () => {
  // on ne change pas d’index
};

const goToNextQuiz = () => {
  if (currentQuizIndex.value < quizzes.value.length - 1) {
    currentQuizIndex.value += 1;
  } else {
    // fin de tous les quiz 
    currentQuizIndex.value = 0;
  }
};

onMounted(async () => {
  try {
    const results = await Promise.all(
      quizFiles.map(file => fetch(file).then(r => r.json()))
    );
    quizzes.value = results;
    state.value = 'idle';
  } catch (e) {
    console.error(e);
    state.value = 'error';
  }
});
</script>
