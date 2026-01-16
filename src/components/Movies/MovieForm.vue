<template>
    <form class="movie-form" @submit.prevent="submit">
        <input
            type="text"
            placeholder="Ajouter un film"
            v-model="movieName"
            aria-label="Nom du film"
        />
        <button type="submit">
            Ajouter
        </button>
    </form>
</template>

<script setup>
import { ref } from 'vue'

const emit = defineEmits(['add-movie'])
const movieName = ref('')

const submit = () => {
    if (!movieName.value.trim()) return

    emit('add-movie', movieName.value.trim())
    movieName.value = ''
}
</script>

<style scoped>
.movie-form {
    display: flex;
    gap: 0.75rem;
    margin-top: 1.5rem;
}

.movie-form input {
    flex: 1;
    padding: 0.5rem 0.75rem;
    border-radius: 6px;
    border: 1px solid #cbd5f5;
}

.movie-form button {
    padding: 0.5rem 1rem;
    border-radius: 6px;
    background-color: #0f172a;
    color: #ffffff;
    border: none;
    cursor: pointer;
}

.movie-form button:hover {
    background-color: #020617;
}
</style>
