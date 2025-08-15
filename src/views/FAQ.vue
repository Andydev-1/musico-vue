<template>
  <div class="min-h-screen bg-neutral-950 text-neutral-100">
    <div class="mx-auto max-w-[900px] px-4 py-12">
      <h1 class="text-3xl font-bold" v-reveal>FAQ</h1>
      <div class="mt-8 space-y-4">
        <details
          v-for="item in faqs"
          :key="item.q"
          class="overflow-hidden rounded-xl border border-neutral-800 bg-neutral-900/60 p-4 transition-all"
          v-reveal
        >
          <summary class="cursor-pointer list-none font-semibold marker:hidden">
            <div class="flex items-center justify-between">
              <span>{{ item.q }}</span>
              <span class="text-neutral-500">+</span>
            </div>
          </summary>
          <p class="mt-3 text-neutral-400">{{ item.a }}</p>
        </details>
      </div>
    </div>
  </div>
</template>

<script setup>
const faqs = [
  {
    q: "Do the speakers support Bluetooth?",
    a: "Selected models include Bluetooth 5.x for low-latency wireless audio with multi-device pairing.",
  },
  {
    q: "Can I connect headphones?",
    a: "Yes. Many models include a front 3.5mm jack for private listening without unplugging speakers.",
  },
  {
    q: "What is the warranty?",
    a: "All speakers come with a 2-year limited hardware warranty and responsive support.",
  },
  {
    q: "Do you ship internationally?",
    a: "We ship to most regions. Shipping rates and times are shown at checkout.",
  },
];
</script>
