import { queryOptions } from "@tanstack/react-query";
import { userService } from "@/stock/service/user.service";

export const managedUsersKey = ["stock", "users"] as const;
export const managedUsersQuery = queryOptions({ queryKey: managedUsersKey, queryFn: userService.list });
export const managedRolesQuery = queryOptions({ queryKey: ["stock", "roles"], queryFn: userService.roles, staleTime: Infinity });
