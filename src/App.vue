<template>
  <div id="app" class="container">
    <h1 class="title">🧮 Término n de la serie</h1>

    <div class="input-section">
      <Input @update:n="handleInput" />
    </div>

    <p v-if="errorMessage" class="error">{{ errorMessage }}</p>
    <Display v-if="serieResult !== null" :result="serieResult" />
  </div>
</template>

<script setup>
import { ref } from 'vue';
import Input from './components/Input.vue';
import Display from './components/Display.vue';
import Calculator from './utils/Calculator.js';

const n = ref(1);
const serieResult = ref(null);
const errorMessage = ref('');

const handleInput = (value) => {
  n.value = value;

  if (value <= 0) {
    errorMessage.value = '❌ Por favor ingresa un número mayor que 0';
    serieResult.value = null;
  } else {
    errorMessage.value = '';
    serieResult.value = Calculator.serie(value);
  }
};
</script>

<style scoped>
.container {
  max-width: 500px;
  margin: 40px auto;
  padding: 30px;
  border-radius: 12px;
  background-color: #f9f9ff;
  box-shadow: 0 0 15px rgba(0, 0, 0, 0.08);
  text-align: center;
  font-family: 'Segoe UI', sans-serif;
}

.title {
  color: #3f51b5;
  margin-bottom: 20px;
}

.input-section {
  margin-bottom: 15px;
}

.error {
  color: #d32f2f;
  font-weight: bold;
  margin: 10px 0;
}
</style>
