<template>
  <v-bottom-navigation
    color="primary"
    class="bottom-nav d-md-none"
    height="64"
    grow
  >
    <v-btn variant="text">
      <img src="@/assets/icon1.png" alt="icon1" class="icon-nav" />
      <span>메인</span>
    </v-btn>
    <v-btn variant="text">
      <img src="@/assets/icon2.png" alt="icon2" class="icon-nav" />
      <span>랜덤뽑기</span>
    </v-btn>
    <v-btn variant="text">
      <img src="@/assets/icon3.png" alt="icon3" class="icon-nav" />
      <span>내 도감</span>
    </v-btn>
    <v-btn variant="text">
      <img src="@/assets/icon4.png" alt="icon4" class="icon-nav" />
      <span>내 팀</span>
    </v-btn>
  </v-bottom-navigation>
</template>

<script setup></script>

<style scoped>
.icon-nav {
  width: 35px;
  height: auto;
}
</style>
