import { Link } from "react-router";
import { Avatar, AvatarFallback, AvatarImage } from "@/app/components/ui/avatar";
import { Button } from "@/app/components/ui/button";
import FriendActions from "./FriendActions";
import { useFriends } from "./useFriends";
import type { FriendResponse } from "./types";

const groups: { title: string; statuses: FriendResponse["status"][]; empty: string }[] = [
    { title: "Incoming requests", statuses: ["RECEIVED"], empty: "No incoming requests." },
    { title: "Friends", statuses: ["ACCEPTED"], empty: "No friends yet." },
];

const Friends = () => {
    const { data, isPending, isError, refetch } = useFriends();

    if (isPending) return <p role="status">Loading friends...</p>;
    if (isError) return (
        <div role="alert" className="flex items-center gap-3">
            <p>Unable to load friends.</p>
            <Button variant="outline" onClick={() => void refetch()}>Try again</Button>
        </div>
    );

    return (
        <div className="space-y-6">
            {groups.map(group => {
                const people = data.filter(user => group.statuses.includes(user.status));
                if (group.statuses.includes("RECEIVED") && people.length === 0) return null;
                return (
                    <section key={group.title} className="rounded-xl border bg-card p-6 text-card-foreground">
                        <h2 className="text-lg font-semibold">{group.title} ({people.length})</h2>
                        {people.length === 0 ? <p className="mt-3 text-muted-foreground">{group.empty}</p> : (
                            <ul className="mt-3 divide-y">
                                {people.map(user => (
                                    <li key={user.id} className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between">
                                        <Link to={`/profile/${user.id}`} className="flex min-w-0 items-center gap-3">
                                            <Avatar className="size-12 shrink-0">
                                                <AvatarImage src={user.avatar} alt={`${user.firstName} ${user.lastName}`} />
                                                <AvatarFallback>{user.firstName?.charAt(0)}{user.lastName?.charAt(0)}</AvatarFallback>
                                            </Avatar>
                                            <div className="min-w-0">
                                                <p className="truncate font-medium">{user.firstName} {user.lastName}</p>
                                                <p className="truncate text-sm text-muted-foreground">@{user.username}</p>
                                            </div>
                                        </Link>
                                        <FriendActions user={user} />
                                    </li>
                                ))}
                            </ul>
                        )}
                    </section>
                );
            })}
        </div>
    );
};

export default Friends;
