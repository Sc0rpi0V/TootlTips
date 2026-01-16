<template>
  <form class="contact-form" @submit.prevent="handleSubmit">
    <h2 class="form-title">Formulaire de contact</h2>

    <div class="form-grid">
      <div class="form-group">
        <label for="firstname">Prénom</label>
        <input
          id="firstname"
          type="text"
          v-model="form.firstname"
          required
        />
      </div>

      <div class="form-group">
        <label for="lastname">Nom</label>
        <input
          id="lastname"
          type="text"
          v-model="form.lastname"
          required
        />
      </div>
    </div>

    <div class="form-group">
      <label for="email">Adresse e-mail</label>
      <input
        id="email"
        type="email"
        v-model="form.email"
        required
      />
    </div>

    <div class="form-group">
      <label for="message">Message</label>
      <textarea
        id="message"
        rows="5"
        v-model="form.message"
        required
      />
    </div>

    <button type="submit" :disabled="isSubmitting">
      {{ isSubmitting ? 'Envoi en cours…' : 'Envoyer' }}
    </button>

    <p v-if="success" class="success-message">
      Votre message a bien été envoyé.
    </p>
  </form>
</template>

<script setup>
import { reactive, ref } from 'vue';

const form = reactive({
  firstname: '',
  lastname: '',
  email: '',
  message: ''
});

const isSubmitting = ref(false);
const success = ref(false);

const handleSubmit = async () => {
  isSubmitting.value = true;
  success.value = false;

  try {
    // Simulation d'envoi (API / WordPress REST / backend)
    await new Promise(resolve => setTimeout(resolve, 1000));

    success.value = true;

    // Reset du formulaire
    Object.keys(form).forEach(key => (form[key] = ''));
  } catch (error) {
    console.error('Erreur lors de l’envoi', error);
  } finally {
    isSubmitting.value = false;
  }
};
</script>

<style scoped>
.contact-form {
  max-width: 600px;
  margin: 2rem auto;
  padding: 2rem;
  background: #ffffff;
  border-radius: 0.75rem;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.05);
}

.form-title {
  font-size: 1.75rem;
  font-weight: bold;
  margin-bottom: 1.5rem;
}

.form-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

label {
  font-weight: 500;
}

input,
textarea {
  padding: 0.5rem 0.75rem;
  border-radius: 0.375rem;
  border: 1px solid #d1d5db;
  font-size: 1rem;
}

input:focus,
textarea:focus {
  outline: none;
  border-color: #3b82f6;
}

button {
  margin-top: 1rem;
  padding: 0.75rem;
  font-size: 1rem;
  font-weight: 600;
  background-color: #3b82f6;
  color: white;
  border: none;
  border-radius: 0.5rem;
  cursor: pointer;
}

button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.success-message {
  margin-top: 1rem;
  color: #16a34a;
  font-weight: 500;
}
</style>
