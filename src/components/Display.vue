<template>
  <div v-if="result !== null">
    <h3>Resultado de la serie: {{ result }}</h3>
  </div>
</template>

<script setup>
defineProps({
  result: {
    type: Number,
    default: null
  }
});
</script>
