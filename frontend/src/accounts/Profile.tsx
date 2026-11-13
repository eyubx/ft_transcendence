import { Outlet, useParams, Navigate, useMatch, useNavigate, useOutletContext } from "react-router";
import { type ApiError, type ProfileResponse } from "./types";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "@/app/lib/http";
import { useAuthStore } from "./authStore";
import { Avatar, AvatarFallback, AvatarImage } from "@/app/components/ui/avatar";
import { Button } from "@/app/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/app/components/ui/tabs";
import { Camera, CogIcon, Info, LoaderCircle, UsersRound } from "lucide-react";
import { useRef, type ElementType } from "react";
import { isAxiosError } from "axios";
import { uploadAvatar } from "./api";
import ChangePasswordForm from "./forms/ChangePasswordForm";
import ChangePinForm from "./forms/ChangePinForm";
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
    { key: 'infos', to: '/profile', name: 'Infos', icon: Info },
    { key: 'friends', to: '/profile/friends', name: 'Friends', icon: UsersRound, ownOnly: true },
    { key: 'settings', to: '/profile/settings', name: 'Settings', icon: CogIcon, ownOnly: true }
];

const OnlineStatus = ({ isOnline }: { isOnline: boolean }) => {
    return (
        <span className="inline-flex items-center gap-1.5 text-sm text-muted-foreground">
            <span aria-hidden="true" className={`size-2 rounded-full ${isOnline ? 'bg-emerald-500' : 'bg-muted-foreground/50'}`} />
            {isOnline ? 'Online' : 'Offline'}
        </span>
    )
}

const ProfileLayout = () => {
    const { id } = useParams();
    const authUser = useAuthStore(state => state.user);
    const navigate = useNavigate();
    const friendsMatch = useMatch('/profile/friends');
    const settingsMatch = useMatch('/profile/settings');
    const activeTab = friendsMatch ? 'friends' : settingsMatch ? 'settings' : 'infos';

    const url = id ? `/profile/${id}` : "/profile";

    const { data, isLoading, isError } = useQuery<ProfileResponse>({
        queryKey: ["profile", id ?? authUser?.id],
        refetchInterval: 30_000,
        queryFn: async () => {
            const res = await api.get<ProfileResponse>(url);
            return res.data;
        }
    });

    if (isLoading) return <div>Loading...</div>;
    if (isError && !data) return <Navigate to={"/errorpage"} />;
    if (!data || !authUser) return <div>User not found</div>;

    const isOwnProfile = data.id === authUser.id;
    const tabs = ALL_TABS.filter(tab => !tab.ownOnly || isOwnProfile);

    return (
        <div className="container mx-auto px-4 py-6">
            <Tabs
                value={activeTab}
                onValueChange={(value) => {
                    const tab = tabs.find(tab => tab.key === value);
                    if (tab) navigate(tab.key === 'infos' && id ? `/profile/${id}` : tab.to);
                }}
                className="gap-6"
            >
                <div className="overflow-hidden rounded-xl border bg-card text-card-foreground">
                    <Header key={data.id} user={data} isOwnProfile={isOwnProfile} />
                    <TabsList variant="line" aria-label="Profile tabs" className="mx-4 h-auto w-auto gap-1 px-0 py-1 group-data-horizontal/tabs:h-auto sm:mx-6">
                        {tabs.map(({ key, name, icon: Icon }) => (
                            <TabsTrigger key={key} value={key} className="h-auto min-h-14 cursor-pointer flex-col gap-2 px-2 py-3 text-base sm:flex-row sm:px-6">
                                <Icon className="size-5" />
                                {name}
                            </TabsTrigger>
                        ))}
                    </TabsList>
                </div>
                {tabs.map(tab => (
                    <TabsContent key={tab.key} value={tab.key}>
                        {activeTab === tab.key && <Outlet context={data} />}
                    </TabsContent>
                ))}
            </Tabs>
        </div>
    )
}

