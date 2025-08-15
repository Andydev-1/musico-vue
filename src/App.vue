<template>
  <div class="min-h-screen bg-neutral-900 text-white">
    <SiteNav />
    <router-view />
  </div>
</template>

<script setup>
import SiteNav from "@/components/SiteNav.vue";
</script>
