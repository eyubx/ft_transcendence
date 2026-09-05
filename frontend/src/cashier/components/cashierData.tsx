import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/app/components/ui/avatar";
import { Popover, PopoverContent, PopoverTrigger } from "@/app/components/ui/popover";
import NotificationBox from "@/cashier/components/notificationBox";

// export function usersLoader()
// {
//     const response = fetch('http://localhost:3000/api/users');
//     if (!response.ok)
//     {
//         throw new Error('Failed to fetch users');
//     }
//     return response.json(); // await response.json();
// }

const handleRefresh = () => {
  window.location.reload();
};
export function ButtonsHeader() {
  return (
    <>
      <button
        onClick={handleRefresh}
        type="button"
        aria-label="Refresh terminal"
        title="Refresh terminal"
        className="flex size-10 shrink-0 items-center justify-center rounded-full border border-[#561B0B] bg-transparent transition-colors active:bg-[#c43d18c0] sm:size-12 lg:size-14"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="22"
          height="22"
          viewBox="0 0 22 22"
          fill="none"
        >
          <path
            d="M20.1666 11C20.1666 16.06 16.0599 20.1667 10.9999 20.1667C5.93992 20.1667 2.85075 15.07 2.85075 15.07M2.85075 19.6533V15.07H6.99409M1.83325 11C1.83325 5.94 5.90325 1.83334 10.9999 1.83334C17.1141 1.83334 20.1666 6.93 20.1666 6.93M16.0966 6.93H20.1666V2.34667"
            stroke="#561B0B"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      </button>

      <Popover>
        <PopoverTrigger
          render={
            <button
              type="button"
              aria-label="Notifications"
              title="Notifications"
              className="flex size-10 shrink-0 items-center justify-center rounded-full border border-[#1A1A1A] bg-transparent transition-colors active:bg-[#c43d18c0] sm:size-12 lg:size-14"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="22"
                height="22"
                viewBox="0 0 22 22"
                fill="none"
              >
                <g clip-path="url(#clip0_2235_309)">
                  <path
                    d="M9.44163 19.25C9.59506 19.5291 9.82062 19.7618 10.0947 19.9239C10.3689 20.086 10.6815 20.1716 11 20.1716C11.3184 20.1716 11.6311 20.086 11.9052 19.9239C12.1793 19.7618 12.4049 19.5291 12.5583 19.25M3.66659 1.83334C2.56659 3.39167 1.83325 5.225 1.83325 7.33334M20.1666 7.33334C20.1666 5.225 19.4333 3.39167 18.3333 1.83334M5.49992 7.33334C5.49992 5.87465 6.07938 4.4757 7.11083 3.44425C8.14228 2.4128 9.54123 1.83334 10.9999 1.83334C12.4586 1.83334 13.8576 2.4128 14.889 3.44425C15.9205 4.4757 16.4999 5.87465 16.4999 7.33334C16.4999 13.75 19.2499 15.5833 19.2499 15.5833H2.74992C2.74992 15.5833 5.49992 13.75 5.49992 7.33334Z"
                    stroke="#1A1A1A"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </g>
                <defs>
                  <clipPath id="clip0_2235_309">
                    <rect width="22" height="22" fill="white" />
                  </clipPath>
                </defs>
              </svg>
            </button>
          }
        />
        <PopoverContent className={"bg-white w-100 ring-0 border border-gray-300 shadow-none"}>

          <NotificationBox/>
        </PopoverContent>
      </Popover>
      {/* <button
        type="button"
        aria-label="Notifications"
        title="Notifications"
        className="flex size-10 shrink-0 items-center justify-center rounded-full border border-[#1A1A1A] bg-transparent transition-colors active:bg-[#c43d18c0] sm:size-12 lg:size-14"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="22"
          height="22"
          viewBox="0 0 22 22"
          fill="none"
        >
          <g clip-path="url(#clip0_2235_309)">
            <path
              d="M9.44163 19.25C9.59506 19.5291 9.82062 19.7618 10.0947 19.9239C10.3689 20.086 10.6815 20.1716 11 20.1716C11.3184 20.1716 11.6311 20.086 11.9052 19.9239C12.1793 19.7618 12.4049 19.5291 12.5583 19.25M3.66659 1.83334C2.56659 3.39167 1.83325 5.225 1.83325 7.33334M20.1666 7.33334C20.1666 5.225 19.4333 3.39167 18.3333 1.83334M5.49992 7.33334C5.49992 5.87465 6.07938 4.4757 7.11083 3.44425C8.14228 2.4128 9.54123 1.83334 10.9999 1.83334C12.4586 1.83334 13.8576 2.4128 14.889 3.44425C15.9205 4.4757 16.4999 5.87465 16.4999 7.33334C16.4999 13.75 19.2499 15.5833 19.2499 15.5833H2.74992C2.74992 15.5833 5.49992 13.75 5.49992 7.33334Z"
              stroke="#1A1A1A"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </g>
          <defs>
            <clipPath id="clip0_2235_309">
              <rect width="22" height="22" fill="white" />
            </clipPath>
          </defs>
        </svg>
      </button> */}

      <span
        aria-hidden="true"
        className="mx-0.5 h-8 shrink-0 border-l border-[#6F625C] sm:mx-1 sm:h-11"
      />

      <button
        type="button"
        aria-label="Lock terminal"
        className="flex h-10 shrink-0 items-center gap-1.5 rounded-full border border-[#561B0B] bg-transparent px-3 font-geist text-xs font-semibold tracking-wide text-[#561B0B] transition-colors active:bg-[#c43d18c0] sm:h-12 sm:gap-2 sm:px-4 sm:text-sm lg:px-5"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="10"
          height="13"
          viewBox="0 0 10 13"
          fill="none"
        >
          <path
            d="M1.16667 12.25C0.845833 12.25 0.571181 12.1358 0.342708 11.9073C0.114236 11.6788 0 11.4042 0 11.0833V5.25C0 4.92917 0.114236 4.65451 0.342708 4.42604C0.571181 4.19757 0.845833 4.08333 1.16667 4.08333H1.75V2.91667C1.75 2.10972 2.03438 1.42188 2.60313 0.853125C3.17188 0.284375 3.85972 0 4.66667 0C5.47361 0 6.16146 0.284375 6.73021 0.853125C7.29896 1.42188 7.58333 2.10972 7.58333 2.91667V4.08333H8.16667C8.4875 4.08333 8.76215 4.19757 8.99063 4.42604C9.2191 4.65451 9.33333 4.92917 9.33333 5.25V11.0833C9.33333 11.4042 9.2191 11.6788 8.99063 11.9073C8.76215 12.1358 8.4875 12.25 8.16667 12.25H1.16667ZM4.66667 9.33333C4.9875 9.33333 5.26215 9.2191 5.49062 8.99063C5.7191 8.76215 5.83333 8.4875 5.83333 8.16667C5.83333 7.84583 5.7191 7.57118 5.49062 7.34271C5.26215 7.11424 4.9875 7 4.66667 7C4.34583 7 4.07118 7.11424 3.84271 7.34271C3.61424 7.57118 3.5 7.84583 3.5 8.16667C3.5 8.4875 3.61424 8.76215 3.84271 8.99063C4.07118 9.2191 4.34583 9.33333 4.66667 9.33333ZM2.91667 4.08333H6.41667V2.91667C6.41667 2.43056 6.24653 2.01736 5.90625 1.67708C5.56597 1.33681 5.15278 1.16667 4.66667 1.16667C4.18056 1.16667 3.76736 1.33681 3.42708 1.67708C3.08681 2.01736 2.91667 2.43056 2.91667 2.91667V4.08333Z"
            fill="#561B0B"
          />
        </svg>
        <span className="font-geist text-xs font-bold sm:text-sm">
          {" "}
          Lock Terminal{" "}
        </span>
      </button>
    </>
  );
}

