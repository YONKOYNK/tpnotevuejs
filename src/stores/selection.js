import { ref } from "vue";
import { defineStore } from "pinia";

export const useSelectionStore = defineStore("selection", () => {
  const films = ref([]);

  function estSelectionne(film) {
    for (const f of films.value) {
      if (f.id === film.id) {
        return true;
      }
    }
    return false;
  }

  function ajouter(film) {
    if (!estSelectionne(film)) {
      films.value.push(film);
    }
  }

  function retirer(film) {
    const nouvelleListe = [];
    for (const f of films.value) {
      if (f.id !== film.id) {
        nouvelleListe.push(f);
      }
    }
    films.value = nouvelleListe;
  }

  return { films, estSelectionne, ajouter, retirer };
});
