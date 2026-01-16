<template>
    <header class="navbar">
        <div class="navbar__container">
            <router-link to="/" class="navbar__logo">
                ToolTips
            </router-link>

            <nav class="navbar__nav">
                <router-link
                    v-for="link in links"
                    :key="link.name"
                    :to="link.to"
                    class="navbar__link"
                    active-class="is-active"
                >
                    {{ link.label }}
                </router-link>
            </nav>
        </div>
    </header>
</template>

<script setup>
const links = [
    { name: 'home', label: 'Accueil', to: '/' },
    { name: 'about', label: 'À propos', to: '/about' },
    { name: 'contact', label: 'Contact', to: '/contact' }
]
</script>

<style scoped>
.navbar {
    background-color: #0f172a;
    padding: 1rem 0;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.15);
    border-radius: 8px;
}

.navbar__container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 1.5rem;
    display: flex;
    align-items: center;
    justify-content: space-between;
}

.navbar__logo {
    font-size: 1.25rem;
    font-weight: 700;
    color: #ffffff;
    text-decoration: none;
}

.navbar__nav {
    display: flex;
    gap: 1.5rem;
}

.navbar__link {
    color: #cbd5f5;
    text-decoration: none;
    font-weight: 500;
    position: relative;
    transition: color 0.2s ease;
}

.navbar__link:hover {
    color: #ffffff;
}

.navbar__link::after {
    content: '';
    position: absolute;
    bottom: -6px;
    left: 0;
    width: 0;
    height: 2px;
    background-color: #38bdf8;
    transition: width 0.2s ease;
}

.navbar__link:hover::after,
.is-active::after {
    width: 100%;
}

.is-active {
    color: #ffffff;
}
</style>
