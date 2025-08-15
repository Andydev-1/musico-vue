<template>
  <div class="min-h-screen bg-neutral-950 text-neutral-100">
    <div class="mx-auto max-w-[1200px] px-4 py-10 grid place-items-center">
      <div
        class="w-full max-w-md rounded-2xl bg-neutral-900/70 border border-neutral-800 p-6"
      >
        <div class="flex items-center gap-2 text-neutral-300 mb-4">
          <img
            src="@/assets/img/soundnest.svg"
            alt="SoundNest"
            class="h-6 w-auto"
          />
        </div>

        <h2 class="text-xl font-semibold">Create an account</h2>
        <p class="text-neutral-400 text-sm">Join us</p>

        <form @submit.prevent="signup" class="mt-6 space-y-4">
          <div>
            <label for="email" class="block text-sm text-neutral-400"
              >Email</label
            >
            <input
              id="email"
              v-model="email"
              type="email"
              placeholder="you@example.com"
              class="w-full p-3 rounded-lg bg-neutral-800/70 border border-neutral-700 text-white placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              required
            />
          </div>

          <div>
            <label for="password" class="block text-sm text-neutral-400"
              >Password</label
            >
            <input
              id="password"
              v-model="password"
              type="password"
              placeholder="Create a password"
              class="w-full p-3 rounded-lg bg-neutral-800/70 border border-neutral-700 text-white placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              required
            />
          </div>

          <div>
            <label for="confirmPassword" class="block text-sm text-neutral-400"
              >Confirm Password</label
            >
            <input
              id="confirmPassword"
              v-model="confirmPassword"
              type="password"
              placeholder="Confirm your password"
              class="w-full p-3 rounded-lg bg-neutral-800/70 border border-neutral-700 text-white placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              required
            />
            <p v-if="passwordMismatch" class="text-red-400 text-sm mt-1">
              Passwords do not match
            </p>
          </div>

          <button
            type="submit"
            class="w-full rounded-full bg-emerald-500 text-black font-semibold px-6 py-3 hover:bg-emerald-400"
          >
            Sign up
          </button>
        </form>

        <div class="text-center mt-4 text-neutral-400 text-sm">
          <p>
            Already have an account?
            <router-link to="/signin" class="text-emerald-400 hover:underline"
              >Sign in</router-link
            >
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from "vue";
import { useRouter } from "vue-router";
import { authStore } from "@/stores/auth";

const router = useRouter();
const email = ref("");
const password = ref("");
const confirmPassword = ref("");

const passwordMismatch = computed(
  () =>
    password.value !== confirmPassword.value && confirmPassword.value.length > 0
);

function signup() {
  if (passwordMismatch.value) return;
  authStore.signUp(email.value);
  router.push("/");
}
</script>
