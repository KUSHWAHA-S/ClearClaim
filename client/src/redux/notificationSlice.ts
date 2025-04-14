import { createSlice } from "@reduxjs/toolkit";
import { fetchNotifications } from "./notificationThunks";

export interface Notification {
  _id: string;
  fromUser: { name: string };
  contentId: {
    _id: string;
    title: string;
  };
  message: string;
  read: boolean;
  createdAt: string;
}

// Initial state as an array to store multiple notifications
interface NotificationState {
  list: Notification[];
  loading: boolean;
  error: string | null;
}

const initialState: NotificationState = {
  list: [],
  loading: false,
  error: null,
};


const notificationSlice = createSlice({
  name: 'notifications',
  initialState,
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(fetchNotifications.pending, state => {
        state.loading = true;
      })
      .addCase(fetchNotifications.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload;
      })
      .addCase(fetchNotifications.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export default notificationSlice.reducer;
