<script setup lang="ts">
const skills = [
  'WordPress (Gutenberg & FSE)',
  'PHP (thèmes & plugins sur mesure)',
  'JavaScript (ES6+)',
  'Vue.js / Nuxt',
  'React.js',
  'HTML5 / CSS3',
  'TailwindCSS',
  'Laravel (bases)',
  'Performance & accessibilité web',
]

const values = [
  {
    title: 'Qualité du code',
    description:
      'Je privilégie un code clair, maintenable et documenté, en respectant les bonnes pratiques WordPress et les standards du web.',
  },
  {
    title: 'Approche orientée produit',
    description:
      'Chaque développement répond à un objectif métier précis : performance, UX, évolutivité et simplicité pour l’utilisateur final.',
  },
  {
    title: 'Montée en compétence continue',
    description:
      'Je me forme en permanence sur Gutenberg, le Full Site Editing et les frameworks modernes afin de rester efficace et pertinent.',
  },
]
</script>

<template>
  <section class="about">
    <header class="about__header">
      <h1>À propos de moi</h1>
      <p>
        Je suis développeur web spécialisé WordPress, avec une expertise
        particulière sur Gutenberg et le Full Site Editing.
        Mon objectif est de concevoir des sites performants, maintenables
        et adaptés aux besoins métier.
      </p>
    </header>

    <section class="about__section">
      <h2>Mon approche</h2>
      <p>
        Je travaille principalement sur des thèmes WordPress sur mesure,
        basés sur Gutenberg et le FSE, en exploitant pleinement les block
        themes, templates, patterns et styles globaux.
      </p>
      <p>
        En complément, j’utilise Vue.js et React pour développer des
        interfaces modernes et dynamiques, tout en conservant une
        intégration propre avec l’écosystème WordPress.
      </p>
    </section>

    <section class="about__section">
      <h2>Compétences principales</h2>
      <ul class="skills">
        <li v-for="skill in skills" :key="skill">
          {{ skill }}
        </li>
      </ul>
    </section>

    <section class="about__section">
      <h2>Ma façon de travailler</h2>
      <div class="values">
        <article
          v-for="value in values"
          :key="value.title"
          class="value"
        >
          <h3>{{ value.title }}</h3>
          <p>{{ value.description }}</p>
        </article>
      </div>
    </section>
  </section>
</template>

<style scoped>
.about {
  max-width: 960px;
  margin: 0 auto;
  padding: 4rem 1.5rem;
  font-family: system-ui, -apple-system, BlinkMacSystemFont, sans-serif;
  color: #1f2937;
}

.about__header {
  margin-bottom: 3rem;
}

.about__header h1 {
  font-size: 2.5rem;
  font-weight: 700;
  margin-bottom: 1rem;
}

.about__header p {
  font-size: 1.125rem;
  line-height: 1.7;
  color: #4b5563;
}

.about__section {
  margin-bottom: 3rem;
}

.about__section h2 {
  font-size: 1.75rem;
  font-weight: 600;
  margin-bottom: 1rem;
}

.about__section p {
  line-height: 1.7;
  margin-bottom: 1rem;
  color: #374151;
}

.skills {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 0.75rem;
  padding: 0;
  list-style: none;
}

.skills li {
  background-color: #f3f4f6;
  padding: 0.75rem 1rem;
  border-radius: 6px;
  font-size: 0.95rem;
}

.values {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 1.5rem;
}

.value {
  border: 1px solid #e5e7eb;
  border-radius: 10px;
  padding: 1.5rem;
}

.value h3 {
  font-size: 1.1rem;
  font-weight: 600;
  margin-bottom: 0.5rem;
}

.value p {
  font-size: 0.95rem;
  line-height: 1.6;
  color: #4b5563;
}
</style>
