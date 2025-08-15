<template>
  <div class="min-h-screen bg-neutral-950 text-neutral-100">
    <!-- Canvas -->
    <div class="mx-auto max-w-[1200px] p-4">
      <!-- Top bar moved to global SiteNav; keeping canvas clean on this page -->

      <div class="mt-4 grid grid-cols-12 gap-4">
        <!-- Left rail -->
        <aside
          class="col-span-1 hidden md:flex flex-col items-center gap-4 relative z-50"
        >
          <div
            class="w-full rounded-2xl bg-neutral-900/70 border border-neutral-800 p-3 space-y-3 shadow-2xl shadow-black/40"
          >
            <!-- Home -->
            <div class="relative group">
              <router-link
                to="/"
                class="size-11 grid place-items-center rounded-xl bg-neutral-800 text-neutral-300"
                aria-label="Home"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  class="size-5"
                >
                  <path
                    fill="currentColor"
                    d="M19 21H5a1 1 0 0 1-1-1v-7.586a1 1 0 0 1 .293-.707l7-7a1 1 0 0 1 1.414 0l7 7a1 1 0 0 1 .293.707V20a1 1 0 0 1-1 1m-6-2h4v-6.586l-5-5l-5 5V19h4v-4h2z"
                  />
                </svg>
              </router-link>
              <div
                class="pointer-events-none absolute z-50 left-full ml-3 top-1/2 -translate-y-1/2 whitespace-nowrap rounded-lg bg-neutral-900/90 backdrop-blur border border-neutral-800 px-2 py-1 text-[11px] text-neutral-200 opacity-0 translate-x-2 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0 shadow-xl"
              >
                Home
              </div>
            </div>

            <!-- Products -->
            <div class="relative group">
              <router-link
                to="/products"
                class="size-11 grid place-items-center rounded-xl bg-neutral-800/80 text-neutral-300"
                aria-label="Products"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  class="size-5"
                >
                  <path
                    fill="currentColor"
                    d="M3 5h8v8H3zm10 0h8v8h-8zM3 13h8v8H3zm10 0h8v8h-8z"
                  />
                </svg>
              </router-link>
              <div
                class="pointer-events-none absolute z-50 left-full ml-3 top-1/2 -translate-y-1/2 whitespace-nowrap rounded-lg bg-neutral-900/90 backdrop-blur border border-neutral-800 px-2 py-1 text-[11px] text-neutral-200 opacity-0 translate-x-2 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0 shadow-xl"
              >
                Products
              </div>
            </div>

            <!-- Cart -->
            <div class="relative group">
              <router-link
                to="/cart"
                class="size-11 grid place-items-center rounded-xl bg-neutral-800/80 text-neutral-300"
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
              </router-link>
              <div
                class="pointer-events-none absolute z-50 left-full ml-3 top-1/2 -translate-y-1/2 whitespace-nowrap rounded-lg bg-neutral-900/90 backdrop-blur border border-neutral-800 px-2 py-1 text-[11px] text-neutral-200 opacity-0 translate-x-2 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0 shadow-xl"
              >
                Cart
              </div>
            </div>

            <!-- Checkout -->
            <div class="relative group">
              <router-link
                to="/checkout"
                class="size-11 grid place-items-center rounded-xl bg-neutral-800/80 text-neutral-300"
                aria-label="Checkout"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  class="size-5"
                >
                  <path
                    fill="currentColor"
                    d="M20 7H4a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2m0 2v2H4V9zM4 17v-4h8v4z"
                  />
                </svg>
              </router-link>
              <div
                class="pointer-events-none absolute z-50 left-full ml-3 top-1/2 -translate-y-1/2 whitespace-nowrap rounded-lg bg-neutral-900/90 backdrop-blur border border-neutral-800 px-2 py-1 text-[11px] text-neutral-200 opacity-0 translate-x-2 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0 shadow-xl"
              >
                Checkout
              </div>
            </div>

            <!-- FAQ -->
            <div class="relative group">
              <router-link
                to="/faq"
                class="size-11 grid place-items-center rounded-xl bg-neutral-800/80 text-neutral-300"
                aria-label="FAQ"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  class="size-5"
                >
                  <path
                    fill="currentColor"
                    d="M10 18h2v-2h-2zm1-14a7 7 0 0 0-7 7h2a5 5 0 1 1 5 5v2h2v-2a7 7 0 0 0-2-14"
                  />
                </svg>
              </router-link>
              <div
                class="pointer-events-none absolute z-50 left-full ml-3 top-1/2 -translate-y-1/2 whitespace-nowrap rounded-lg bg-neutral-900/90 backdrop-blur border border-neutral-800 px-2 py-1 text-[11px] text-neutral-200 opacity-0 translate-x-2 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0 shadow-xl"
              >
                FAQ
              </div>
            </div>

            <!-- About -->
            <div class="relative group">
              <router-link
                to="/about"
                class="size-11 grid place-items-center rounded-xl bg-neutral-800/80 text-neutral-300"
                aria-label="About"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  class="size-5"
                >
                  <path
                    fill="currentColor"
                    d="M12 12a5 5 0 1 0-5-5a5 5 0 0 0 5 5m-7 8a7 7 0 0 1 14 0z"
                  />
                </svg>
              </router-link>
              <div
                class="pointer-events-none absolute z-50 left-full ml-3 top-1/2 -translate-y-1/2 whitespace-nowrap rounded-lg bg-neutral-900/90 backdrop-blur border border-neutral-800 px-2 py-1 text-[11px] text-neutral-200 opacity-0 translate-x-2 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0 shadow-xl"
              >
                About
              </div>
            </div>

            <!-- Contact -->
            <div class="relative group">
              <router-link
                to="/contact"
                class="size-11 grid place-items-center rounded-xl bg-neutral-800/80 text-neutral-300"
                aria-label="Contact"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  class="size-5"
                >
                  <path
                    fill="currentColor"
                    d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2m0 4l-8 5L4 8V6l8 5l8-5z"
                  />
                </svg>
              </router-link>
              <div
                class="pointer-events-none absolute z-50 left-full ml-3 top-1/2 -translate-y-1/2 whitespace-nowrap rounded-lg bg-neutral-900/90 backdrop-blur border border-neutral-800 px-2 py-1 text-[11px] text-neutral-200 opacity-0 translate-x-2 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0 shadow-xl"
              >
                Contact
              </div>
            </div>

            <!-- Sign in -->
            <div class="relative group">
              <router-link
                to="/signin"
                class="size-11 grid place-items-center rounded-xl bg-neutral-800/80 text-neutral-300"
                aria-label="Sign in"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  class="size-5"
                >
                  <path
                    fill="currentColor"
                    d="M10 2a6 6 0 1 1-4.472 10H3v2H1V8h4v2H3.935A6 6 0 0 1 10 2m0 4a2 2 0 1 0 0 4a2 2 0 0 0 0-4M4 18a8 8 0 0 1 12.958-6.172l-1.516 1.316A6 6 0 0 0 6 18z"
                  />
                </svg>
              </router-link>
              <div
                class="pointer-events-none absolute z-50 left-full ml-3 top-1/2 -translate-y-1/2 whitespace-nowrap rounded-lg bg-neutral-900/90 backdrop-blur border border-neutral-800 px-2 py-1 text-[11px] text-neutral-200 opacity-0 translate-x-2 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0 shadow-xl"
              >
                Sign in
              </div>
            </div>
          </div>
        </aside>

        <!-- Center stage -->
        <main class="col-span-12 md:col-span-8">
          <div
            class="hero-stage relative rounded-[28px] bg-gradient-to-b from-neutral-950 to-neutral-900 overflow-hidden border border-neutral-800 shadow-[0_40px_120px_-30px_rgba(0,0,0,0.8)]"
          >
            <!-- hero product -->
            <div class="relative aspect-[16/9] md:aspect-[3/2] grid">
              <!-- spotlight -->
              <div
                class="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.08),transparent_60%)]"
              ></div>
              <!-- real speaker image (transparent PNG) -->
              <img
                class="relative m-auto w-[68%] md:w-[54%] -rotate-6 drop-shadow-[0_60px_80px_rgba(0,0,0,0.9)] select-none pointer-events-none animate-beat-fast"
                alt="Desktop speaker"
                src="@/assets/img/speak.png"
              />

              <!-- floor shadow -->
              <div
                class="floor-shadow absolute bottom-2 left-1/2 -translate-x-1/2 w-[78%] h-8 md:h-12 animate-shadow-pulse"
              ></div>
            </div>

            <!-- headline -->
            <div class="absolute top-6 left-6 md:left-8">
              <div class="text-2xl md:text-4xl font-extrabold">
                Elevate Your
              </div>
              <div class="flex items-center gap-3 mt-1">
                <span
                  class="text-3xl md:text-5xl tracking-[0.35em] font-extrabold"
                  >VIBES</span
                >
                <span
                  class="text-xs md:text-sm rounded-full bg-neutral-800 border border-neutral-700 px-2 py-1"
                  >SN</span
                >
              </div>
            </div>

            <!-- product card bottom-left -->
            <div
              class="absolute -bottom-10 md:bottom-6 left-4 right-4 md:left-6 md:w-[420px]"
            >
              <div
                class="rounded-2xl bg-neutral-900/80 backdrop-blur-sm border border-neutral-800 p-4 md:p-5 shadow-xl"
              >
                <div class="text-sm text-neutral-400">Z150 STEREO SPEAKERS</div>
                <div class="mt-1 text-neutral-300 text-sm">
                  These stereo speakers provide clear sound with a compact
                  design that's great for small spaces.
                </div>
                <div class="mt-3 flex items-center justify-between">
                  <div class="flex items-center gap-2">
                    <div class="flex text-emerald-400">
                      <span v-for="n in 5" :key="n">★</span>
                    </div>
                    <span class="text-xs text-neutral-500">(1,243)</span>
                  </div>
                  <div class="flex items-center gap-2">
                    <span
                      class="rounded-full bg-emerald-600 text-black font-semibold px-3 py-1 text-sm"
                      >$29.99</span
                    >
                    <button
                      @click="addHeroToCart"
                      class="rounded-full bg-neutral-100 text-neutral-900 px-4 py-1.5 text-sm font-semibold hover:bg-white"
                    >
                      Add to cart
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>

        <!-- Right column cards -->
        <section class="col-span-12 md:col-span-3 space-y-4">
          <div
            class="rounded-3xl bg-neutral-900/70 border border-neutral-800 p-5 h-[220px] relative overflow-hidden shadow-2xl shadow-black/40"
          >
            <div class="text-sm text-neutral-400">CLEAR STEREO</div>
            <div class="text-xl font-semibold">SOUND</div>
            <p class="mt-2 text-neutral-400 text-sm">
              Crisp highs and a bold, punchy low-end. Feel the music from the
              start of the beat.
            </p>
            <!-- faux waveform -->
            <div
              class="absolute bottom-4 left-4 right-4 h-16 flex items-end gap-1 opacity-80"
            >
              <div
                v-for="n in bars"
                :key="n"
                class="w-1 bg-neutral-700 rounded-t"
                :style="{
                  height: `${(Math.sin(n * 0.5 + phase) + 1) * 14 + 6}px`,
                }"
              ></div>
            </div>
          </div>

          <div
            class="rounded-3xl bg-neutral-900/70 border border-neutral-800 p-5 h-[220px] relative overflow-hidden shadow-2xl shadow-black/40 grid place-items-center"
          >
            <div class="absolute top-5 left-5 text-sm text-neutral-400">
              EASY CONTROLS
            </div>
            <!-- knob (beautiful version) -->
            <div
              class="relative size-28 rounded-full bg-gradient-to-br from-neutral-800 via-neutral-900 to-black shadow-2xl shadow-black/60 border-4 border-neutral-700 flex items-center justify-center"
            >
              <!-- inner glassy layer -->
              <div
                class="absolute inset-3 rounded-full bg-gradient-to-br from-neutral-700/80 via-neutral-800/80 to-neutral-900/90 shadow-inner border border-neutral-800"
              ></div>
              <!-- metallic ring -->
              <div
                class="absolute inset-6 rounded-full border-2 border-emerald-400/30"
              ></div>
              <!-- highlight reflection -->
              <div
                class="absolute left-6 top-5 w-10 h-4 rounded-full bg-white/20 blur-sm pointer-events-none"
              ></div>
              <!-- indicator marker -->
              <div
                class="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-1.5 h-11 bg-gradient-to-b from-emerald-400 via-emerald-300 to-emerald-600 shadow-emerald-400/40 shadow-md origin-bottom rotate-45 rounded"
              ></div>
              <!-- center dot -->
              <div
                class="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-neutral-200/80 border border-neutral-400 shadow"
              ></div>
            </div>
            <p
              class="absolute bottom-4 left-5 right-5 text-neutral-400 text-sm"
            >
              Easily precise, power, and volume. Handy inputs and a subtle jack
              on the right for headphones.
            </p>
          </div>
        </section>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from "vue";
