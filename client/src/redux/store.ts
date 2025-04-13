import { configureStore } from '@reduxjs/toolkit';
import authReducer from './authSlice';  
import contentReducer from './contentSlice'; 
import getContentReducer from './getContentSlice';
import licenseReducer from './licenseSlice';

const store = configureStore({
  reducer: {
    auth: authReducer,  // Add auth slice to the Redux store
    content: contentReducer,
    getContent: getContentReducer,
    license: licenseReducer
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(),
});

export type RootState = ReturnType<typeof store.getState>;  // Define RootState type
export type AppDispatch = typeof store.dispatch;  // Define AppDispatch type

export default store;