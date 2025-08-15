<template>
  <div class="min-h-screen bg-neutral-950 text-neutral-100">
    <div class="container mx-auto px-4 py-8">
      <!-- Back button -->
      <div class="mb-6">
        <button
          @click="router.back()"
          class="flex items-center gap-2 text-neutral-400 hover:text-white transition-colors"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            class="w-5 h-5"
          >
            <path
              fill="currentColor"
              d="M20 11H7.83l5.59-5.59L12 4l-8 8l8 8l1.41-1.41L7.83 13H20z"
            />
          </svg>
          Back to products
        </button>
      </div>

      <!-- Loading state -->
      <div v-if="loading" class="flex justify-center items-center py-20">
        <div
          class="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-500"
        ></div>
      </div>

      <!-- Product not found -->
      <div v-else-if="!product" class="text-center py-20">
        <h1 class="text-2xl font-bold text-neutral-300 mb-4">
          Product Not Found
        </h1>
        <p class="text-neutral-400 mb-6">
          The product you're looking for doesn't exist.
        </p>
        <router-link
          to="/products"
          class="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-full transition-colors"
        >
          Browse Products
        </router-link>
      </div>

      <!-- Product details -->
      <div v-else class="grid lg:grid-cols-2 gap-12">
        <!-- Product image -->
        <div class="space-y-4">
          <div
            class="aspect-square overflow-hidden rounded-2xl bg-neutral-900/60 border border-neutral-800"
          >
            <img
              :src="product.image"
              :alt="product.name"
              class="w-full h-full object-contain p-8"
            />
          </div>
        </div>

        <!-- Product info -->
        <div class="space-y-6">
          <div>
            <h1 class="text-3xl font-bold text-white mb-2">
              {{ product.name }}
            </h1>
            <div class="flex items-center gap-4 text-neutral-400">
              <div class="flex items-center gap-1">
                <span class="text-emerald-400 text-lg"
                  >{{ product.rating.toFixed(1) }}★</span
                >
                <span>({{ product.reviews.toLocaleString() }} reviews)</span>
              </div>
              <span class="text-neutral-500">•</span>
              <span>{{ product.category }}</span>
            </div>
          </div>

          <div class="text-3xl font-bold text-emerald-400">
            ${{ product.price.toFixed(2) }}
          </div>

          <p class="text-neutral-300 text-lg leading-relaxed">
            {{ product.description }}
          </p>

          <!-- Features -->
          <div v-if="product.features" class="space-y-3">
            <h3 class="text-lg font-semibold text-white">Features</h3>
            <ul class="space-y-2">
              <li
                v-for="feature in product.features"
                :key="feature"
                class="flex items-center gap-3 text-neutral-300"
              >
                <div class="w-2 h-2 bg-emerald-500 rounded-full"></div>
                {{ feature }}
              </li>
            </ul>
          </div>

          <!-- Add to cart section -->
          <div class="pt-6 border-t border-neutral-800">
            <div class="flex items-center gap-4">
              <button
                @click="addToCart"
                class="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-4 px-8 rounded-full transition-colors"
              >
                Add to Cart
              </button>
              <button
                @click="goToCart"
                class="border border-neutral-700 hover:bg-neutral-800 text-neutral-300 font-semibold py-4 px-8 rounded-full transition-colors"
              >
                View Cart
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { useRoute, useRouter } from "vue-router";
import { cartStore } from "@/stores/cart";
import { products } from "@/data/products";

const route = useRoute();
const router = useRouter();
const product = ref(null);
const loading = ref(true);

onMounted(() => {
  const productId = parseInt(route.params.id);
  product.value = products.find((p) => p.id === productId);
  loading.value = false;
});

function addToCart() {
  if (product.value) {
    cartStore.addToCart(product.value);
  }
}

function goToCart() {
  router.push("/cart");
}
</script>