import { cartStore } from "@/stores/cart";
import { products } from "@/data/products.js";

const bars = 40;
const phase = ref(0); // wave offset that will change over time

let animationFrame;

const animateWave = () => {
  phase.value += 0.1; // wave speed
  animationFrame = requestAnimationFrame(animateWave);
};

onMounted(() => {
  animateWave();
});

onBeforeUnmount(() => {
  cancelAnimationFrame(animationFrame);
});

function addHeroToCart() {
  const hero = products.find((p) => p.id === 1) || products[0];
  if (hero) cartStore.addToCart(hero);
}
</script>

<style scoped>
/* Improve font smoothing for the dark UI */
* {
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

/* Top curved notch similar to the reference */
.hero-stage::before {
  content: "";
  position: absolute;
  top: -60px;
  left: 50%;
  transform: translateX(-50%);
  width: 70%;
  height: 140px;
  border-bottom-left-radius: 60px;
  border-bottom-right-radius: 60px;
  background: radial-gradient(
    ellipse at center,
    rgba(255, 255, 255, 0.06),
    transparent 70%
  );
  mask: radial-gradient(ellipse at bottom, black 55%, transparent 56%);
  pointer-events: none;
}

.floor-shadow {
  background: radial-gradient(
    ellipse at center,
    rgba(0, 0, 0, 0.8) 0%,
    rgba(0, 0, 0, 0.25) 40%,
    transparent 70%
  );
  filter: blur(6px);
}
</style>
