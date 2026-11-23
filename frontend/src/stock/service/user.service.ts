import { api } from "@/app/lib/http";
import type { ManagedRole, ManagedUser, ManagedUserPayload } from "@/stock/types/user";

const url = "/manager/users";

export const userService = {
  list: async () => (await api.get<ManagedUser[]>(url)).data,
  roles: async () => (await api.get<ManagedRole[]>(`${url}/roles`)).data,
  create: async (payload: ManagedUserPayload) => { await api.post(`${url}/create`, payload); },
  approve: async (id: number, role: ManagedRole) =>
    (await api.post<ManagedUser>(url + "/" + id + "/approve", { role })).data,
  resendOnboarding: async (id: number) => { await api.post(`${url}/${id}/refresh-onboarding`); },
  update: async (id: number, payload: ManagedUserPayload) => (await api.put<ManagedUser>(`${url}/${id}`, payload)).data,
  delete: async (id: number) => { await api.delete(`${url}/${id}`); },
};
