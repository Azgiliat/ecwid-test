<template>
  <button class="btn" :class="variantClass">
    <slot />
  </button>
</template>

<script setup lang="ts">
import { computed } from 'vue';

type ButtonVariant = 'primary' | 'secondary' | 'accent';

const props = defineProps<{
  variant?: 'primary' | 'secondary' | 'accent';
}>();

const variantClasses: Record<ButtonVariant, string> = {
  primary: 'btn-primary',
  secondary: 'btn-secondary',
  accent: 'btn-accent',
};

const variantClass = computed(() => {
  return variantClasses[props.variant || 'primary'];
});
</script>

<style scoped>
.btn {
  padding: var(--sizing-2xs) var(--sizing-l);
  font-weight: 500;
  font-size: var(--sizing-s);
  border: none;
  border-radius: 4px;
  cursor: pointer;
  transition: background-color 0.2s;
}

.btn-primary {
  color: var(--color-white);
  background-color: var(--color-blue-primary);
}

.btn-primary:hover {
  background-color: var(--color-blue-primary-hover);
}

.btn-secondary {
  color: var(--color-white);
  background-color: var(--color-gray-medium);
}

.btn-secondary:hover {
  background-color: var(--color-gray-medium-hover);
}

.btn-accent {
  color: var(--color-white);
  background-color: var(--color-red-primary);
}

.btn-accent:hover {
  background-color: var(--color-red-primary-hover);
}
</style>
