<template>
  <div
    class="group relative overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-900/60 backdrop-blur-sm p-4 shadow-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-emerald-400/30"
  >
    <div
      class="relative aspect-[4/3] overflow-hidden rounded-xl bg-neutral-800/70"
    >
      <img
        :src="product.image"
        :alt="product.name"
        class="absolute inset-0 m-auto max-h-full max-w-full object-contain transition-transform duration-500 group-hover:scale-105 animate-float-slow"
      />
      <div
        class="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.05),transparent_60%)]"
      ></div>
    </div>
    <div class="mt-4 flex items-start justify-between">
      <div>
        <h3 class="text-sm text-neutral-300">{{ product.name }}</h3>
        <div class="mt-1 flex items-center gap-2 text-xs text-neutral-400">
          <span class="text-emerald-400">{{ product.rating.toFixed(1) }}★</span>
          <span>({{ product.reviews.toLocaleString() }})</span>
        </div>
      </div>
      <div
        class="rounded-full bg-emerald-600/90 px-3 py-1 text-sm font-semibold text-black"
      >
        ${{ product.price.toFixed(2) }}
      </div>
    </div>
    <p class="mt-2 line-clamp-2 text-sm text-neutral-400">
      {{ product.description }}
    </p>

    <div class="mt-4 flex items-center gap-2">
      <button
        @click="onAddToCart"
        class="rounded-full bg-neutral-100 px-4 py-2 text-sm font-semibold text-neutral-900 transition-colors hover:bg-white"
      >
        Add to cart
      </button>
      <button
        @click="toDetails"
        class="rounded-full border border-neutral-700 px-4 py-2 text-sm text-neutral-300 transition-colors hover:bg-neutral-800"
      >
        Details
      </button>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from "vue-router";
import { cartStore } from "@/stores/cart";

const props = defineProps({
  product: {
    type: Object,
    required: true,
  },
});
const router = useRouter();

function onAddToCart() {
  cartStore.addToCart(props.product);
}

function toDetails() {
  router.push(`/products/${props.product.id}`);
}
</script>

<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
