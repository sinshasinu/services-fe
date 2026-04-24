// Import HTTP utility for making API requests
import http from "../utils/http";
// Import API endpoint URLs
import { API_ENDPOINTS } from "./api_endpoints";

// Import TypeScript types
import type { Service } from "../../types";

// API function to fetch all available services
export function getServices() {
  // GET request to services list endpoint
  return http.get<Service[]>(API_ENDPOINTS.services.list);
}

// API function to create a new service
export function createService(payload: Omit<Service, "id" | "user">) {
  // POST request to create service (id and user are auto-generated)
  return http.post(API_ENDPOINTS.services.list, payload);
}

// API function to update an existing service
export function updateService(payload: Pick<Service, "id" | "name" | "description" | "price">) {
  // POST request to update service details
  return http.post(API_ENDPOINTS.services.list, payload);
}

// API function to delete a service
export function deleteService(id: number) {
  // DELETE request to remove service by ID
  return http.delete(API_ENDPOINTS.services.list, { data: { id } });
}
