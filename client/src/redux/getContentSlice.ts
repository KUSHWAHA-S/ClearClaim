import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { ContentItemResponse } from '../types/contentTypes';

interface GetContent {
  content: Array< ContentItemResponse>;  // List of content objects
  myContent: Array< ContentItemResponse>;
  loading: boolean;
  licenseStatus: string;
}

const initialState: GetContent = {
  content: [],
  myContent: [],
  loading: false,
  licenseStatus: ''
};

const getContentSlice = createSlice({
  name: 'getContent',
  initialState,
  reducers: {
    setContent: (state, action: PayloadAction<Array<ContentItemResponse>>) => {
      state.content = action.payload;
    },
    setMyContent: (state, action: PayloadAction<Array<ContentItemResponse>>) => {
      state.myContent = action.payload;
    },
    setLicenseStatus: (state, action: PayloadAction<string>) => {
      state.licenseStatus = action.payload;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
  },
});

export const { setContent, setMyContent, setLicenseStatus, setLoading } = getContentSlice.actions;

export default getContentSlice.reducer;
