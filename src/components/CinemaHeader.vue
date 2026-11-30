<script setup>
import { ref, computed } from 'vue'
import { RouterLink } from 'vue-router'
import { useSelectionStore } from '@/stores/selection'

const nomSalle = ref('La Prille')
const prenom = ref('Sofiane')

const nomComplet = computed(() => `${nomSalle.value} ${prenom.value}`)

const selection = useSelectionStore()
</script>

<template>
  <header class="cinema-header">
    <div class="container cinema-header__inner">
      <h1 class="cinema-header__title">{{ nomComplet }}</h1>

      <nav class="nav">
        <RouterLink to="/">Accueil</RouterLink>
        <RouterLink to="/acces">Accès au cinéma</RouterLink>
        <RouterLink to="/selection">Ma sélection ({{ selection.films.length }})</RouterLink>
      </nav>
    </div>
  </header>
</template>
