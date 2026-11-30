<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { films } from '@/assets/arena-lapraille.js'
import FilmDescription from '@/components/FilmDescription.vue'

const route = useRoute()

const film = computed(() => {
  const id = Number(route.params.id)

  for (const f of films) {
    if (f.id === id) {
      return f
    }
  }

  return null
})
</script>

<template>
  <main class="container page">
    <FilmDescription v-if="film" :film="film" />
    <p v-else class="empty-state">Aucun filme sne correspond à l'identifiant « {{ route.params.id }} ».</p>
  </main>
</template>
