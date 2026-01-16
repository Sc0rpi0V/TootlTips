<template>
    <Tabs />
    <section class="movies-page">
        <header class="movies-page__header">
            <h1>Liste de films</h1>
            <p>
                Cet exercice permet de manipuler les concepts fondamentaux de Vue 3 :
                gestion d’état, composants, événements personnalisés et réactivité.
            </p>
        </header>

        <MovieList />
    </section>
</template>

<script setup>
import MovieList from '@/components/Movies/MovieList.vue'
import Tabs from '@/layouts/Tabs.vue';
</script>

<style scoped>
.movies-page {
    max-width: 700px;
    margin: 0 auto;
    padding: 2rem 1.5rem;
}

.movies-page__header {
    text-align: center;
    margin-bottom: 2rem;
}

.movies-page__header h1 {
    margin-bottom: 0.5rem;
}

.movies-page__header p {
    color: #64748b;
    line-height: 1.6;
}
</style>
