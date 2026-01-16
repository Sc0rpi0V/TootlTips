<template>
    <section class="movie-list">
        <div class="movie-list__header">
            <h2>
                Films ({{ movies.length }})
            </h2>

            <button
                class="sort-button"
                @click="sortMovies"
                :disabled="movies.length < 2"
            >
                Trier A → Z
            </button>
            <button 
                class="sort-button"
                @click="invertSortMovies"
                :disabled="movies.length <2"
            >
                Trier Z -> A
            </button>
        </div>

        <ul v-if="movies.length" class="movie-list__items">
            <li
                v-for="movie in movies"
                :key="movie"
                class="movie-item"
            >
                <span>{{ movie }}</span>
                <button
                    class="delete-button"
                    @click="deleteMovie(movie)"
                >
                    Supprimer
                </button>
            </li>
        </ul>

        <p v-else class="movie-list__empty">
            Aucun film pour le moment. Ajoutez-en un !
        </p>

        <MovieForm @add-movie="addMovie" />
    </section>
</template>

<script setup>
import { ref } from 'vue'
import MovieForm from './MovieForm.vue'

const movies = ref([
    'Matrix',
    'Lilo & Stitch',
    'Titanic',
    'Spider Man',
    'Le Seigneur des Anneaux'
])

const deleteMovie = (movie) => {
    movies.value = movies.value.filter(m => m !== movie)
}

const sortMovies = () => {
    movies.value.sort((a, b) => a.localeCompare(b))
}

const invertSortMovies = () => {
    movies.value.sort((b, a) => a.localeCompare(b))
}

const addMovie = (movieName) => {
    movies.value.push(movieName)
}
</script>

<style scoped>
.movie-list {
    background-color: #f8fafc;
    border-radius: 10px;
    padding: 1.5rem;
}

.movie-list__header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 1rem;
}

.movie-list__header h2 {
    font-size: 1.1rem;
}

.sort-button {
    background-color: #e2e8f0;
    border: none;
    padding: 0.4rem 0.75rem;
    border-radius: 6px;
    cursor: pointer;
}

.sort-button:disabled {
    opacity: 0.5;
    cursor: not-allowed;
}

.movie-list__items {
    list-style: none;
    padding: 0;
    margin: 0;
}

.movie-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0.5rem 0;
    border-bottom: 1px solid #e2e8f0;
}

.movie-item span {
    font-weight: 500;
}

.delete-button {
    background: transparent;
    border: none;
    color: #ef4444;
    cursor: pointer;
}

.delete-button:hover {
    text-decoration: underline;
}

.movie-list__empty {
    text-align: center;
    color: #64748b;
    margin: 1rem 0;
}
</style>
