<script setup>
import FilmCard from './FilmCard.vue'

defineProps({
  films: {
    type: Array,
    required: true,
  },
})
</script>

<template>
  <div v-if="films.length" class="film-list">
    <FilmCard v-for="film in films" :key="film.id" :film="film" />
  </div>
  <p v-else class="empty-state">Aucun film à l'affiche pour le moment.</p>
</template>
