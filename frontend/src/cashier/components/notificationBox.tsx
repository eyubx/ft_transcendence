import { Link } from "react-router";
import { useState } from "react";
import React from "react";
type Notification = {
    id: number;
    isRead?: boolean;

    title: string;
    label: string;
    time: string;
};

const notifications: Notification[] = [
  {
    id: 1,
    isRead: false,
    title: "Table #12:",
    label: "Waiter Requested",
    time: "2m ago",
  },
  {
    id: 2,
        isRead: false,
    title: "Table #2:",
    label: "Waiter Requested",
    time: "2m ago",
  },
  {
    id: 3,
        isRead: false,
    title: "Order #4081:",
    label: "Ready for pickup",
    time: "5m ago",
  },
  {
    id: 4,
    isRead: false,
    title: "Order #4088:",
    label: "Ready for pickup",
    time: "5m ago",
  },

];



export default function NotificationBox() {
    const [notificationList, setNotificationList] = useState<Notification[]>(notifications);
    const setAllAsRead = () => {
            // const UpdateNotificationList = (): Notification[] =>{
                
            //     const updatedList = notificationList.map((item) => {
            //         return { ...item, isRead: true };
            //     });
            //     return updatedList;
            // }
 
            // setNotificationList(UpdateNotificationList());

            setNotificationList((prev) => {
                const updatedList = prev.map((item) => {
                    return { ...item, isRead: true };
                });
                return updatedList;
            })
    };


  return (

     
    // <div className="right-3 top-3 w-85 rounded-[18px] border border-[#D8D7D7] bg-[#F6F7F9] shadow-[0_10px_30px_rgba(1,1,1,0.10)]">
    <React.Fragment>
      <div className="flex items-center justify-between border-b border-[#E0E0E0] px-4 py-3">
        <h2 className="font-geist text-[1.7rem] font-bold leading-none tracking-[-0.04em] text-[#1E2430]">
          Notifications
        </h2>

        <button onClick={setAllAsRead}    
          className="font-geist text-[0.9rem] font-medium text-[#FF5A36] transition active:text-[#642ed8]"
        >
          Mark all as read 
        </button>
      </div> 

      <div className="flex flex-col">
        {notificationList.map((item) => (
          <div
            key={item.id}
            className="flex items-center gap-3 border-b border-[#E7E7E7] px-4 py-3 last:border-b-0"
          >
            <span
              className={`mt-1 inline-block h-2.5 w-2.5 shrink-0 rounded-full ${item.isRead ? 'bg-[#C4C4C4]' : 'bg-[#F24B4B]'}`}
              
            />

            <div className="flex min-w-0 flex-1 items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="truncate font-geist text-[1.05rem] font-bold leading-tight text-[#1E2430]">
                  {item.title} <span className="font-medium">{item.label}</span>
                </p>
                <p className="mt-1 font-geist text-[0.82rem] font-medium text-[#6D7179]">
                  {item.time}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-center border-t border-[#E7E7E7] px-4 py-3">
        <button type="button" className="font-geist text-[1.05rem] font-medium text-[#1E2430] hover:text-[#FF5A36]">
            <Link to="notification">View All</Link>
        </button>
      </div>
    </React.Fragment>
    // </div>
  );
}
