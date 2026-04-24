import type { Service, User } from "../../../types";

export function getServiceName(services: Service[], id: number) {
  return services.find((service) => service.id === id)?.name || `Service #${id}`;
}

export function getUsername(users: User[], id: number) {
  return users.find((user) => user.id === id)?.username || `User #${id}`;
}
