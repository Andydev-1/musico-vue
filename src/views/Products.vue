<template>
  <div class="min-h-screen bg-neutral-950 text-neutral-100">
    <div class="mx-auto max-w-[1200px] px-4 py-10">
      <div
        v-reveal
        class="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row"
      >
        <div>
          <h1 class="text-3xl font-bold">Products</h1>
          <p class="mt-1 text-neutral-400">
            Premium speakers engineered for clarity, depth, and style.
          </p>
        </div>
        <div class="flex flex-wrap items-center gap-2">
          <button @click="setFilter('all')" :class="chipClass('all')">
            All
          </button>
          <button @click="setFilter('wired')" :class="chipClass('wired')">
            Wired
          </button>
          <button @click="setFilter('wireless')" :class="chipClass('wireless')">
            Wireless
          </button>
          <button @click="setFilter('gaming')" :class="chipClass('gaming')">
            Gaming
          </button>
        </div>
      </div>

      <div class="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <ProductCard v-for="p in filtered" :key="p.id" :product="p" v-reveal />
      </div>
    </div>
  </div>
</template>

<script setup>
// Ensure Tailwind utilities are discoverable when used via @apply in any scoped blocks
// (no @apply here, but keeping behavior consistent across SFCs)
import { computed, ref } from "vue";
import { products } from "@/data/products.js";
import ProductCard from "@/components/ProductCard.vue";

const filter = ref("all");
const setFilter = (val) => (filter.value = val);

const filtered = computed(() => {
  if (filter.value === "all") return products;
  return products.filter((p) => p.category === filter.value);
});

function chipClass(val) {
  const active = filter.value === val;
  return [
    "px-4 py-2 rounded-full border transition-all",
    active
      ? "bg-emerald-600 text-black border-emerald-600"
      : "border-neutral-700 text-neutral-300 hover:bg-neutral-900",
  ];
}
</script>
