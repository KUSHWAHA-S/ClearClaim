// /src/redux/licenseSlice.ts
import { createSlice } from '@reduxjs/toolkit';
import { getLicenseStatus, requestLicense } from './licenseThunks';

export interface LicenseStatus {
  _id: string;
  userId: string;
  contentId: {
    _id: string;
    title: string;
  };
  licenseStatus: 'pending' | 'granted';
  requestDate: string;
}

interface LicenseState {
  licenses: LicenseStatus[];
  loading: boolean;
  error: string | null;
}

const initialState: LicenseState = {
  licenses: [],
  loading: false,
  error: null,
};

const licenseSlice = createSlice({
  name: 'licenses',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    // getLicenseStatus
    builder
      .addCase(getLicenseStatus.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getLicenseStatus.fulfilled, (state, action) => {
        state.loading = false;
        state.licenses = action.payload;
      })
      .addCase(getLicenseStatus.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Failed to fetch license statuses';
      });

    // requestLicense
    builder
      .addCase(requestLicense.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(requestLicense.fulfilled, (state, action) => {
        state.loading = false;
        state.licenses.push(action.payload);
      })
      .addCase(requestLicense.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Failed to request license';
      });
  },
});

// export const { setLicenses, addLicense, updateLicense, setLoading, setError } = licenseSlice.actions;

export default licenseSlice.reducer;
