import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export interface Notification {
  _id: string;
  userId: string;
  contentId: {
    _id: string;
    title: string;
  };
  type: "request" | "pending" | "granted" | "";
  requestDate: string;
  message: string;
}

// Initial state as an array to store multiple notifications
interface NotificationState {
  notifications: Notification[];
}

const initialState: NotificationState = {
  notifications: [],
};

const notificationSlice = createSlice({
  name: "notification",
  initialState,
  reducers: {
    // Set multiple notifications (e.g., when fetching from backend)
    setNotifications: (state, action: PayloadAction<Notification[]>) => {
      state.notifications = action.payload;
    },
    // Add a single notification (e.g., when receiving a new one)
    addNotification: (state, action: PayloadAction<Notification>) => {
      state.notifications.push(action.payload);
    },
    // Mark all notifications as read or granted
    markAllAsRead: (state) => {
      state.notifications = state.notifications.map((notif) => ({
        ...notif,
        type: "granted", // Example: Changing status (modify based on your use case)
      }));
    },
  },
});

export const { setNotifications, addNotification, markAllAsRead } = notificationSlice.actions;
export default notificationSlice.reducer;
