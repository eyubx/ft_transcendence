import { useQuery } from "@tanstack/react-query";
import { getFriends } from "./api";
import { useAuthStore } from "./authStore";

export const useFriends = () => {
    const userId = useAuthStore(state => state.user?.id);
    return useQuery({
        queryKey: ["friends", userId],
        queryFn: getFriends,
        enabled: userId != null,
        refetchInterval: 30_000,
    });
};
