<template>
  <div class="min-h-screen bg-neutral-950 text-neutral-100">
    <div class="max-w-[1200px] mx-auto px-4 py-10">
      <div class="mb-8">
        <h1 class="text-3xl font-bold text-white">Your Cart</h1>
        <p class="text-neutral-400 mt-1">
          {{ cartStore.totalItems }}
          {{ cartStore.totalItems === 1 ? "item" : "items" }} in your cart
        </p>
      </div>

      <div
        v-if="cartStore.items.length"
        class="grid grid-cols-1 lg:grid-cols-3 gap-8"
      >
        <div class="lg:col-span-2 space-y-4">
          <div
            v-for="item in cartStore.items"
            :key="item.id"
            class="rounded-2xl bg-neutral-900/70 border border-neutral-800 p-5"
          >
            <div class="flex gap-4">
              <div
                class="w-28 h-24 rounded-xl bg-neutral-800/70 overflow-hidden grid place-items-center"
              >
                <img
                  :src="item.image"
                  :alt="item.name"
                  class="max-w-full max-h-full object-contain"
                />
              </div>
              <div class="flex-1">
                <div class="flex items-start justify-between">
                  <div>
                    <h3 class="text-lg font-semibold">{{ item.name }}</h3>
                    <p class="text-sm text-neutral-400" v-if="item.category">
                      Category: {{ item.category }}
                    </p>
                  </div>
                  <div class="text-right">
                    <div class="font-bold">
                      ${{ (item.price * item.quantity).toFixed(2) }}
                    </div>
                    <button
                      @click="removeFromCart(item.id)"
                      class="text-xs text-red-400 hover:text-red-300 mt-1"
                    >
                      Remove
                    </button>
                  </div>
                </div>
                <div class="mt-3 flex items-center gap-3">
                  <button
                    @click="decrement(item.id)"
                    class="size-8 grid place-items-center rounded-lg border border-neutral-700 hover:bg-neutral-800"
                  >
                    -
                  </button>
                  <span class="min-w-8 text-center">{{ item.quantity }}</span>
                  <button
                    @click="increment(item)"
                    class="size-8 grid place-items-center rounded-lg border border-neutral-700 hover:bg-neutral-800"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="lg:col-span-1">
          <div
            class="rounded-2xl bg-neutral-900/70 border border-neutral-800 p-5 sticky top-6"
          >
            <h2 class="text-xl font-semibold">Summary</h2>
            <div class="mt-4 space-y-2 text-sm">
              <div class="flex justify-between">
                <span>Subtotal</span
                ><span>${{ cartStore.totalPrice.toFixed(2) }}</span>
              </div>
              <div class="flex justify-between text-neutral-400">
                <span>Shipping</span><span>Free</span>
              </div>
              <div
                class="border-t border-neutral-800 pt-3 flex justify-between font-semibold text-white"
              >
                <span>Total</span
                ><span>${{ cartStore.totalPrice.toFixed(2) }}</span>
              </div>
            </div>
            <button
              @click="proceedToCheckout"
              class="mt-6 w-full rounded-full bg-emerald-500 text-black font-semibold px-6 py-3 hover:bg-emerald-400"
            >
              Proceed to Checkout
            </button>
            <router-link
              to="/products"
              class="mt-3 block w-full text-center rounded-full border border-neutral-700 px-6 py-3 hover:bg-neutral-800"
              >Continue shopping</router-link
            >
          </div>
        </div>
      </div>

      <div v-else class="mt-10 text-center">
        <p class="text-neutral-400">Your cart is empty.</p>
        <router-link
          to="/products"
          class="inline-block mt-4 rounded-full bg-emerald-500 text-black font-semibold px-6 py-3 hover:bg-emerald-400"
          ><p class="px-4 py-2">Browse products</p></router-link
        >
      </div>
    </div>
  </div>
</template>

<script>
import { computed } from "vue";
import { useRouter } from "vue-router";
import { cartStore } from "@/stores/cart";

export default {
  name: "CartView",
  components: {},
  setup() {
    const router = useRouter();

    const removeFromCart = (productId) => {
      cartStore.removeFromCart(productId);
    };

    const proceedToCheckout = () => {
      router.push("/checkout");
    };

    const decrement = (id) => {
      cartStore.decrementItem(id);
    };

    const increment = (item) => {
      cartStore.addToCart(item);
    };

    return {
      cartStore,
      removeFromCart,
      proceedToCheckout,
      decrement,
      increment,
    };
  },
};
</script>
