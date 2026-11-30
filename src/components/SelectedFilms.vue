<script setup>
import { RouterLink } from 'vue-router'
import { useSelectionStore } from '@/stores/selection'

const selection = useSelectionStore()
</script>

<template>
  <ul v-if="selection.films.length" class="selection">
    <li v-for="film in selection.films" :key="film.id" class="selection__item">
      <img :src="film.imageURL" :alt="`Affiche du film ${film.titre}`" />
      <RouterLink :to="`/film/${film.id}`" class="selection__item-title">{{ film.titre }}</RouterLink>
      <button class="btn btn-outline" @click="selection.retirer(film)">Retirer</button>
    </li>
  </ul>
  <p v-else class="empty-state">Votre sélection est vide.</p>
</template>
