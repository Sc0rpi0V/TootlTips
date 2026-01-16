<template>
    <nav class="tabs">
        <router-link
            v-for="tab in visibleTabs"
            :key="tab.name"
            :to="tab.to"
            class="tabs__item"
            active-class="is-active"
        >
            {{ tab.label }}
        </router-link>
    </nav>
</template>

<script setup>

import { computed } from 'vue';
import { useRoute } from 'vue-router';

const route = useRoute();

const tabs = [
    { name: 'home', label: 'Home', to: '/' },
    { name: 'counter', label: 'Counter', to: '/counter' },
    { name: 'movies', label: 'Movies', to: '/movies' },
    { name: 'todos', label: 'Todos', to: '/todos' },
    { name: 'quiz', label: 'Quiz', to: '/quiz' },
    { name: 'notes', label: 'Weekly Notes', to: '/weekly-notes' },
]

const visibleTabs = computed(() =>
  route.path === '/'
    ? tabs.filter(tab => tab.name !== 'home')
    : tabs
);
</script>

<style>
    .tabs {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 0.5rem;
    margin-bottom: 2rem;
    }

    .tabs__item {
        padding: 0.5rem 1rem;
        border-radius: 999px;
        background-color: #e2e8f0;
        color: #0f172a;
        font-size: 0.9rem;
        text-decoration: none;
        transition: background-color 0.2s ease, color 0.2s ease;
    }

    .tabs__item:hover {
        background-color: #cbd5f5;
    }

    .tabs__item.is-active {
        background-color: #0f172a;
        color: #ffffff;
    }
</style>