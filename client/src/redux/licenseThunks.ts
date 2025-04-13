import { createAsyncThunk } from '@reduxjs/toolkit';
import { requestLicenseAPI, fetchLicenseStatus } from '../services/licenseService';
import { LicenseStatus } from './licenseSlice'

export const requestLicense = createAsyncThunk<
  LicenseStatus, // return type
  string,        // contentId param
  { rejectValue: string }
>(
  'license/requestLicense',
  async (contentId, thunkAPI) => {
    try {
      const response = await requestLicenseAPI(contentId);
      // Optionally, you can dispatch fetchLicenseStatus here if needed
      thunkAPI.dispatch(getLicenseStatus());
      return response.license;
    } catch (error: any) {
      return thunkAPI.rejectWithValue(error.response?.data?.message || 'Failed to request license');
    }
  }
);

export const getLicenseStatus = createAsyncThunk<
  LicenseStatus[],            // Return type
  void,                       // Argument type (none in this case)
  { rejectValue: string }     // Rejection payload
>(
  'licenses/getLicenseStatus',
  async (_, thunkAPI) => {
    try {
      const licenses = await fetchLicenseStatus();
      return licenses;
    } catch (error: any) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || 'Failed to fetch license statuses'
      );
    }
  }
);