<template>
  <section class="legal">
    <header class="legal__header">
      <h2>Mentions légales</h2>
      <p>
        Les informations suivantes concernent le site web et les services proposés.
        Elles sont fournies à titre informatif et doivent être adaptées selon votre situation juridique.
      </p>
    </header>

    <article class="legal__content">
      <section class="legal__section">
        <h3>Éditeur du site</h3>
        <p>
          Nom du site : Exercices Vue.js<br>
          Éditeur : BOURY Valentin<br>
          Adresse : [Adresse complète]<br>
          Contact : <a href="mailto:valentinc.boury@gmail.com">valentinc.boury@gmail.com</a>
        </p>
      </section>

      <section class="legal__section">
        <h3>Hébergement</h3>
        <p>
          Le site est hébergé par :<br>
          BOURY Valentin<br>
          Adresse : [Adresse hébergeur]<br>
          Téléphone : [Téléphone hébergeur]
        </p>
      </section>

      <section class="legal__section">
        <h3>Propriété intellectuelle</h3>
        <p>
          L’ensemble du contenu présent sur ce site (textes, images, code, exercices) est la propriété de l’éditeur
          ou utilisé avec autorisation. Toute reproduction, même partielle, est interdite sans autorisation.
        </p>
      </section>

      <section class="legal__section">
        <h3>Responsabilité</h3>
        <p>
          Les informations et exercices proposés sont fournis à titre éducatif. L’éditeur ne peut être tenu responsable
          de l’usage qui en est fait.
        </p>
      </section>

      <section class="legal__section">
        <h3>Cookies et données personnelles</h3>
        <p>
          Ce site ne collecte pas de données personnelles sensibles. Les cookies utilisés sont uniquement techniques pour
          le fonctionnement du site.
        </p>
      </section>
    </article>
  </section>
</template>

<style scoped>
.legal {
  max-width: 800px;
  margin: 0 auto;
  padding: 2rem;
  background-color: #f8fafc;
  border-radius: 10px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.05);
}

.legal__header {
  text-align: center;
  margin-bottom: 2rem;
}

.legal__header h2 {
  font-size: 1.75rem;
  margin-bottom: 0.5rem;
}

.legal__header p {
  color: #64748b;
}

.legal__content {
  line-height: 1.6;
}

.legal__section {
  margin-bottom: 1.5rem;
}

.legal__section h3 {
  font-size: 1.25rem;
  margin-bottom: 0.5rem;
  color: #0f172a;
}

.legal__section p {
  color: #334155;
}

.legal__section a {
  color: #2563eb;
  text-decoration: underline;
}

.legal__section a:hover {
  color: #1d4ed8;
}
</style>
