<template>
    <Navbar />

    <main class="page">
        <router-view />
    </main>

    <Footer />
</template>

<script setup>
import Navbar from '@/layouts/Navbar.vue'
import Footer from '@/layouts/Footer.vue'
</script>

<style>
.page {
    padding: 2rem;
}
</style>

