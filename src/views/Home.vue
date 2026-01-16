<script setup lang="ts">
import Tabs from '@/layouts/Tabs.vue'

</script>

<template>
    <section class="home">
        <header class="home__header">
            <h1>Exercices Vue.js</h1>
            <p class="home__subtitle">
                Cette application regroupe une série d’exercices et de démonstrations
                autour de Vue 3, de la Composition API et des concepts fondamentaux
                du framework.
            </p>
        </header>

        <Tabs />

        <section class="home__content">
            <router-view />
        </section>
    </section>
</template>

<style scoped>
.home {
    max-width: 1100px;
    margin: 0 auto;
    padding: 2rem 1.5rem;
}

.home__header {
    text-align: center;
    margin-bottom: 2.5rem;
}

.home__header h1 {
    font-size: 2rem;
    margin-bottom: 0.75rem;
}

.home__subtitle {
    color: #64748b;
    max-width: 700px;
    margin: 0 auto;
    line-height: 1.6;
}

.home__content {
    padding-top: 1rem;
}
</style>
