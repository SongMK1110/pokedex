<template>
  <v-card elevation="8" class="overflow-hidden" :to="`/pokemon/${id}`" link>
    <v-img :src="img" :alt="name" aspect-ratio="1" height="70" class="mt-4" />

    <v-card-text class="py-2">
      <div
        class="d-flex justify-space-between text-caption text-medium-emphasis"
      >
        <span>{{ no }}</span>
        <span>{{ gen }}세대</span>
      </div>

      <div class="text-subtitle-1 font-weight-black mt-1 text-center">
        {{ name }}
      </div>

      <div class="type-row justify-center">
        <v-chip
          v-for="t in types"
          :key="t"
          size="small"
          variant="flat"
          rounded="1"
          :ripple="false"
          class="type-chip"
          :style="{
            backgroundColor: getTypeStyle(t).bg,
            color: getTypeStyle(t).color,
          }"
        >
          <span class="chip-label">{{ t }}</span>
        </v-chip>
      </div>
    </v-card-text>
  </v-card>
</template>

<script setup>
const props = defineProps([
  "id",
  "no",
  "name",
  "gen",
  "types",
  "img",
  "getTypeStyle",
]);

console.log("props", props);
</script>

<style scoped>
.type-row {
  display: flex;
  gap: 8px;
  margin-top: 8px;
}

.type-chip {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 28px;
  padding: 0 10px;
  border: 1px solid rgba(0, 0, 0, 0.08);
  border-radius: 8px;
  letter-spacing: 0.2px;
  box-shadow: 0 1px 0 rgba(0, 0, 0, 0.06), inset 0 -1px 0 rgba(0, 0, 0, 0.04);
}

.chip-label {
  display: block;
  width: 100%;
  text-align: center;
  white-space: nowrap;
}

/* .grayscale {
  filter: grayscale(100%) brightness(0) contrast(150%);
  transition: filter 0.2s ease;
} */
</style>
