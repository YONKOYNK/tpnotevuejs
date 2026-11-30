<script setup>
import { useSelectionStore } from '@/stores/selection'

defineProps({
  film: {
    type: Object,
    required: true,
  },
})

const selection = useSelectionStore()
</script>

<template>
  <article class="film-detail">
    <img class="film-detail__poster" :src="film.imageURL" :alt="`Affiche du film ${film.titre}`" />

    <div class="film-detail__content">
      <h2>{{ film.titre }}</h2>
      <p v-if="film.titreOriginal" class="film-card__original">{{ film.titreOriginal }}</p>

      <ul class="tags">
        <li class="tag tag--age">{{ film.ageLegal }}+</li>
        <li v-for="genre in film.genre" :key="genre" class="tag">{{ genre }}</li>
      </ul>

      <p class="film-card__meta">{{ film.duree }} min · {{ film.langue }}</p>

      <p class="film-detail__description">{{ film.description }}</p>

      <button v-if="selection.estSelectionne(film)" class="btn btn-outline" @click="selection.retirer(film)">
        Retirer de ma sélection
      </button>
      <button v-else class="btn btn-primary" @click="selection.ajouter(film)">
        Ajouter à ma sélection
      </button>

      <h3>Séances</h3>
      <ul class="seances">
        <li v-for="(seance, index) in film.seances" :key="index" class="seance">
          <span class="seance__heure">{{ seance.heure }}</span>
          <span class="seance__salle">Salle {{ seance.salle }}</span>
        </li>
      </ul>
    </div>
  </article>
</template>

<style scoped>
.tags,
.seances {
  list-style: none;
}

.btn {
  align-self: flex-start;
}
</style>
