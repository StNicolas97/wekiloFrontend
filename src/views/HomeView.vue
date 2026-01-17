<template>
  <div class="text-center">
    <h1 class="text-4xl font-bold text-gray-900 mb-4">Welcome to MyKilos</h1>
    <p class="text-xl text-gray-600 mb-8">
      Share your luggage space and help travelers save on baggage fees
    </p>
    <div class="flex justify-center space-x-4">
      <router-link
        v-if="!authStore.isAuthenticated"
        to="/register"
        class="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg text-lg font-medium"
      >
        Get Started
      </router-link>
      <router-link
        to="/offers/search"
        class="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg text-lg font-medium"
      >
        Search Offers
      </router-link>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useAuthStore } from '../stores/auth';

const authStore = useAuthStore();
</script>
