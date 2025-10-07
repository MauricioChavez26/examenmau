<template>
<div class="form-container">
<h2>Formulario de Datos</h2>
<form @submit.prevent="guardarDatos">
<div>
<label for="nombre">Nombre:</label>
<input type="text" id="nombre" v-model="nombre" required>
</div>
 
      <div>
<label for="direccion">Dirección:</label>
<input type="text" id="direccion" v-model="direccion" required>
</div>
 
      <div>
<label for="edad">Edad:</label>
<input type="number" id="edad" v-model.number="edad" required min="0">
</div>
 
      <button type="submit">Guardar</button>
</form>
 
    <div v-if="submitted">
<h3>Datos enviados:</h3>
<p>Nombre: {{ nombre }}</p>
<p>Dirección: {{ direccion }}</p>
<p>Edad: {{ edad }}</p>
</div>
</div>
</template>
 
<script>
export default {
  name: "Formulario",
  data() {
    return {
      nombre: "",
      direccion: "",
      edad: null,
      submitted: false
    }
  },
  methods: {
    guardarDatos() {
      this.submitted = true;
    }
  }
}
</script>
 
<style scoped>
.form-container {
  max-width: 400px;
  margin: auto;
  padding: 20px;
  border: 1px solid #ccc;
  border-radius: 8px;
}
 
form div {
  margin-bottom: 10px;
}
 
label {
  display: block;
  margin-bottom: 5px;
}
 
input {
  width: 100%;
  padding: 6px;
  box-sizing: border-box;
}
 
button {
  padding: 8px 12px;
  cursor: pointer;
}
</style>