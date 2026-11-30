<script setup>
import { ref, computed } from 'vue'
import FilmCard from './FilmCard.vue'

const props = defineProps({
  films: {
    type: Array,
    required: true,
  },
})

const recherche = ref('')

const filmsFiltres = computed(() => {
  const texte = recherche.value.toLowerCase()
  const resultat = []
  for (const film of props.films) {
    const titre = film.titre.toLowerCase()
    const titreOriginal = (film.titreOriginal || '').toLowerCase()
    if (titre.includes(texte) || titreOriginal.includes(texte)) {
      resultat.push(film)
    }
  }

  return resultat
})
</script>

<template>
  <div class="filter">
    <input v-model="recherche" type="search" placeholder="Rechercher un filM" />
  </div>

  <div v-if="filmsFiltres.length" class="film-list">
    <FilmCard v-for="film in filmsFiltres" :key="film.id" :film="film" />
  </div>
  <p v-else class="empty-state">Aucan film ne correspond à la recherche.</p>
</template>
