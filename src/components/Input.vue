<template>
  <div class="form-group">
    <label for="n">Introduce un número: </label>
    <input type="number" v-model.number="n" @input="emitirValor" />
  </div>
</template>

<script setup>
import { ref } from 'vue';
const n = ref(1);
const emit = defineEmits(['update:n']);
const emitirValor = () => {
  emit('update:n', parseInt(n.value));
};
</script>