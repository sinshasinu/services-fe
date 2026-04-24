// Import HTTP utility for making API requests
import http from "../utils/http";
// Import API endpoint URLs
import { API_ENDPOINTS } from "./api_endpoints";

// Import TypeScript types
import type { ServiceRequest } from "../../types";

// API function to create a new service request
export function createRequest(payload: { service: number; message: string }) {
  // POST request to create request with service ID and message
  return http.post(API_ENDPOINTS.requests.list, payload);
}

// API function to cancel/delete a service request
export function cancelRequest(id: number) {
  // DELETE request to cancel request by ID
  return http.delete(API_ENDPOINTS.requests.list, { data: { id } });
}

// API function to update request status (pending/accepted/rejected)
export function updateRequestStatus(id: number, status: ServiceRequest["status"]) {
  // POST request to update status
  return http.post(API_ENDPOINTS.requests.list, { id, status });
}

// API function to get requests made by current user
export function getMyRequests() {
  // GET request for user's requests
  return http.get<ServiceRequest[]>(API_ENDPOINTS.requests.my);
}

// API function to get requests received for user's services
export function getServiceOwnerRequests() {
  // GET request for requests received by service owner
  return http.get<ServiceRequest[]>(API_ENDPOINTS.requests.owner);
}
