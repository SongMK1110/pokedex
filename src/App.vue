<template>
  <v-app>
    <HeaderBar />

    <v-main>
      <router-view />
    </v-main>

    <BottomNav />
  </v-app>
</template>

<script setup>
import BottomNav from "./components/layout/BottomNav.vue";
import HeaderBar from "./components/layout/HeaderBar.vue";
</script>

<style scoped></style>
