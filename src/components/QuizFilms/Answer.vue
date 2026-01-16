<template>
  <label :for="id" :class="classes">
    <input
      :id="id"
      type="radio"
      name="answer"
      :disabled="disabled"
      :value="value"
      :checked="modelValue === value"
      @change="handleChange"
      :aria-checked="modelValue === value"
    />
    {{ value }}
  </label>
</template>

<script setup>
import { computed } from 'vue';

const props = defineProps({
  id: { type: String, required: true },
  disabled: { type: Boolean, default: false },
  value: { type: String, required: true },
  correctAnswer: { type: String, required: true },
  modelValue: { type: String, required: true } 
});

const emit = defineEmits(['update:modelValue', 'change']);

const handleChange = (event) => {
  emit('update:modelValue', event.target.value);
  emit('change', event); 
};

const classes = computed(() => ({
  disabled: props.disabled,
  right: props.disabled && props.value === props.correctAnswer,
  wrong:
    props.disabled &&
    props.value !== props.correctAnswer &&
    props.modelValue === props.value
}));
</script>

<style scoped>
.right {
  color: green;
  opacity: 1;
}
.wrong {
  color: red;
  opacity: 1;
}
.disabled {
  opacity: 0.5;
}
</style>
