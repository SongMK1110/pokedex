<template>
  <v-app-bar flat density="comfortable" color="#FFD54A" class="border-b">
    <v-container class="d-flex align-center justify-space-between">
      <img src="@/assets/logo.png" alt="logo" class="logo" />
      <img src="@/assets/pokeball.png" alt="pokeball" class="pokeball" />
    </v-container>
  </v-app-bar>
</template>

<script setup></script>

<style scoped>
.logo {
  width: 100px;
  height: auto;
  cursor: pointer;
}
.pokeball {
  width: 35px;
  height: auto;
}
</style>