export function ImageUser() {
  return (
    <Avatar className="size-10 shrink-0 border border-[#1A1A1A] sm:size-12 lg:size-14">
      <AvatarImage
        src="https://i.pinimg.com/1200x/ad/5c/91/ad5c91d53023826173c9ef0bafbd9c0b.jpg"
        alt="Cashier profile picture"
        className="grayscale"
      />
      <AvatarFallback>CN</AvatarFallback>
    </Avatar>
  );
}

export function ChaierName() {
  // const users = useLoaderData();
  return (
    <>
      <div className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1 sm:gap-x-3">
        <div className="flex min-w-0 items-center gap-0.5">
          <div className="size-2 shrink-0 rounded-full border-2 border-[#F54E1E] bg-[#F54E1E] "></div>
          <h2 className="wrap-break-word font-geist text-[1.1rem] font-medium tracking-wide text-[#561B0B] sm:text-[1.2375rem] lg:text-[1.375rem]">
            Terminal #04
          </h2>
        </div>
        <div className="hidden h-5 border-l-2 border-[#A58477] sm:block"></div>
        <h2 className="wrap-break-word font-momo text-[1.1rem] font-medium tracking-wide text-[#561B0B] sm:text-[1.2375rem] lg:text-[1.375rem]">
          Dazia Hamza
        </h2>
      </div>
    </>
  );
}