const Header = ({ user, isOwnProfile }: { user: ProfileResponse, isOwnProfile: boolean }) => {
    const fileInput = useRef<HTMLInputElement>(null);
    const queryClient = useQueryClient();
    const { mutate, isPending, isSuccess, error } = useMutation<ProfileResponse, Error, File>({
        mutationKey: ["uploadAvatar", user.id],
        mutationFn: uploadAvatar,
        onSuccess: (data) => {
            queryClient.setQueriesData<ProfileResponse>({ queryKey: ["profile"] }, (profile) => (
                profile?.id === data.id ? data : profile
            ));
            useAuthStore.setState(state => ({
                user: state.user?.id === data.id ? { ...state.user, avatar: data.avatar } : state.user,
                accounts: state.accounts.map(account => account.id === data.id ? { ...account, avatar: data.avatar } : account)
            }));
        }
    });
    const uploadError = isAxiosError<ApiError>(error)
        ? error.response?.data?.error || error.response?.data?.message || "Unable to upload your avatar. Try again."
        : error?.message;

    return (
        <header>
            <div className="h-24 bg-muted sm:h-32" />
            <div className="flex flex-col gap-4 px-4 pb-6 sm:flex-row sm:items-end sm:px-6">
                <div className="relative -mt-12 size-24 shrink-0 sm:size-48">
                    <Avatar className="size-full ring-4 ring-card">
                        <AvatarImage src={user.avatar} alt={`${user.firstName} ${user.lastName}`} />
                        <AvatarFallback>{user.firstName.charAt(0)}{user.lastName.charAt(0)}</AvatarFallback>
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
                                    const file = event.currentTarget.files?.[0];
                                    event.currentTarget.value = "";
                                    if (file) mutate(file);
                                }}
                            />
                            <Button
                                type="button"
                                size="icon"
                                variant="outline"
                                className="absolute top-0 right-0 size-12 rounded-full p-0 shadow-sm"
                                aria-label={isPending ? "Uploading avatar" : "Change avatar"}
                                title="Change avatar"
                                disabled={isPending}
                                onClick={() => fileInput.current?.click()}
                            >
                                {isPending ? <LoaderCircle className="size-5 animate-spin" /> : <Camera className="size-5" />}
                            </Button>
                        </>
                    )}
                </div>
                <div>
                    <h1 className="text-xl font-bold uppercase">{user.firstName} {user.lastName}</h1>
                    <p className="text-muted-foreground">@{user.username}</p>
                    <div className="mt-2 flex flex-wrap items-center gap-3">
                        <span className="rounded-md bg-muted px-2 py-0.5 text-sm font-medium">
                            {user.role.charAt(0) + user.role.slice(1).toLowerCase()}
                        </span>
                        <OnlineStatus isOnline={user.isOnline} />
                    </div>
                </div>
                {!isOwnProfile && <div className="sm:ml-auto"><ProfileFriendActions key={user.id} userId={user.id} /></div>}
            </div>
            {isOwnProfile && (
                <div className="px-4 sm:px-6">
                    {uploadError && <p role="alert" className="mb-4 text-sm text-destructive">{uploadError}</p>}
                    {isPending && <p role="status" className="mb-4 text-sm text-muted-foreground">Uploading avatar...</p>}
                    {isSuccess && <p role="status" className="mb-4 text-sm text-muted-foreground">Avatar updated successfully.</p>}
                </div>
            )}
        </header>
    )
}

const Profile = () => {
    const user = useOutletContext<ProfileResponse>();

    return (
        <div className="rounded-xl border bg-card p-6 text-card-foreground">
            <h2 className="mb-4 text-lg font-semibold">Infos</h2>
            <dl className="grid gap-4 sm:grid-cols-2">
                <div>
                    <dt className="text-muted-foreground">First name</dt>
                    <dd className="font-medium">{user.firstName}</dd>
                </div>
                <div>
                    <dt className="text-muted-foreground">Last name</dt>
                    <dd className="font-medium">{user.lastName}</dd>
                </div>
                <div>
                    <dt className="text-muted-foreground">Username</dt>
                    <dd className="font-medium">@{user.username}</dd>
                </div>
            </dl>
        </div>
    )
}

const ProfileFriendActions = ({ userId }: { userId: number }) => {
    const { data, isPending, isError, refetch } = useFriends();
    if (isPending) return <p role="status" className="text-sm text-muted-foreground">Loading friendship...</p>;
    if (isError) return (
        <div role="alert" className="flex flex-col gap-2">
            <p className="text-sm text-destructive">Unable to load friendship.</p>
            <Button variant="outline" onClick={() => void refetch()}>Try again</Button>
        </div>
    );
    const user = data.find(user => user.id === userId);
    return (
        user ? <FriendActions user={user} /> : <p className="text-sm text-muted-foreground">This user is not available.</p>
    );
};

const Settings = () => {
    return (
        <div className="divide-y">
            <section aria-labelledby="profile-information-title" className="grid max-w-7xl grid-cols-1 gap-x-8 gap-y-10 px-4 py-16 sm:px-6 md:grid-cols-3 lg:px-8">
                <div>
                    <h2 id="profile-information-title" className="text-base/7 font-semibold">Profile information</h2>
                    <p className="mt-1 text-sm/6 text-muted-foreground">Update your personal information associated with your account.</p>
                </div>
                <p className="text-sm/6 text-muted-foreground md:col-span-2">Profile information editing here.</p>
            </section>
            <section aria-labelledby="change-password-title" className="grid max-w-7xl grid-cols-1 gap-x-8 gap-y-10 px-4 py-16 sm:px-6 md:grid-cols-3 lg:px-8">
                <div>
                    <h2 id="change-password-title" className="text-base/7 font-semibold">Change password</h2>
                    <p className="mt-1 text-sm/6 text-muted-foreground">Update your password associated with your account.</p>
                </div>
                <ChangePasswordForm />
            </section>
            <section aria-labelledby="change-pin-title" className="grid max-w-7xl grid-cols-1 gap-x-8 gap-y-10 px-4 py-16 sm:px-6 md:grid-cols-3 lg:px-8">
                <div>
                    <h2 id="change-pin-title" className="text-base/7 font-semibold">Change PIN</h2>
                    <p className="mt-1 text-sm/6 text-muted-foreground">Use a 4-digit PIN to unlock your account.</p>
                </div>
                <ChangePinForm />
            </section>
        </div>
    )
}

export { Profile, Settings };
export default ProfileLayout;
