<template>
  <section class="todos-api">
    <header class="todos-api__header">
      <h2>Liste de tâches à faire avec API</h2>
      <p>
        Cette démo montre la gestion d'état, l'appel API, et la réactivité avec Vue 3.
      </p>
    </header>

    <button class="toggle-timer" @click="showTimer = !showTimer">
      {{ showTimer ? 'Cacher le timer' : 'Afficher le timer' }}
    </button>
    <Timer v-if="showTimer" />

    <div v-if="loading" class="todos-api__loading">
      Chargement des tâches...
    </div>

    <div v-else>
      <div v-if="todos.length === 0" class="todos-api__empty">
        Vous n'avez pas de tâches à faire
      </div>

      <div v-else>
        <label class="todos-api__hide">
          <input type="checkbox" v-model="hideCompleted" />
          Masquer les tâches complétées
        </label>
        <ul class="todos-api__list">
          <li 
            v-for="todo in sortedTodos" 
            :key="todo.date"
            :class="{ completed: todo.completed }"
          >
            <label>
              <input type="checkbox" v-model="todo.completed" />
              {{ todo.title }}
            </label>
          </li>
        </ul>
      </div>
    </div>

    <p v-if="!loading && todos.length > 0" class="todos-api__end">
      Toutes les tâches ont été chargées.
    </p>

  </section>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import Timer from './Timer.vue'
import { fetchTodos } from '@/api/todos.js'

const todos = ref([])
const showTimer = ref(true)
const hideCompleted = ref(false)
const loading = ref(true)

onMounted(async () => {
  try {
    todos.value = await fetchTodos()
  } catch (err) {
    console.error('Erreur lors du chargement des todos', err)
  } finally {
    loading.value = false
  }
})

const sortedTodos = computed(() => {
  if (!todos.value) return []

  let sorted = todos.value.slice().sort((a, b) => a.completed - b.completed)
  if (hideCompleted.value) sorted = sorted.filter(t => !t.completed)
  return sorted
})
</script>

<style scoped>
.todos-api {
  max-width: 700px;
  margin: 0 auto;
  padding: 2rem;
  background-color: #f8fafc;
  border-radius: 10px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.05);
  text-align: center;
}

.todos-api__header h2 {
  margin-bottom: 0.5rem;
}

.todos-api__header p {
  color: #64748b;
  margin-bottom: 1.5rem;
}

.todos-api__loading {
  color: #2563eb;
  font-weight: 600;
  margin-bottom: 1rem;
}

.todos-api__list {
  list-style: none;
  padding: 0;
  margin: 1rem 0;
}

.todos-api__list li {
  padding: 0.5rem;
  border-bottom: 1px solid #e2e8f0;
  text-align: left;
}

.todos-api__list li.completed {
  text-decoration: line-through;
  opacity: 0.5;
}

.todos-api__hide {
  display: block;
  margin-top: 1rem;
  font-weight: 500;
}

.todos-api__end {
  color: #16a34a;
  margin-top: 1rem;
  font-weight: 600;
}

.toggle-timer {
  margin-bottom: 1rem;
  padding: 0.5rem 1rem;
  border-radius: 6px;
  border: none;
  background-color: #0f172a;
  color: #fff;
  cursor: pointer;
  font-weight: 500;
}

.toggle-timer:hover {
  background-color: #020617;
}
</style>
