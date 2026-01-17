import api from './axios';
import { Airport } from './offers';

export const airportsApi = {
  getAll: async (): Promise<Airport[]> => {
    const response = await api.get<Airport[]>('/airports');
    return response.data;
  },
};
