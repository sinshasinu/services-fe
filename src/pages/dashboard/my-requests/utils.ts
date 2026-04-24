import type { Service } from "../../../types";

export function getServiceName(services: Service[], serviceId: number) {
  return services.find((service) => service.id === serviceId)?.name || `Service #${serviceId}`;
}
