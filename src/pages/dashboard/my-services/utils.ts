import type { Service } from "../../../types";

export function filterMyServices(services: Service[], userId?: number) {
  return services.filter((service) => service.user === userId);
}
