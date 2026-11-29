import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { useQuery } from "@tanstack/react-query";
import {
  ArrowRightLeft,
  ChevronDown,
  LoaderCircle,
  LockKeyhole,
  LogOut,
  Search,
  UserRound,
  X,
} from "lucide-react";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/app/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/app/components/ui/dropdown-menu";
import { Input } from "@/app/components/ui/input";
import { defaultRoute } from "@/app/guards/requireRole";
import { api } from "@/app/lib/http";
import { useAuthStore } from "./authStore";
import type { User } from "./types";

type Person = Pick<
  User,
  "id" | "firstName" | "lastName" | "username" | "avatar"
>;

function PersonAvatar({ person }: { person: Person }) {
  return (
    <Avatar className="size-10">
      <AvatarImage src={person.avatar} alt="" />
      <AvatarFallback>
        {person.firstName?.charAt(0)}
        {person.lastName?.charAt(0)}
      </AvatarFallback>
    </Avatar>
  );
}

function PeopleSearch() {
  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [open, setOpen] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const results = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const userId = useAuthStore((state) => state.user?.id);
  const term = query.trim();

  useEffect(() => {
    const timer = window.setTimeout(() => setDebouncedQuery(term), 350);
    return () => window.clearTimeout(timer);
  }, [term]);

  const {
    data = [],
    isPending,
    isError,
    refetch,
  } = useQuery({
    queryKey: ["people-search", userId, debouncedQuery],
    queryFn: async ({ signal }) => {
      const response = await api.get<Person[]>("/profile/search", {
        params: { q: debouncedQuery },
        signal,
      });
      return response.data;
    },
    enabled: open && !!term && term === debouncedQuery,
    retry: false,
  });
  const loading = term !== debouncedQuery || isPending;
  const showResults = open && !!term;

  return (
    <div
      className="relative order-last col-span-2 w-full max-w-lg justify-self-center sm:order-none sm:col-span-1"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          input.current?.focus();
          setOpen(false);
        }
      }}
    >
      <form
        role="search"
        onSubmit={(event) => {
          event.preventDefault();
          if (showResults && !loading && !isError && data[0]) {
            navigate(`/profile/${data[0].id}`);
            setOpen(false);
            setQuery("");
          }
        }}
      >
        <Search
          aria-hidden="true"
          className="pointer-events-none absolute top-3 left-3 size-4 text-muted-foreground"
        />
        <Input
          ref={input}
          type="search"
          aria-label="Search people by first name, last name or username"
          aria-controls={showResults ? "people-search-results" : undefined}
          placeholder="Search people…"
          maxLength={100}
          autoComplete="off"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={(event) => {
            if (event.key === "ArrowDown" && showResults) {
              event.preventDefault();
              results.current?.querySelector<HTMLAnchorElement>("a")?.focus();
            }
          }}
          className="h-10 rounded-full bg-muted/40 pr-9 pl-9 [&::-webkit-search-cancel-button]:appearance-none"
        />
        {query && (
          <button
            type="button"
            aria-label="Clear search"
            className="absolute top-1 right-1 flex size-8 items-center justify-center rounded-full text-muted-foreground hover:bg-muted"
            onClick={() => {
              setQuery("");
              input.current?.focus();
            }}
          >
            <X className="size-4" />
          </button>
        )}
      </form>
      {showResults && (
        <div
          ref={results}
          id="people-search-results"
          aria-label="People search results"
          className="absolute top-full z-50 mt-2 max-h-96 w-full min-w-60 overflow-y-auto rounded-xl border bg-popover p-2 text-popover-foreground shadow-lg"
        >
          <p className="px-3 py-2 text-xs text-muted-foreground">
            Search by first name, last name or username
          </p>
          {loading ? (
            <p
              role="status"
              className="flex items-center gap-2 p-3 text-sm text-muted-foreground"
            >
              <LoaderCircle className="size-4 animate-spin" />
              Searching…
            </p>
          ) : isError ? (
            <div role="alert" className="p-3 text-sm">
              Couldn’t search people.{" "}
              <button
                type="button"
                className="underline"
                onClick={() => void refetch()}
              >
                Try again
              </button>
            </div>
          ) : data.length === 0 ? (
            <p role="status" className="p-3 text-sm text-muted-foreground">
              No people found.
            </p>
          ) : (
            <ul>
              {data.map((person) => (
                <li key={person.id}>
                  <Link
                    to={`/profile/${person.id}`}
                    onClick={() => {
                      setOpen(false);
                      setQuery("");
                    }}
                    className="flex items-center gap-3 rounded-lg p-3 outline-none hover:bg-accent focus-visible:bg-accent"
                  >
                    <PersonAvatar person={person} />
                    <span className="min-w-0">
                      <span className="block truncate text-sm font-medium">
                        {person.firstName} {person.lastName}
                      </span>
                      <span className="block truncate text-xs text-muted-foreground">
                        @{person.username}
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}

export default function AccountNavbar() {
  const user = useAuthStore((state) => state.user);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const location = useLocation();

  if (!user || user.isPinLocked) return null;

  const runAction = async (action: "lock" | "logout") => {
    setBusy(true);
    setError("");
    try {
      await useAuthStore.getState()[action]();
    } catch {
      setError(
        `Couldn’t ${action === "lock" ? "lock your account" : "log out"}. Please try again.`,
      );
    } finally {
      setBusy(false);
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur">
      <nav
        aria-label="Account navigation"
        className="
          mx-auto
          grid
          max-w-7xl
          grid-cols-[minmax(0,1fr)_auto]
          items-center
          gap-x-3
          gap-y-2.5
          px-4
          py-2.5

          sm:grid-cols-[auto_minmax(0,1fr)_auto]
          sm:gap-x-8
          sm:px-6
          sm:py-3
        "
      >
        <Link
          to={defaultRoute(user.role)}
          aria-label="Ordex home"
          className="min-w-0 justify-self-start whitespace-nowrap text-[1.5rem] font-bold leading-6 tracking-tight text-stock-surface sm:text-[2.5rem] sm:leading-5"
        >
          Orde<span className="font-extralight text-stock-accent">x</span>{" "}
          <span className="text-[11px] font-light tracking-tight text-stock-accent sm:text-sm">
            Account Manager
          </span>
        </Link>

        <PeopleSearch key={`${user.id}:${location.pathname}`} />
        <DropdownMenu>
          <DropdownMenuTrigger
            disabled={busy}
            aria-label={`Account menu for ${user.username}`}
            className="flex shrink-0 cursor-pointer items-center gap-2 justify-self-end rounded-full p-1 outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50"
          >
            <PersonAvatar person={user} />
            <ChevronDown
              aria-hidden="true"
              className="hidden size-4 text-muted-foreground sm:block"
            />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-60">
            <div className="px-3 py-2">
              <p className="truncate text-sm font-semibold">
                {user.firstName} {user.lastName}
              </p>
              <p className="truncate text-xs text-muted-foreground">
                @{user.username}
              </p>
            </div>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              className="gap-3 px-3 py-2.5"
              onClick={() => navigate("/profile")}
            >
              <UserRound />
              Profile
            </DropdownMenuItem>
            <DropdownMenuItem
              disabled={!user.requiresPin}
              title={
                !user.requiresPin
                  ? "Enable a PIN in profile settings to lock your account"
                  : undefined
              }
              className="gap-3 px-3 py-2.5"
              onClick={() => void runAction("lock")}
            >
              <LockKeyhole />
              Lock
            </DropdownMenuItem>
            {!user.requiresPin && (
              <p className="px-3 pb-2 text-xs text-muted-foreground">
                Enable a PIN in profile settings to lock.
              </p>
            )}
            <DropdownMenuItem
              className="gap-3 px-3 py-2.5"
              onClick={() => navigate("/accounts/switch")}
            >
              <ArrowRightLeft />
              Switch account
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              variant="destructive"
              className="gap-3 px-3 py-2.5"
              onClick={() => void runAction("logout")}
            >
              <LogOut />
              Logout
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </nav>
      {error && (
        <p
          role="alert"
          className="mx-auto max-w-7xl px-4 pb-3 text-[12px] leading-[18px] text-destructive sm:text-sm"
        >
          {error}
        </p>
      )}
    </header>
  );
}
