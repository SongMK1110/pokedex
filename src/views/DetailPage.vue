<template>
  <v-container class="py-6" fluid>
    <v-btn variant="text" prepend-icon="mdi-arrow-left" @click="$router.back()"
      >뒤로</v-btn
    >

    <v-row class="mt-2" align="stretch" justify="center" dense>
      <v-col cols="12" md="5">
        <v-card class="pa-4" elevation="8">
          <div class="meta-row">
            <span class="no">{{ pkm.no }}</span>
            <span class="gen">{{ pkm.gen }}세대</span>
          </div>

          <v-img
            :src="pkm.img"
            :alt="pkm.name"
            aspect-ratio="1"
            class="mt-2"
            height="260"
          />

          <div class="name text-center">{{ pkm.name }}</div>

          <div class="type-bar">
            <div
              v-for="t in pkm.types"
              :key="t"
              class="type-block"
              :style="{
                backgroundColor: getTypeStyle(t).bg,
                color: getTypeStyle(t).color,
              }"
            >
              {{ t }}
            </div>
          </div>
        </v-card>
      </v-col>

      <v-col cols="12" md="5">
        <v-card class="pa-4" elevation="8">
          <div class="text-subtitle-1 font-weight-black">정보</div>
          <div class="text-body-2 text-medium-emphasis">
            ※ API 연동 전 샘플 데이터 입니다.
          </div>
          <v-list density="compact" class="mt-2">
            <v-list-item title="도감번호" :subtitle="pkm.no" />
            <v-list-item title="이름" :subtitle="pkm.name" />
            <v-list-item title="세대" :subtitle="`${pkm.gen}세대`" />
            <v-list-item title="타입" :subtitle="pkm.types.join(', ')" />
          </v-list>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
import { TYPE_COLORS } from "@/utils/constants";
import { computed } from "vue";
import { useRoute, useRouter } from "vue-router";

const sampleList = [
  {
    id: 1,
    no: "#001",
    name: "이상해씨",
    gen: "1",
    types: ["풀", "독"],
    img: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/1.png",
  },
  {
    id: 4,
    no: "#004",
    name: "파이리",
    gen: "1",
    types: ["불꽃"],
    img: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/4.png",
  },
  {
    id: 7,
    no: "#007",
    name: "꼬부기",
    gen: "1",
    types: ["물"],
    img: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/7.png",
  },
  {
    id: 25,
    no: "#025",
    name: "피카츄",
    gen: "1",
    types: ["전기"],
    img: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png",
  },
  {
    id: 39,
    no: "#039",
    name: "푸린",
    gen: "1",
    types: ["노말", "페어리"],
    img: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/39.png",
  },
  {
    id: 52,
    no: "#052",
    name: "나옹",
    gen: "1",
    types: ["노말"],
    img: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/52.png",
  },
];

const route = useRoute();
const router = useRouter();

const id = Number(route.params.id);
const pkm = computed(() => {
  const found = sampleList.find((p) => p.id === id);
  if (!found) {
    router.replace("/");
    return {
      id: 0,
      no: "#000",
      name: "알 수 없음",
      gen: "1",
      types: [],
      img: "",
    };
  }
  return found;
});

const getTypeStyle = (typeName) => {
  return TYPE_COLORS[typeName] || {};
};
</script>

<style scoped>
.meta-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 0.9rem;
  color: rgba(0, 0, 0, 0.54);
}
.name {
  font-weight: 900;
  margin: 10px 0 6px;
}

.type-bar {
  display: flex;
  width: 100%;
  border-radius: 12px;
  overflow: hidden;
  margin-top: 10px;
  box-shadow: 0 1px 0 rgba(0, 0, 0, 0.06), inset 0 -1px 0 rgba(0, 0, 0, 0.04);
}
.type-block {
  flex: 1 1 0;
  text-align: center;
  padding: 10px 0;
  letter-spacing: 0.2px;
  font-size: 14px;
}
.type-block + .type-block {
  border-left: 1px solid rgba(0, 0, 0, 0.08);
}
</style>
