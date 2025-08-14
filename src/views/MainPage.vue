<template>
  <v-container class="py-6" fluid>
    <v-row class="mb-3" justify="space-between">
      <v-col cols="12" md="6">
        <v-text-field
          v-model="q"
          variant="solo"
          rounded="xl"
          density="comfortable"
          prepend-inner-icon="mdi-magnify"
          placeholder="포켓몬 이름/번호 검색"
          hide-details
        />
      </v-col>
      <v-col cols="12" md="6" class="d-flex flex-wrap ga-2">
        <v-chip-group v-model="gen" mandatory selected-class="bg-primary">
          <v-chip
            v-for="g in gens"
            :key="g.value"
            :value="g.value"
            variant="outlined"
          >
            {{ g.label }}
          </v-chip>
        </v-chip-group>
      </v-col>
    </v-row>

    <v-row dense>
      <v-col v-for="p in filtered" :key="p.id" cols="4">
        <PokemonCard
          :id="p.id"
          :no="p.no"
          :name="p.name"
          :gen="p.gen"
          :types="p.types"
          :img="p.img"
          :get-type-style="getTypeStyle"
        />
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
import { ref, computed } from "vue";
import { TYPE_COLORS } from "@/utils/constants";
import PokemonCard from "@/components/PokemonCard.vue";

const q = ref("");
const gen = ref("all");
const gens = [
  { label: "전체", value: "all" },
  { label: "1세대", value: "1" },
  { label: "2세대", value: "2" },
];

const list = ref([
  {
    id: 1,
    no: "#001",
    name: "이상해씨",
    gen: "1",
    types: ["풀", "독"],
    img: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/1.gif",
  },
  {
    id: 4,
    no: "#004",
    name: "파이리",
    gen: "1",
    types: ["불꽃"],
    img: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/4.gif",
  },
  {
    id: 7,
    no: "#007",
    name: "꼬부기",
    gen: "1",
    types: ["물"],
    img: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/7.gif",
  },
  {
    id: 25,
    no: "#025",
    name: "피카츄",
    gen: "1",
    types: ["전기"],
    img: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/25.gif",
  },
  {
    id: 39,
    no: "#039",
    name: "푸린",
    gen: "1",
    types: ["노말", "페어리"],
    img: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/39.gif",
  },
  {
    id: 52,
    no: "#052",
    name: "나옹",
    gen: "1",
    types: ["노말"],
    img: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/52.gif",
  },
]);

const filtered = computed(() => {
  const ql = q.value.trim().toLowerCase();
  return list.value.filter((p) => {
    const inGen = gen.value === "all" || p.gen === gen.value;
    const txt = `${p.name} ${p.no}`.toLowerCase();
    return inGen && txt.includes(ql);
  });
});

const getTypeStyle = (typeName) => {
  return TYPE_COLORS[typeName] || {};
};
</script>

<style scoped></style>
