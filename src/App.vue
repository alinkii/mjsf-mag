<script setup>
// Головний компонент застосунку.
// Підключає компонент HelloWorld і передає в нього дані студента через властивості (props).
import HelloWorld from './components/HelloWorld.vue'
</script>

<template>
  <main>
    <HelloWorld
      full-name="Дронь Аліна"
      specialty="125 Кібербезпека"
      course="4"
      group="1БС-23б"
    />
  </main>
</template>
