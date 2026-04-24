import type { Service, User } from "../../../types";

export function filterServices(services: Service[], search: string) {
  return services.filter((service) =>
    service.name.toLowerCase().includes(search.toLowerCase())
  );
}

export function getServiceOwnerName(users: User[], userId: number) {
  return users.find((user) => user.id === userId)?.username || `User #${userId}`;
}
