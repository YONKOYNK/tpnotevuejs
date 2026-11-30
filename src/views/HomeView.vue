<script setup>
import { films } from '@/assets/arena-lapraille.js'
import FilmList from '@/components/FilmList.vue'
</script>

<template>
  <main class="container page">
    <h2>À l'affiche</h2>
    <FilmList :films="films" />
  </main>
</template>
