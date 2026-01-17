<template>
  <div class="max-w-2xl mx-auto bg-white rounded-lg shadow-md p-8">
    <h2 class="text-2xl font-bold text-gray-900 mb-6">Create Luggage Offer</h2>
    
    <form @submit.prevent="handleSubmit" class="space-y-4">
      <div class="grid grid-cols-2 gap-4">
        <div>
          <label for="departureAirport" class="block text-sm font-medium text-gray-700 mb-1">
            Departure Airport
          </label>
          <select
            id="departureAirport"
            v-model="formData.departureAirportId"
            required
            class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="">Select airport</option>
            <option
              v-for="airport in airports"
              :key="airport.id"
              :value="airport.id"
            >
              {{ airport.iataCode }} - {{ airport.city }}, {{ airport.country }}
            </option>
          </select>
        </div>

        <div>
          <label for="arrivalAirport" class="block text-sm font-medium text-gray-700 mb-1">
            Arrival Airport
          </label>
          <select
            id="arrivalAirport"
            v-model="formData.arrivalAirportId"
            required
            class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="">Select airport</option>
            <option
              v-for="airport in airports"
              :key="airport.id"
              :value="airport.id"
            >
              {{ airport.iataCode }} - {{ airport.city }}, {{ airport.country }}
            </option>
          </select>
        </div>
      </div>

      <div>
        <label for="date" class="block text-sm font-medium text-gray-700 mb-1">
          Trip Date
        </label>
        <input
          id="date"
          v-model="formData.date"
          type="date"
          required
          :min="minDate"
          class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
        />
      </div>

      <div class="grid grid-cols-2 gap-4">
        <div>
          <label for="kilosAvailable" class="block text-sm font-medium text-gray-700 mb-1">
            Kilos Available
          </label>
          <input
            id="kilosAvailable"
            v-model.number="formData.kilosAvailable"
            type="number"
            step="0.01"
            min="0.01"
            required
            class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            placeholder="e.g., 23.5"
          />
        </div>

        <div>
          <label for="pricePerKilo" class="block text-sm font-medium text-gray-700 mb-1">
            Price per Kilo ($)
          </label>
          <input
            id="pricePerKilo"
            v-model.number="formData.pricePerKilo"
            type="number"
            step="0.01"
            min="0"
            required
            class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            placeholder="e.g., 5.00"
          />
        </div>
      </div>

      <div v-if="error" class="text-red-600 text-sm">
        {{ error }}
      </div>

      <div v-if="success" class="text-green-600 text-sm">
        Offer created successfully!
      </div>

      <button
        type="submit"
        :disabled="loading"
        class="w-full bg-blue-500 hover:bg-blue-600 text-white font-medium py-2 px-4 rounded-md disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {{ loading ? 'Creating...' : 'Create Offer' }}
      </button>
    </form>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from 'vue';
import { useRouter } from 'vue-router';
import { offersApi, Airport } from '../api/offers';
import { airportsApi } from '../api/airports';

const router = useRouter();

const airports = ref<Airport[]>([]);
const loading = ref(false);
const error = ref('');
const success = ref(false);

const formData = ref({
  departureAirportId: 0,
  arrivalAirportId: 0,
  date: '',
  kilosAvailable: 0,
  pricePerKilo: 0,
});

const minDate = computed(() => {
  const today = new Date();
  return today.toISOString().split('T')[0];
});

onMounted(async () => {
  try {
    airports.value = await airportsApi.getAll();
  } catch (err: any) {
    error.value = 'Failed to load airports';
  }
});

const handleSubmit = async () => {
  error.value = '';
  success.value = false;

  if (formData.value.departureAirportId === formData.value.arrivalAirportId) {
    error.value = 'Departure and arrival airports must be different';
    return;
  }

  loading.value = true;

  try {
    await offersApi.createOffer({
      departureAirportId: formData.value.departureAirportId,
      arrivalAirportId: formData.value.arrivalAirportId,
      date: formData.value.date,
      kilosAvailable: formData.value.kilosAvailable,
      pricePerKilo: formData.value.pricePerKilo,
    });

    success.value = true;
    setTimeout(() => {
      router.push('/offers/search');
    }, 1500);
  } catch (err: any) {
    error.value = err.response?.data?.error || 'Failed to create offer';
  } finally {
    loading.value = false;
  }
};
</script>
