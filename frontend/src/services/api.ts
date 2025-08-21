import axios from 'axios';
import { SearchFilters, SearchResponse, AmenitiesResponse } from '../types';

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:3001/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
});

export const searchProperties = async (filters: SearchFilters): Promise<SearchResponse> => {
  const response = await api.get('/properties/search', { params: filters });
  return response.data;
};

export const getProperty = async (id: string) => {
  const response = await api.get(`/properties/${id}`);
  return response.data;
};

export const getNearbyAmenities = async (
  propertyId: string,
  types?: string[],
  radius?: number
): Promise<AmenitiesResponse> => {
  const params: any = {};
  if (types && types.length > 0) params.types = types.join(',');
  if (radius) params.radius = radius;

  const response = await api.get(`/properties/${propertyId}/nearby-amenities`, { params });
  return response.data;
};

export default api;
