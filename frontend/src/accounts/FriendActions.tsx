import { toast } from "@/app/components/ui/toast";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { isAxiosError } from "axios";
import { Button } from "@/app/components/ui/button";
import { acceptFriend, removeFriend, requestFriend } from "./api";
import { useAuthStore } from "./authStore";
import type { ApiError, FriendResponse } from "./types";

const FriendActions = ({ user }: { user: FriendResponse }) => {
    const userId = useAuthStore(state => state.user?.id);
    const queryClient = useQueryClient();
    const { mutate, isPending, error } = useMutation({
        mutationFn: (action: "request" | "accept" | "remove") => {
            if (action === "request") return requestFriend(user.id);
            if (action === "accept") return acceptFriend(user.id);
            return removeFriend(user.id);
        },
        onSuccess: (_, action) => {
            const title = action === "request" ? "Friend request sent"
                : action === "accept" ? "Friend request accepted"
                : user.status === "SENT" ? "Friend request cancelled"
                : user.status === "RECEIVED" ? "Friend request declined"
                : "Friend removed";
            toast.add({ title, type: "success" });
            return queryClient.invalidateQueries({ queryKey: ["friends", userId] });
        },
        onError: () => { void queryClient.invalidateQueries({ queryKey: ["friends", userId] }); },
    });
    const message = isAxiosError<ApiError>(error)
        ? error.response?.data?.error || error.response?.data?.message || "Unable to update friendship. Try again."
        : error?.message;

    return (
        <div className="flex flex-col items-start gap-2 sm:items-end">
            <div className="flex flex-wrap gap-2" aria-label={`Friend actions for ${user.username}`}>
                {user.status === "NONE" && <Button disabled={isPending} onClick={() => mutate("request")}>Add friend</Button>}
                {user.status === "SENT" && <Button variant="outline" disabled={isPending} onClick={() => mutate("remove")}>Cancel request</Button>}
                {user.status === "RECEIVED" && <>
                    <Button disabled={isPending} onClick={() => mutate("accept")}>Accept</Button>
                    <Button variant="outline" disabled={isPending} onClick={() => mutate("remove")}>Decline</Button>
                </>}
                {user.status === "ACCEPTED" && <Button variant="outline" disabled={isPending} onClick={() => mutate("remove")}>Remove friend</Button>}
            </div>
            {isPending && <p role="status" className="text-sm text-muted-foreground">Updating...</p>}
            {message && <p role="alert" className="text-sm text-destructive">{message}</p>}
        </div>
    );
};

export default FriendActions;
