<template>
  <div class="weekly-notes">
    <h2>Pense-bêtes de la semaine</h2>

    <div class="days">
      <button
        v-for="day in days"
        :key="day"
        :class="{ active: day === selectedDay }"
        @click="selectedDay = day"
      >
        {{ day }}
      </button>
    </div>

    <div class="notes">
      <ul v-if="notes[selectedDay].length">
        <li v-for="(note, index) in notes[selectedDay]" :key="index">
          {{ note }}
          <button @click="removeNote(index)">×</button>
        </li>
      </ul>

      <p v-else class="empty">Aucune note pour ce jour.</p>
    </div>

    <form @submit.prevent="addNote" class="add-note">
      <input
        v-model="newNote"
        type="text"
        placeholder="Ajouter un pense-bête"
        required
      />
      <button type="submit">Ajouter</button>
    </form>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue';

const STORAGE_KEY = 'weekly-notes';

const days = [
  'Lundi',
  'Mardi',
  'Mercredi',
  'Jeudi',
  'Vendredi',
  'Samedi',
  'Dimanche'
];

const selectedDay = ref(days[0]);
const newNote = ref('');

const defaultNotes = Object.fromEntries(days.map(day => [day, []]));

const notes = ref(
  JSON.parse(localStorage.getItem(STORAGE_KEY)) || defaultNotes
);

watch(
  notes,
  (value) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(value));
  },
  { deep: true }
);

const addNote = () => {
  notes.value[selectedDay.value].push(newNote.value);
  newNote.value = '';
};

const removeNote = (index) => {
  notes.value[selectedDay.value].splice(index, 1);
};
</script>

<style scoped>
.weekly-notes {
  max-width: 500px;
  margin: 2rem auto;
  padding: 1.5rem;
  background: #fff8dc;
  border-radius: 0.75rem;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.05);
}

h2 {
  margin-bottom: 1rem;
}

.days {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 1rem;
}

.days button {
  padding: 0.4rem 0.6rem;
  border: none;
  border-radius: 0.25rem;
  cursor: pointer;
  background: #e5e7eb;
}

.days button.active {
  background: #facc15;
  font-weight: bold;
}

.notes ul {
  padding-left: 1rem;
}

.notes li {
  display: flex;
  justify-content: space-between;
  background: #fff;
  margin-bottom: 0.5rem;
  padding: 0.4rem 0.6rem;
  border-radius: 0.25rem;
}

.notes button {
  background: none;
  border: none;
  color: #ef4444;
  cursor: pointer;
}

.empty {
  font-style: italic;
  color: #6b7280;
}

.add-note {
  display: flex;
  gap: 0.5rem;
  margin-top: 1rem;
}

.add-note input {
  flex: 1;
  padding: 0.4rem;
}

.add-note button {
  padding: 0.4rem 0.75rem;
  background: #22c55e;
  color: white;
  border: none;
  border-radius: 0.25rem;
}
</style>
