<template>
  <div class="max-w-6xl mx-auto">
    <h2 class="text-2xl font-bold text-gray-900 mb-6">Search Luggage Offers</h2>
    
    <div class="bg-white rounded-lg shadow-md p-6 mb-6">
      <form @submit.prevent="handleSearch" class="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div>
          <label for="departureAirport" class="block text-sm font-medium text-gray-700 mb-1">
            Departure Airport
          </label>
          <select
            id="departureAirport"
            v-model="searchParams.departureAirportId"
            class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
          >
            <option :value="undefined">Any</option>
            <option
              v-for="airport in airports"
              :key="airport.id"
              :value="airport.id"
            >
              {{ airport.iataCode }} - {{ airport.city }}
            </option>
          </select>
        </div>

        <div>
          <label for="arrivalAirport" class="block text-sm font-medium text-gray-700 mb-1">
            Arrival Airport
          </label>
          <select
            id="arrivalAirport"
            v-model="searchParams.arrivalAirportId"
            class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
          >
            <option :value="undefined">Any</option>
            <option
              v-for="airport in airports"
              :key="airport.id"
              :value="airport.id"
            >
              {{ airport.iataCode }} - {{ airport.city }}
            </option>
          </select>
        </div>

        <div class="flex items-end">
          <button
            type="submit"
            :disabled="loading"
            class="w-full bg-blue-500 hover:bg-blue-600 text-white font-medium py-2 px-4 rounded-md disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {{ loading ? 'Searching...' : 'Search' }}
          </button>
        </div>

        <div class="flex items-end">
          <button
            type="button"
            @click="clearSearch"
            class="w-full bg-gray-500 hover:bg-gray-600 text-white font-medium py-2 px-4 rounded-md"
          >
            Clear
          </button>
        </div>
      </form>
    </div>

    <div v-if="error" class="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-4">
      {{ error }}
    </div>

    <div v-if="offers.length === 0 && !loading && hasSearched" class="text-center text-gray-500 py-8">
      No offers found matching your criteria.
    </div>

    <div v-if="offers.length > 0" class="space-y-4">
      <div
        v-for="offer in offers"
        :key="offer.id"
        class="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
      >
        <div class="flex justify-between items-start">
          <div>
            <h3 class="text-lg font-semibold text-gray-900 mb-2">
              {{ offer.trip?.departureAirport?.iataCode }} → {{ offer.trip?.arrivalAirport?.iataCode }}
            </h3>
            <p class="text-sm text-gray-600 mb-1">
              <span class="font-medium">Route:</span>
              {{ offer.trip?.departureAirport?.city }}, {{ offer.trip?.departureAirport?.country }} →
              {{ offer.trip?.arrivalAirport?.city }}, {{ offer.trip?.arrivalAirport?.country }}
            </p>
            <p class="text-sm text-gray-600 mb-1">
              <span class="font-medium">Date:</span>
              {{ formatDate(offer.trip?.date) }}
            </p>
            <p class="text-sm text-gray-600 mb-1">
              <span class="font-medium">Available:</span>
              {{ offer.kilosAvailable }} kg
            </p>
            <p class="text-sm text-gray-600 mb-1">
              <span class="font-medium">Price:</span>
              ${{ offer.pricePerKilo }} per kg
            </p>
            <p class="text-sm text-gray-600">
              <span class="font-medium">Total:</span>
              ${{ (parseFloat(offer.kilosAvailable.toString()) * parseFloat(offer.pricePerKilo.toString())).toFixed(2) }}
            </p>
          </div>
          <div class="text-right">
            <p class="text-sm text-gray-500 mb-2">
              Posted by: {{ offer.user?.email }}
            </p>
            <p class="text-xs text-gray-400">
              {{ formatDate(offer.createdAt) }}
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { offersApi, LuggageOffer } from '../api/offers';
import { airportsApi, Airport } from '../api/airports';

const airports = ref<Airport[]>([]);
const offers = ref<LuggageOffer[]>([]);
const loading = ref(false);
const error = ref('');
const hasSearched = ref(false);

const searchParams = ref<{
  departureAirportId?: number;
  arrivalAirportId?: number;
}>({});

onMounted(async () => {
  try {
    airports.value = await airportsApi.getAll();
    // Load all offers on mount
    await handleSearch();
  } catch (err: any) {
    error.value = 'Failed to load data';
  }
});

const handleSearch = async () => {
  error.value = '';
  loading.value = true;
  hasSearched.value = true;

  try {
    const params: any = {};
    if (searchParams.value.departureAirportId) {
      params.departureAirportId = searchParams.value.departureAirportId;
    }
    if (searchParams.value.arrivalAirportId) {
      params.arrivalAirportId = searchParams.value.arrivalAirportId;
    }

    offers.value = await offersApi.searchOffers(params);
  } catch (err: any) {
    error.value = err.response?.data?.error || 'Failed to search offers';
  } finally {
    loading.value = false;
  }
};

const clearSearch = () => {
  searchParams.value = {};
  hasSearched.value = false;
  offers.value = [];
};

const formatDate = (dateString?: string) => {
  if (!dateString) return 'N/A';
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
};
</script>
