// /src/redux/contentSlice.ts
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { ContentState } from '../types/contentTypes';

const initialState: ContentState = {
  fileName: null,
  fileSize: null,
  fileHash: null,
  title: '',
  description: '',
  tags: '',
  isUnique: null,
  uploadStatus: 'idle',
};

const contentSlice = createSlice({
  name: 'content',
  initialState,
  reducers: {
    setFileMetadata: (state, action: PayloadAction<{ fileName: string; fileSize: number; fileHash: string }>) => {
      state.fileName = action.payload.fileName;
      state.fileSize = action.payload.fileSize;
      state.fileHash = action.payload.fileHash;
    },
    setTitle: (state, action: PayloadAction<string>) => {
      state.title = action.payload;
    },
    setDescription: (state, action: PayloadAction<string>) => {
      state.description = action.payload;
    },
    setTags: (state, action: PayloadAction<string>) => {
      state.tags = action.payload;
    },
    setIsUnique: (state, action: PayloadAction<boolean>) => {
      state.isUnique = action.payload;
    },
    setUploadStatus: (state, action: PayloadAction<'idle' | 'loading' | 'uploaded' | 'error'>) => {
      state.uploadStatus = action.payload;
    },
    clearContent: (state) => {
      state.fileName = null;
      state.fileSize = null;
      state.fileHash = null;
      state.title = '';
      state.description = '';
      state.tags = '';
      state.isUnique = null;
      state.uploadStatus = 'idle';
    },
  },
});

export const { setFileMetadata, setTitle, setDescription, setTags, setIsUnique, setUploadStatus, clearContent } = contentSlice.actions;

export default contentSlice.reducer;
