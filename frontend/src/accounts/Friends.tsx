import { Link } from "react-router";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/app/components/ui/avatar";
import { Button } from "@/app/components/ui/button";
import FriendActions from "./FriendActions";
import { useFriends } from "./useFriends";
import type { FriendResponse } from "./types";

const groups: {
  title: string;
  statuses: FriendResponse["status"][];
  empty: string;
}[] = [
  {
    title: "Incoming requests",
    statuses: ["RECEIVED"],
    empty: "No incoming requests.",
  },
  { title: "Friends", statuses: ["ACCEPTED"], empty: "No friends yet." },
];

const Friends = () => {
  const { data, isPending, isError, refetch } = useFriends();

  if (isPending)
    return (
      <p role="status" className="text-[12px] leading-[18px] text-[#6E6E73]">
        Loading friends…
      </p>
    );
  if (isError)
    return (
      <div
        role="alert"
        className="flex flex-col items-start gap-3 rounded-md border border-[#E5E7EB] bg-white p-4 sm:flex-row sm:items-center"
      >
        <p className="text-[12px] leading-[18px] text-red-700">
          Unable to load friends.
        </p>
        <Button
          variant="outline"
          size="sm"
          className="rounded-md"
          onClick={() => void refetch()}
        >
          Try again
        </Button>
      </div>
    );

  return (
    <div className="space-y-4 sm:space-y-5">
      {groups.map((group) => {
        const people = data.filter((user) =>
          group.statuses.includes(user.status),
        );
        if (group.statuses.includes("RECEIVED") && people.length === 0)
          return null;
        return (
          <section
            key={group.title}
            className="rounded-md border border-[#E5E7EB] bg-white"
          >
            <header className="border-b border-[#F1F2F4] px-4 py-4 sm:px-5">
              <h2 className="text-[13px] font-semibold leading-5 text-[#1D1D1F]">
                {group.title}{" "}
                <span className="font-normal tabular-nums text-[#6E6E73]">
                  ({people.length})
                </span>
              </h2>
            </header>
            {people.length === 0 ? (
              <p className="px-4 py-4 text-[12px] leading-[18px] text-[#6E6E73] sm:px-5">
                {group.empty}
              </p>
            ) : (
              <ul className="divide-y divide-[#F1F2F4]">
                {people.map((user) => (
                  <li
                    key={user.id}
                    className="flex flex-col gap-3 px-4 py-3.5 transition-colors hover:bg-[#FAFAFB] sm:flex-row sm:items-center sm:justify-between sm:px-5"
                  >
                    <Link
                      to={`/profile/${user.id}`}
                      className="flex min-w-0 items-center gap-3"
                    >
                      <Avatar className="size-12 shrink-0">
                        <AvatarImage
                          src={user.avatar}
                          alt={`${user.firstName} ${user.lastName}`}
                        />
                        <AvatarFallback>
                          {user.firstName?.charAt(0)}
                          {user.lastName?.charAt(0)}
                        </AvatarFallback>
                      </Avatar>
                      <div className="min-w-0">
                        <p className="truncate text-[13px] font-medium leading-5 text-[#1D1D1F]">
                          {user.firstName} {user.lastName}
                        </p>
                        <p className="truncate text-[11px] leading-4 text-[#6E6E73]">
                          @{user.username}
                        </p>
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
