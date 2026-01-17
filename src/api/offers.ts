import api from './axios';

export interface Airport {
  id: number;
  name: string;
  iataCode: string;
  city: string;
  country: string;
}

export interface Trip {
  id: number;
  departureAirportId: number;
  arrivalAirportId: number;
  date: string;
  departureAirport?: Airport;
  arrivalAirport?: Airport;
}

export interface LuggageOffer {
  id: number;
  userId: number;
  tripId: number;
  kilosAvailable: number;
  pricePerKilo: number;
  createdAt: string;
  trip?: Trip;
  user?: {
    id: number;
    email: string;
  };
}

export interface CreateOfferData {
  departureAirportId: number;
  arrivalAirportId: number;
  date: string;
  kilosAvailable: number;
  pricePerKilo: number;
}

export const offersApi = {
  createOffer: async (data: CreateOfferData): Promise<LuggageOffer> => {
    const response = await api.post<LuggageOffer>('/offers', data);
    return response.data;
  },

  searchOffers: async (params: { departureAirportId?: number; arrivalAirportId?: number }): Promise<LuggageOffer[]> => {
    const response = await api.get<LuggageOffer[]>('/offers/search', { params });
    return response.data;
  },
};
