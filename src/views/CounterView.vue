<template>
    <Tabs />
    <section class="counter">
        <header class="counter__header">
            <h2>Compteur interactif</h2>
            <p>
            Testez la réactivité de Vue 3 avec ce compteur. Les couleurs changent en fonction de la valeur,
            et des messages apparaissent selon le nombre de clics.
            </p>
            <Counter />
        </header>
    </section>
</template>

<script setup>
import Counter from '@/components/Counter/Counter.vue'
import Tabs from '@/layouts/Tabs.vue';
</script>

<style>
    .counter {
    max-width: 500px;
    margin: 0 auto;
    padding: 1.5rem;
    border-radius: 10px;
    background-color: #f8fafc;
    text-align: center;
    box-shadow: 0 4px 12px rgba(0,0,0,0.05);
    }

    .counter__header h2 {
    margin-bottom: 0.5rem;
    }

    .counter__header p {
    color: #64748b;
    margin-bottom: 1.5rem;
    }
</style>