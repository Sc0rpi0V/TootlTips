<template>
    <footer class="footer">
        <div class="footer__container">
            <!-- Branding -->
            <div class="footer__brand">
                <h3 class="footer__logo">ToolTips</h3>
                <p class="footer__description">
                    Application d'Exercice.
                </p>
            </div>

            <!-- Navigation -->
            <nav class="footer__nav">
                <h4 class="footer__title">Navigation</h4>
                <router-link
                    v-for="link in links"
                    :key="link.name"
                    :to="link.to"
                    class="footer__link"
                >
                    {{ link.label }}
                </router-link>
            </nav>

            <!-- Légal -->
            <div class="footer__legal">
                <h4 class="footer__title">Légal</h4>
                <a href="/legalnotices" class="footer__link">Mentions légales</a>
                <a href="/privacypolicy" class="footer__link">Politique de confidentialité</a>
            </div>
        </div>

        <div class="footer__bottom">
            © {{ year }} ToolTips. Tous droits réservés.
        </div>
    </footer>
</template>

<script setup>
const year = new Date().getFullYear()

const links = [
    { name: 'home', label: 'Accueil', to: '/' },
    { name: 'about', label: 'À propos', to: '/about' },
    { name: 'contact', label: 'Contact', to: '/contact' }
]
</script>

<style scoped>
.footer {
    background-color: #020617;
    color: #cbd5f5;
    margin-top: 4rem;
    border-radius: 8px;
}

.footer__container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 3rem 1.5rem;
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 2rem;
}

.footer__logo {
    color: #ffffff;
    font-size: 1.25rem;
    margin-bottom: 0.5rem;
}

.footer__description {
    font-size: 0.9rem;
    line-height: 1.5;
}

.footer__title {
    color: #ffffff;
    font-size: 0.95rem;
    margin-bottom: 0.75rem;
}

.footer__nav,
.footer__legal {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
}

.footer__link {
    color: #94a3b8;
    text-decoration: none;
    font-size: 0.9rem;
    transition: color 0.2s ease;
}

.footer__link:hover {
    color: #38bdf8;
}

.footer__bottom {
    border-top: 1px solid #1e293b;
    padding: 1rem;
    text-align: center;
    font-size: 0.85rem;
    color: #94a3b8;
}

/* Responsive */
@media (max-width: 768px) {
    .footer__container {
        grid-template-columns: 1fr;
        text-align: center;
    }

    .footer__nav,
    .footer__legal {
        align-items: center;
    }
}
</style>
