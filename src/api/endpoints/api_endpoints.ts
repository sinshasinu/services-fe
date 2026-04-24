export const API_ENDPOINTS = {
  auth: {
    login: "/users/login/",
    register: "/users/",
    users: "/users/",
  },
  services: {
    list: "/services/",
  },
  requests: {
    list: "/requests/",
    my: "/requests/my/",
    owner: "/requests/service-owner/",
  },
} as const;
