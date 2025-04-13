import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { getToken, removeToken, setToken } from '../utils/decodeJwt';

interface AuthState {
  token: string | null;
}

const initialState: AuthState = {
  token: getToken() || null,  // Get token from localStorage on page load
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    login: (state, action: PayloadAction<string>) => {
      state.token = action.payload;  // Store token in state
      setToken(action.payload); // Save token to localStorage
    },
    logout: (state) => {
      state.token = null;
      removeToken(); // Remove token from localStorage
    },
  },
});

export const { login, logout } = authSlice.actions;

export default authSlice.reducer;