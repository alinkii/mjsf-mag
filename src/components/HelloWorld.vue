<script setup>
// Компонент HelloWorld — відображає інформацію про студента.
// Демонструє основні можливості Vue:
//  - props (властивості) — приймає дані від батьківського компонента App.vue;
//  - реактивний стан (ref) — лічильник;
//  - директиви v-for, v-if, v-on (@click).
import { ref, computed } from 'vue'

// Властивості, які компонент отримує ззовні
const props = defineProps({
  fullName: String,
  specialty: String,
  course: String,
  group: String
})

// Реактивна змінна — кількість натискань на кнопку
const likes = ref(0)

// Обчислювана властивість: текст залежить від значення лічильника
const likeText = computed(() =>
  likes.value === 0 ? 'Ще ніхто не вподобав' : `Вподобань: ${likes.value}`
)

// Список навчальних дисциплін для демонстрації директиви v-for
const subjects = [
  'Техніки побудови захищеного мережного застосунку',
  'Безпека інформаційних і комунікаційних систем',
  'Комплексні системи захисту інформації'
]
</script>

<template>
  <section class="card">
    <h1>Привіт, Vue.js! 👋</h1>

    <!-- Дані студента, передані через props -->
    <ul class="info">
      <li><span>ПІБ:</span> {{ fullName }}</li>
      <li><span>Спеціальність:</span> {{ specialty }}</li>
      <li><span>Курс:</span> {{ course }}</li>
      <li><span>Група:</span> {{ group }}</li>
    </ul>

    <!-- Директива v-for: перебір списку дисциплін -->
    <h2>Дисципліни</h2>
    <ol class="subjects">
      <li v-for="(subject, index) in subjects" :key="index">
        {{ subject }}
      </li>
    </ol>

    <!-- Директива v-on (@click) + реактивний стан -->
    <div class="counter">
      <button @click="likes++">👍 Вподобати</button>
      <!-- Директива v-if: повідомлення з'являється лише після першого натискання -->
      <p v-if="likes > 0" class="active">{{ likeText }}</p>
      <p v-else class="muted">{{ likeText }}</p>
    </div>
  </section>
</template>

<style scoped>
.card {
  background: var(--card);
  border-radius: 16px;
  padding: 32px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.4);
  border: 1px solid rgba(56, 189, 248, 0.2);
}

h1 {
  font-size: 1.8rem;
  margin-bottom: 20px;
  color: var(--accent);
}

h2 {
  font-size: 1.1rem;
  margin: 20px 0 10px;
  color: var(--accent);
}

.info {
  list-style: none;
  display: grid;
  gap: 8px;
}

.info li {
  background: rgba(255, 255, 255, 0.03);
  padding: 10px 14px;
  border-radius: 8px;
}

.info span {
  color: var(--muted);
  display: inline-block;
  width: 130px;
}

.subjects {
  padding-left: 20px;
  display: grid;
  gap: 6px;
  color: var(--text);
}

.counter {
  margin-top: 24px;
  display: flex;
  align-items: center;
  gap: 16px;
}

button {
  background: var(--accent);
  color: #0f172a;
  border: none;
  padding: 10px 18px;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: transform 0.1s;
}

button:active {
  transform: scale(0.95);
}

.active {
  color: var(--accent);
  font-weight: 600;
}

.muted {
  color: var(--muted);
}
</style>
