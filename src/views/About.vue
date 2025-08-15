<template>
  <div class="min-h-screen bg-neutral-950 text-neutral-100">
    <div class="mx-auto max-w-[1100px] px-4 py-12">
      <h1 class="text-3xl font-bold" v-reveal>About</h1>
      <div class="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2">
        <div v-reveal>
          <p class="text-neutral-400 leading-7">
            We craft audio products that balance precision engineering with
            minimalist design. Our speakers deliver powerful, room-filling sound
            while complementing modern workspaces and battlestations.
          </p>
          <p class="mt-4 text-neutral-400 leading-7">
            From wireless convenience to high-fidelity wired setups, each
            product is tuned for clarity, warmth, and durability.
          </p>
        </div>
        <div v-reveal>
          <div
            class="relative overflow-hidden rounded-3xl border border-neutral-800 bg-neutral-900/60 p-6"
          >
            <div
              class="absolute -top-10 -right-10 h-32 w-32 rounded-full bg-emerald-500/10 blur-2xl"
            />
            <ul class="space-y-4">
              <li class="flex items-start gap-3">
                <span class="mt-1 size-2 rounded-full bg-emerald-400"></span>
                <div>
                  <div class="font-semibold">Precision Tuning</div>
                  <div class="text-sm text-neutral-400">
                    Custom drivers and acoustics engineered for balanced sound.
                  </div>
                </div>
              </li>
              <li class="flex items-start gap-3">
                <span class="mt-1 size-2 rounded-full bg-emerald-400"></span>
                <div>
                  <div class="font-semibold">Sustainable Build</div>
                  <div class="text-sm text-neutral-400">
                    Durable materials and responsible manufacturing.
                  </div>
                </div>
              </li>
              <li class="flex items-start gap-3">
                <span class="mt-1 size-2 rounded-full bg-emerald-400"></span>
                <div>
                  <div class="font-semibold">Seamless Connectivity</div>
                  <div class="text-sm text-neutral-400">
                    Bluetooth, AUX, and USB-C options across the range.
                  </div>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div class="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-3">
        <div
          v-reveal
          class="rounded-2xl border border-neutral-800 bg-neutral-900/60 p-6 text-center"
        >
          <div class="text-4xl font-bold text-emerald-400">10+</div>
          <div class="mt-1 text-sm text-neutral-400">Years of audio craft</div>
        </div>
        <div
          v-reveal
          class="rounded-2xl border border-neutral-800 bg-neutral-900/60 p-6 text-center"
        >
          <div class="text-4xl font-bold text-emerald-400">1M+</div>
          <div class="mt-1 text-sm text-neutral-400">Happy customers</div>
        </div>
        <div
          v-reveal
          class="rounded-2xl border border-neutral-800 bg-neutral-900/60 p-6 text-center"
        >
          <div class="text-4xl font-bold text-emerald-400">95%</div>
          <div class="mt-1 text-sm text-neutral-400">Satisfaction rate</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup></script>
