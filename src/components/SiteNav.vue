<template>
  <header
    class="sticky top-0 z-40 border-b border-neutral-800/80 bg-neutral-950/70 backdrop-blur-md"
  >
    <div
      class="mx-auto flex max-w-[1200px] items-center justify-between gap-4 px-4 py-3"
    >
      <router-link
        to="/"
        class="flex items-center gap-2 text-neutral-300 hover:text-white"
      >
        <img
          src="@/assets/img/soundnest.svg"
          alt="SoundNest"
          class="h-6 w-auto hidden sm:block"
        />
        <span
          class="sm:hidden grid size-8 place-items-center rounded-lg bg-neutral-800 font-bold"
          >S</span
        >
      </router-link>

      <nav
        class="flex items-center gap-2 rounded-full border border-neutral-800 bg-neutral-900/70 px-2 py-1 text-sm"
      >
        <router-link
          v-for="item in items"
          :key="item.to"
          :to="item.to"
          class="rounded-full px-3 py-1 text-neutral-300 hover:bg-neutral-800 hover:text-white"
          :class="{ 'bg-neutral-800 text-white': isActive(item.to) }"
        >
          {{ item.label }}
        </router-link>
      </nav>

      <div class="flex items-center gap-2">
        <router-link
          to="/cart"
          class="relative grid size-9 place-items-center rounded-full border border-neutral-800 bg-neutral-900/70 text-neutral-300 hover:text-white hover:border-neutral-700"
          aria-label="Cart"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 16 16"
          >
            <path
              fill="currentColor"
              d="M14 13.1V12H4.6l.6-1.1l9.2-.9L16 4H3.7L3 1H0v1h2.2l2.1 8.4L3 13v1.5c0 .8.7 1.5 1.5 1.5S6 15.3 6 14.5S5.3 13 4.5 13H12v1.5c0 .8.7 1.5 1.5 1.5s1.5-.7 1.5-1.5c0-.7-.4-1.2-1-1.4"
            />
          </svg>
          <span
            v-if="cartStore.totalItems > 0"
            class="absolute -top-1 -right-1 min-w-5 h-5 px-1 rounded-full bg-emerald-500 text-black text-[10px] font-bold grid place-items-center"
          >
            {{ cartStore.totalItems }}
          </span>
        </router-link>

        <div v-if="!authStore.isAuthenticated" class="flex items-center gap-2">
          <router-link
            to="/signin"
            class="rounded-full border border-neutral-800 bg-neutral-900/70 text-neutral-300 hover:text-white hover:bg-neutral-800 px-3 py-1 text-sm"
          >
            <p class="px-3 py-1">Sign in</p>
          </router-link>
        </div>
        <button
          v-else
          @click="authStore.signOut()"
          class="rounded-full border border-neutral-800 bg-neutral-900/70 text-neutral-300 hover:text-white hover:bg-neutral-800 px-3 py-1 text-sm"
        >
          Sign out
        </button>
      </div>
    </div>
  </header>
</template>

<script setup>
import { useRoute } from "vue-router";
import { cartStore } from "@/stores/cart";
import { authStore } from "@/stores/auth";

const items = [
  { label: "Home", to: "/" },
  { label: "Products", to: "/products" },
  { label: "FAQ", to: "/faq" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

const route = useRoute();
const isActive = (to) =>
  to === "/" ? route.path === "/" : route.path.startsWith(to);
</script>
