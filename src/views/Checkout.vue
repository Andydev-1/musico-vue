<template>
  <div class="min-h-screen bg-neutral-950 text-neutral-100">
    <div class="mx-auto max-w-[1200px] px-4 py-10">
      <h1 class="text-3xl font-bold">Checkout</h1>
      <p class="text-neutral-400 mt-1">Secure payment</p>

      <div class="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
        <form
          @submit.prevent="pay"
          class="lg:col-span-2 space-y-5 rounded-2xl bg-neutral-900/70 border border-neutral-800 p-6"
        >
          <div>
            <h2 class="text-xl font-semibold mb-3">Contact</h2>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                v-model="form.name"
                placeholder="Full name"
                class="rounded-lg bg-neutral-800/70 border border-neutral-700 p-3 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                required
              />
              <input
                v-model="form.email"
                type="email"
                placeholder="Email"
                class="rounded-lg bg-neutral-800/70 border border-neutral-700 p-3 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                required
              />
            </div>
          </div>

          <div>
            <h2 class="text-xl font-semibold mb-3">Shipping</h2>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                v-model="form.address"
                placeholder="Address"
                class="rounded-lg bg-neutral-800/70 border border-neutral-700 p-3 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                required
              />
              <input
                v-model="form.city"
                placeholder="City"
                class="rounded-lg bg-neutral-800/70 border border-neutral-700 p-3 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                required
              />
              <input
                v-model="form.state"
                placeholder="State/Region"
                class="rounded-lg bg-neutral-800/70 border border-neutral-700 p-3 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                required
              />
              <input
                v-model="form.postal"
                placeholder="Postal code"
                class="rounded-lg bg-neutral-800/70 border border-neutral-700 p-3 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                required
              />
            </div>
          </div>

          <div>
            <h2 class="text-xl font-semibold mb-3">Payment</h2>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                v-model="form.cardNumber"
                placeholder="Card number"
                maxlength="19"
                class="rounded-lg bg-neutral-800/70 border border-neutral-700 p-3 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                required
              />
              <input
                v-model="form.cardName"
                placeholder="Name on card"
                class="rounded-lg bg-neutral-800/70 border border-neutral-700 p-3 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                required
              />
              <input
                v-model="form.expiry"
                placeholder="MM/YY"
                maxlength="5"
                class="rounded-lg bg-neutral-800/70 border border-neutral-700 p-3 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                required
              />
              <input
                v-model="form.cvc"
                placeholder="CVC"
                maxlength="4"
                class="rounded-lg bg-neutral-800/70 border border-neutral-700 p-3 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            :disabled="loading || disabled"
            class="w-full rounded-full bg-emerald-500 text-black font-semibold px-6 py-3 hover:bg-emerald-400 disabled:opacity-50"
          >
            {{ loading ? "Processing…" : "Pay now" }}
          </button>
          <p v-if="error" class="text-red-400 text-sm">{{ error }}</p>
        </form>

        <div class="lg:col-span-1">
          <div
            class="rounded-2xl bg-neutral-900/70 border border-neutral-800 p-6 sticky top-6"
          >
            <h2 class="text-xl font-semibold">Order summary</h2>
            <div class="mt-4 space-y-2 text-sm">
              <div
                v-for="item in cartStore.items"
                :key="item.id"
                class="flex justify-between"
              >
                <span>{{ item.name }} × {{ item.quantity }}</span>
                <span>${{ (item.price * item.quantity).toFixed(2) }}</span>
              </div>
              <div
                class="border-t border-neutral-800 pt-3 flex justify-between font-semibold text-white"
              >
                <span>Total</span>
                <span>${{ cartStore.totalPrice.toFixed(2) }}</span>
              </div>
            </div>

            <router-link
              to="/cart"
              class="inline-block mt-4 text-sm text-neutral-300 underline"
              >Back to cart</router-link
            >
          </div>
        </div>
      </div>

      <div
        v-if="success"
        class="mt-10 rounded-2xl bg-emerald-500/10 border border-emerald-600 text-emerald-300 p-6"
      >
        Payment successful! Your order is confirmed.
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref, computed } from "vue";
import { useRouter } from "vue-router";
import { cartStore } from "@/stores/cart";
import { authStore } from "@/stores/auth";

const router = useRouter();
const loading = ref(false);
const success = ref(false);
const error = ref("");

const form = reactive({
  name: "",
  email: "",
  address: "",
  city: "",
  state: "",
  postal: "",
  cardNumber: "",
  cardName: "",
  expiry: "",
  cvc: "",
});

const disabled = computed(() => cartStore.totalItems === 0);

async function pay() {
  error.value = "";
  if (!authStore.isAuthenticated) {
    error.value = "Please sign in to complete your purchase.";
    return;
  }
  if (cartStore.totalItems === 0) {
    error.value = "Your cart is empty.";
    return;
  }
  loading.value = true;
  await new Promise((r) => setTimeout(r, 1200));
  loading.value = false;
  success.value = true;
  cartStore.clearCart();
  setTimeout(() => router.push("/"), 1500);
}
</script>

<style scoped></style>
