import DetailPage from "@/views/DetailPage.vue";
import MainPage from "@/views/MainPage.vue";
import { createRouter, createWebHistory } from "vue-router";

export default createRouter({
  history: createWebHistory(),
  routes: [
    { path: "/", name: "Main", component: MainPage },
    {
      path: "/pokemon/:id",
      name: "PokemonDetail",
      component: DetailPage,
      props: true,
    },
  ],
  scrollBehavior() {
    return { left: 0, top: 0 };
  },
});
