<template>
  <section class="privacy">
    <header class="privacy__header">
      <h2>Politique de confidentialité</h2>
      <p>
        Cette politique décrit comment nous collectons, utilisons et protégeons vos données lorsque vous utilisez ce site.
        Elle est destinée à vous informer de manière transparente.
      </p>
    </header>

    <article class="privacy__content">
      <section class="privacy__section">
        <h3>Collecte des données</h3>
        <p>
          Nous ne collectons que les informations nécessaires pour le bon fonctionnement du site et pour l’expérience utilisateur.
          Les informations personnelles sensibles ne sont pas recueillies.
        </p>
      </section>

      <section class="privacy__section">
        <h3>Cookies</h3>
        <p>
          Le site peut utiliser des cookies techniques pour améliorer votre expérience (navigation, préférences, performance).
          Aucun cookie publicitaire ou de suivi externe n’est utilisé.
        </p>
      </section>

      <section class="privacy__section">
        <h3>Utilisation des données</h3>
        <p>
          Les données collectées servent uniquement à l’amélioration du site et à l’affichage correct des contenus et exercices.
          Elles ne sont jamais partagées avec des tiers.
        </p>
      </section>

      <section class="privacy__section">
        <h3>Sécurité des données</h3>
        <p>
          Nous mettons en œuvre des mesures techniques et organisationnelles pour protéger les données contre tout accès non autorisé ou divulgation.
        </p>
      </section>

      <section class="privacy__section">
        <h3>Vos droits</h3>
        <p>
          Conformément à la réglementation, vous pouvez demander l’accès, la modification ou la suppression des informations vous concernant.
          Contactez-nous via : <a href="mailto:valentinc.boury@gmail.com">valentinc.boury@gmail.com</a>
        </p>
      </section>

      <section class="privacy__section">
        <h3>Modifications</h3>
        <p>
          Cette politique peut être mise à jour régulièrement. Nous vous invitons à la consulter régulièrement pour rester informé.
        </p>
      </section>
    </article>
  </section>
</template>

<style scoped>
.privacy {
  max-width: 800px;
  margin: 0 auto;
  padding: 2rem;
  background-color: #f8fafc;
  border-radius: 10px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.05);
}

.privacy__header {
  text-align: center;
  margin-bottom: 2rem;
}

.privacy__header h2 {
  font-size: 1.75rem;
  margin-bottom: 0.5rem;
}

.privacy__header p {
  color: #64748b;
}

.privacy__content {
  line-height: 1.6;
}

.privacy__section {
  margin-bottom: 1.5rem;
}

.privacy__section h3 {
  font-size: 1.25rem;
  margin-bottom: 0.5rem;
  color: #0f172a;
}

.privacy__section p {
  color: #334155;
}

.privacy__section a {
  color: #2563eb;
  text-decoration: underline;
}

.privacy__section a:hover {
  color: #1d4ed8;
}
</style>
