
import {
  Navigate,
  Outlet,
  useMatch,
  useNavigate,
  useOutletContext,
  useParams,
} from "react-router";

import type { ApiError, ProfileResponse } from "./types";

import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

import { api } from "@/app/lib/http";
import { useAuthStore } from "./authStore";

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/app/components/ui/avatar";

import { Button } from "@/app/components/ui/button";

import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/app/components/ui/tabs";

import {
  Camera,
  CogIcon,
  Info,
  LoaderCircle,
  UsersRound,
} from "lucide-react";

import {
  useRef,
  type ElementType,
  type ReactNode,
} from "react";

import { isAxiosError } from "axios";

import { uploadAvatar } from "./api";
import ChangePasswordForm from "./forms/ChangePasswordForm";
import ChangePinForm from "./forms/ChangePinForm";
import UpdateProfileForm from "./forms/UpdateProfileForm";
import FriendActions from "./FriendActions";
import { useFriends } from "./useFriends";

type Tab = {
  key: string;
  to: string;
  name: string;
  icon: ElementType;
  ownOnly?: boolean;
};

const ALL_TABS: Tab[] = [
  {
    key: "infos",
    to: "/profile",
    name: "Infos",
    icon: Info,
  },
  {
    key: "friends",
    to: "/profile/friends",
    name: "Friends",
    icon: UsersRound,
    ownOnly: true,
  },
  {
    key: "settings",
    to: "/profile/settings",
    name: "Settings",
    icon: CogIcon,
    ownOnly: true,
  },
];

const CARD_CLASS = "rounded-md border border-[#E5E7EB] bg-white";

const PAGE_SHELL =
  "flex-1 bg-[#F8FAFC]";

const PAGE_CONTAINER =
  "mx-auto flex w-full max-w-5xl flex-col gap-4 px-4 py-5 sm:gap-5 sm:px-6 sm:py-6 lg:px-8 lg:py-8";

function Panel({
  title,
  description,
  action,
  children,
}: {
  title: string;
  description?: string;
  action?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section className={CARD_CLASS}>
      <header className="flex flex-col gap-2 border-b border-[#F1F2F4] px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-5">
        <div className="min-w-0">
          <h2 className="text-[13px] font-semibold leading-5 text-[#1D1D1F]">
            {title}
          </h2>

          {description && (
            <p className="mt-1 text-[11px] leading-4 text-[#6E6E73]">
              {description}
            </p>
          )}
        </div>

        {action && (
          <div className="shrink-0">
            {action}
          </div>
        )}
      </header>

      <div className="px-4 py-4 sm:px-5">
        {children}
      </div>
    </section>
  );
}

const OnlineStatus = ({
  isOnline,
}: {
  isOnline: boolean;
}) => {
  return (
    <span className="inline-flex items-center gap-2 rounded-md border border-[#E5E7EB] bg-white px-2.5 py-1 text-[11px] font-medium text-[#6E6E73]">
      <span
        aria-hidden="true"
        className={`size-1.5 shrink-0 rounded-full ${
          isOnline ? "bg-emerald-500" : "bg-[#C7C7CC]"
        }`}
      />

      {isOnline ? "Online" : "Offline"}
    </span>
  );
};

