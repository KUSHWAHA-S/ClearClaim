import { createAsyncThunk } from "@reduxjs/toolkit";
import { getNotifications, markNotificationAsRead } from "../services/notificationService";
import { Notification } from "./notificationSlice";

export const fetchNotifications = createAsyncThunk<Notification[]>(
    'notifications/fetch',
    async (_, thunkAPI) => {
      try {
        return await getNotifications();
      } catch (err: any) {
        return thunkAPI.rejectWithValue(err.response?.data?.message || 'Failed to fetch notifications');
      }
    }
  );

  export const markAsRead = createAsyncThunk(
    'notifications/markAsRead',
    async (id: string, thunkAPI) => {
      try {
        return await markNotificationAsRead(id);
      } catch (err: any) {
        return thunkAPI.rejectWithValue(err.response?.data?.message || 'Failed to mark as read');
      }
    }
  );