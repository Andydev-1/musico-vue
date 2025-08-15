<template>
  <div class="min-h-screen bg-neutral-950 text-neutral-100">
    <div class="mx-auto max-w-[1000px] px-4 py-12">
      <h1 class="text-3xl font-bold" v-reveal>Contact</h1>
      <div class="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2">
        <form class="space-y-4" @submit.prevent="submit" v-reveal>
          <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <input
              v-model="form.first"
              placeholder="First name"
              class="input"
            />
            <input v-model="form.last" placeholder="Last name" class="input" />
          </div>
          <input
            v-model="form.email"
            placeholder="Email"
            type="email"
            class="input"
          />
          <textarea
            v-model="form.message"
            rows="5"
            placeholder="Message"
            class="input"
          ></textarea>
          <button
            class="rounded-full bg-emerald-600 px-6 py-3 font-semibold text-black transition hover:bg-emerald-500"
          >
            Send message
          </button>
          <p v-if="sent" class="text-emerald-400">
            Thanks! We’ll get back to you shortly.
          </p>
        </form>
        <div
          v-reveal
          class="rounded-3xl border border-neutral-800 bg-neutral-900/60 p-6"
        >
          <div class="text-neutral-400">
            <div class="font-semibold text-neutral-200">Support</div>
            <p class="mt-1">Mon–Fri, 9am–6pm.</p>
            <p class="mt-3">Email: support@example.com</p>
            <p>Phone: +1 (555) 010-1234</p>
          </div>
          <div
            class="mt-6 h-56 w-full overflow-hidden rounded-2xl bg-neutral-800"
          ></div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref } from "vue";
const form = reactive({ first: "", last: "", email: "", message: "" });
const sent = ref(false);
const submit = () => {
  sent.value = true;
  setTimeout(() => (sent.value = false), 3500);
};
</script>
