import { create } from "zustand";
import type { OrderStatusAndId } from "../interface/orderStatusAndId";

interface ToastNotification extends OrderStatusAndId {
    toastId: string;
}

interface ToastNotificationState {
    queue: ToastNotification[];
    visibleToasts: ToastNotification[];
    addToast: (toast: OrderStatusAndId) => void;
    removeToast: (toastId: string) => void;
    processQueue: () => void;
    clearToasts: () => void;
}

const MAX_VISIBLE = 5;
let nextToastId = 0;

export const useToastNotification = create<ToastNotificationState>((set, get) => ({
    queue: [],
    visibleToasts : [],
    addToast: (toast) =>
    {
        set((state) => ({
            queue: [...state.queue, { ...toast, toastId: `cashier-toast-${++nextToastId}` }],
        }));

        get().processQueue();
    },

    processQueue:() => {
        const {queue , visibleToasts } = get();
        const availableSlots = MAX_VISIBLE - visibleToasts.length;

        if (availableSlots <= 0 || queue.length === 0 )
            return;

        const nextToasts = queue.slice(0 ,availableSlots);

        set((state) => ({
            queue : state.queue.slice(nextToasts.length),
            visibleToasts : [...state.visibleToasts, ...nextToasts]
        }));

    },


    removeToast: (id) => {
        if (!get().visibleToasts.some((toast) => toast.toastId === id)) return;

        set((state) => ({
            visibleToasts: state.visibleToasts.filter((toast) => toast.toastId !== id)
        }));

        get().processQueue();
    },
    clearToasts: () => set({ queue: [], visibleToasts: [] }),
}));