const ProfileLayout = () => {
  const { id } = useParams();

  const authUser = useAuthStore(
    (state) => state.user
  );

  const navigate = useNavigate();

  const friendsMatch = useMatch("/profile/friends");
  const settingsMatch = useMatch("/profile/settings");

  const activeTab = friendsMatch
    ? "friends"
    : settingsMatch
      ? "settings"
      : "infos";

  const url = id ? `/profile/${id}` : "/profile";

  const {
    data,
    isLoading,
    isError,
  } = useQuery<ProfileResponse>({
    queryKey: ["profile", id ?? authUser?.id],
    refetchInterval: 30_000,
    queryFn: async () => {
      const res = await api.get<ProfileResponse>(url);
      return res.data;
    },
  });

  if (isLoading) {
    return (
      <div className={PAGE_SHELL}>
        <div className={PAGE_CONTAINER}>
          <div className={`${CARD_CLASS} p-5 sm:p-6`}>
            <p
              role="status"
              className="flex items-center gap-2 text-[12px] leading-[18px] text-[#6E6E73]"
            >
              <LoaderCircle className="size-4 animate-spin" />
              Loading profile…
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (isError && !data) {
    return <Navigate to="/errorpage" />;
  }

  if (!data || !authUser) {
    return (
      <div className={PAGE_SHELL}>
        <div className={PAGE_CONTAINER}>
          <div className={`${CARD_CLASS} p-5 sm:p-6`}>
            <p className="text-[12px] leading-[18px] text-[#6E6E73]">
              User not found.
            </p>
          </div>
        </div>
      </div>
    );
  }

  const isOwnProfile = data.id === authUser.id;

  const tabs = ALL_TABS.filter(
    (tab) => !tab.ownOnly || isOwnProfile
  );

  return (
    <div className={PAGE_SHELL}>
      <div className={PAGE_CONTAINER}>
        <Tabs
          value={activeTab}
          onValueChange={(value) => {
            const tab = tabs.find(
              (tab) => tab.key === value
            );

            if (tab) {
              navigate(
                tab.key === "infos" && id
                  ? `/profile/${id}`
                  : tab.to
              );
            }
          }}
          className="gap-4 sm:gap-5"
        >
          <div className={`${CARD_CLASS} overflow-hidden`}>
            <ProfileHeader
              key={data.id}
              user={data}
              isOwnProfile={isOwnProfile}
            />

            <TabsList
              aria-label="Profile tabs"
              className="
                flex h-auto w-full justify-start gap-1
                rounded-none border-t border-[#F1F2F4]
                bg-[#FAFAFB] p-2 sm:px-4
              "
            >
              {tabs.map(({ key, name, icon: Icon }) => (
                <TabsTrigger
                  key={key}
                  value={key}
                  className="
                    relative flex min-h-10 flex-1
                    items-center justify-center gap-2
                    rounded-md px-3 py-2
                    text-xs font-medium text-[#6E6E73]
                    transition-all duration-200
                    hover:bg-white hover:text-[#1D1D1F]
                    data-[state=active]:bg-white
                    data-[state=active]:text-[#F54E1E]
                    data-[state=active]:shadow-sm
                    after:absolute after:bottom-0
                    after:left-3 after:right-3
                    after:h-0.5 after:rounded-full
                    after:bg-transparent after:content-['']
                    data-[state=active]:after:bg-[#F54E1E]
                    sm:flex-none sm:px-6
                    sm:text-[13px]
                  "
                >
                  <Icon className="size-4 shrink-0" />
                  {name}
                </TabsTrigger>
              ))}
            </TabsList>
          </div>

          {tabs.map((tab) => (
            <TabsContent
              key={tab.key}
              value={tab.key}
              className="mt-0 outline-none"
            >
              {activeTab === tab.key && (
                <Outlet context={data} />
              )}
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </div>
  );
};

const ProfileHeader = ({
  user,
  isOwnProfile,
}: {
  user: ProfileResponse;
  isOwnProfile: boolean;
}) => {
  const fileInput = useRef<HTMLInputElement>(null);

  const queryClient = useQueryClient();

  const {
    mutate,
    isPending,
    isSuccess,
    error,
  } = useMutation<ProfileResponse, Error, File>({
    mutationKey: ["uploadAvatar", user.id],
    mutationFn: uploadAvatar,

    onSuccess: (data) => {
      queryClient.setQueriesData<ProfileResponse>(
        { queryKey: ["profile"] },
        (profile) =>
          profile?.id === data.id ? data : profile
      );

      useAuthStore.setState((state) => ({
        user:
          state.user?.id === data.id
            ? {
                ...state.user,
                avatar: data.avatar,
              }
            : state.user,

        accounts: state.accounts.map((account) =>
          account.id === data.id
            ? {
                ...account,
                avatar: data.avatar,
              }
            : account
        ),
      }));
    },
  });

  const uploadError = isAxiosError<ApiError>(error)
    ? error.response?.data?.error ||
      error.response?.data?.message ||
      "Unable to upload your avatar. Try again."
    : error?.message;

  return (
    <header className="overflow-hidden">
      <div className="relative h-28 overflow-hidden bg-gradient-to-r from-[#111111] via-[#262626] to-[#7C2D12] sm:h-36">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_85%_20%,rgba(245,78,30,0.25),transparent_35%)]" />

        <div className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-[#F54E1E]/60 to-transparent" />
      </div>

      <div className="relative flex flex-col gap-4 px-4 pb-5 sm:px-6 sm:pb-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between sm:gap-6">
          <div className="flex min-w-0 flex-col gap-3 sm:flex-row sm:items-end sm:gap-5">
            <div className="relative -mt-14 size-24 shrink-0 sm:-mt-16 sm:size-28">
              <Avatar className="size-full border-4 border-white bg-white shadow-md">
                <AvatarImage
                  src={user.avatar}
                  alt={`${user.firstName} ${user.lastName}`}
                  className="object-cover"
                />

                <AvatarFallback className="bg-[#F5F5F7] text-2xl font-semibold text-[#1D1D1F]">
                  {user.firstName.charAt(0)}
                  {user.lastName.charAt(0)}
                </AvatarFallback>
              </Avatar>

              {isOwnProfile && (
                <>
                  <input
                    ref={fileInput}
                    type="file"
                    accept=".jpg,.jpeg,.png,.webp"
                    aria-label="Choose a new avatar"
                    className="hidden"
                    disabled={isPending}
                    onChange={(event) => {
                      const file =
                        event.currentTarget.files?.[0];

                      event.currentTarget.value = "";

                      if (file) mutate(file);
                    }}
                  />

                  <Button
                    type="button"
                    size="icon"
                    variant="outline"
                    className="
                      absolute -bottom-1 -right-1
                      size-9 rounded-full
                      border-[#E5E7EB] bg-white p-0
                      text-[#1D1D1F] shadow-md
                      transition-all
                      hover:border-[#F54E1E]/30
                      hover:bg-[#FFF5F1]
                      hover:text-[#F54E1E]
                      sm:size-10
                    "
                    aria-label={
                      isPending
                        ? "Uploading avatar"
                        : "Change avatar"
                    }
                    title="Change avatar"
                    disabled={isPending}
                    onClick={() => fileInput.current?.click()}
                  >
                    {isPending ? (
                      <LoaderCircle className="size-4 animate-spin" />
                    ) : (
                      <Camera className="size-4" />
                    )}
                  </Button>
                </>
              )}
            </div>

            <div className="min-w-0 sm:pb-1">
              <h1 className="break-words text-lg font-bold uppercase leading-6 tracking-[-0.02em] text-[#1D1D1F] sm:text-xl">
                {user.firstName} {user.lastName}
              </h1>

              <p className="mt-1 truncate text-[12px] font-medium text-[#6E6E73] sm:text-[13px]">
                @{user.username}
              </p>

              <div className="mt-3 flex flex-wrap items-center gap-2">
                <span className="rounded-md border border-[#F54E1E]/15 bg-[#F54E1E]/5 px-2.5 py-1 text-[11px] font-semibold text-[#F54E1E]">
                  {user.role.charAt(0) +
                    user.role.slice(1).toLowerCase()}
                </span>

                <OnlineStatus isOnline={user.isOnline} />
              </div>
            </div>
          </div>

          {!isOwnProfile && (
            <div className="w-full shrink-0 sm:w-auto sm:pb-1 [&_button]:h-9 [&_button]:rounded-md [&_button]:px-4 [&_button]:text-xs">
              <ProfileFriendActions
                key={user.id}
                userId={user.id}
              />
            </div>
          )}
        </div>

        {isOwnProfile &&
          (uploadError || isPending || isSuccess) && (
            <div>
              {uploadError && (
                <p
                  role="alert"
                  className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700"
                >
                  {uploadError}
                </p>
              )}

              {!uploadError && isPending && (
                <p
                  role="status"
                  className="text-xs text-[#6E6E73]"
                >
                  Uploading avatar…
                </p>
              )}

              {!uploadError && !isPending && isSuccess && (
                <p
                  role="status"
                  className="text-xs text-emerald-700"
                >
                  Avatar updated successfully.
                </p>
              )}
            </div>
          )}
      </div>
    </header>
  );
};

const Profile = () => {
  const user = useOutletContext<ProfileResponse>();

  const fields = [
    {
      label: "First name",
      value: user.firstName,
    },
    {
      label: "Last name",
      value: user.lastName,
    },
    {
      label: "Username",
      value: `@${user.username}`,
    },
    {
      label: "Role",
      value:
        user.role.charAt(0) +
        user.role.slice(1).toLowerCase(),
    },
  ];

  return (
    <Panel
      title="Infos"
      description="Basic account details for this profile."
    >
      <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {fields.map((field) => (
          <div
            key={field.label}
            className="min-w-0 rounded-md border border-[#F1F2F4] bg-[#FAFAFB] px-3 py-3"
          >
            <dt className="text-[10px] font-medium uppercase leading-4 tracking-wider text-[#6E6E73]">
              {field.label}
            </dt>

            <dd className="mt-1 truncate text-[13px] font-medium leading-5 text-[#1D1D1F]">
              {field.value}
            </dd>
          </div>
        ))}
      </dl>
    </Panel>
  );
};

const ProfileFriendActions = ({
  userId,
}: {
  userId: number;
}) => {
  const {
    data,
    isPending,
    isError,
    refetch,
  } = useFriends();

  if (isPending) {
    return (
      <p
        role="status"
        className="text-[11px] leading-4 text-[#6E6E73]"
      >
        Loading friendship…
      </p>
    );
  }

  if (isError) {
    return (
      <div role="alert" className="flex flex-col gap-2">
        <p className="text-[11px] leading-4 text-red-700">
          Unable to load friendship.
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
  }

  const friend = data.find(
    (user) => user.id === userId
  );

  return friend ? (
    <FriendActions user={friend} />
  ) : (
    <p className="text-[11px] leading-4 text-[#6E6E73]">
      This user is not available.
    </p>
  );
};

const Settings = () => {
  return (
    <div className="space-y-4 sm:space-y-5">
      <section
        aria-labelledby="profile-information-title"
        className={CARD_CLASS}
      >
        <header className="border-b border-[#F1F2F4] px-4 py-4 sm:px-5">
          <h2
            id="profile-information-title"
            className="text-[13px] font-semibold leading-5 text-[#1D1D1F]"
          >
            Profile information
          </h2>

          <p className="mt-1 text-[11px] leading-4 text-[#6E6E73]">
            Update your personal information associated with your account.
          </p>
        </header>

        <div className="px-4 py-4 sm:px-5">
          <UpdateProfileForm />
        </div>
      </section>

      <section
        aria-labelledby="change-password-title"
        className={CARD_CLASS}
      >
        <header className="border-b border-[#F1F2F4] px-4 py-4 sm:px-5">
          <h2
            id="change-password-title"
            className="text-[13px] font-semibold leading-5 text-[#1D1D1F]"
          >
            Change password
          </h2>

          <p className="mt-1 text-[11px] leading-4 text-[#6E6E73]">
            Update your password associated with your account.
          </p>
        </header>

        <div className="px-4 py-4 sm:px-5">
          <ChangePasswordForm />
        </div>
      </section>

      <section
        aria-labelledby="change-pin-title"
        className={CARD_CLASS}
      >
        <header className="border-b border-[#F1F2F4] px-4 py-4 sm:px-5">
          <h2
            id="change-pin-title"
            className="text-[13px] font-semibold leading-5 text-[#1D1D1F]"
          >
            Change PIN
          </h2>

          <p className="mt-1 text-[11px] leading-4 text-[#6E6E73]">
            Use a 4-digit PIN to unlock your account.
          </p>
        </header>

        <div className="px-4 py-4 sm:px-5">
          <ChangePinForm />
        </div>
      </section>
    </div>
  );
};

export { Profile, Settings };
export default ProfileLayout;
