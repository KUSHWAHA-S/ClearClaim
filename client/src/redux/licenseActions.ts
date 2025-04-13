// /src/redux/licenseActions.ts
import { requestLicenseAPI } from '../services/licenseService';
import { getLicenseStatus } from './licenseThunks';
import { AppDispatch } from './store';

// Fetch all license statuses for the logged-in user

// Request a license for specific content
export const requestLicense = (contentId: string) => async (dispatch: AppDispatch) => {
  try {
    // ✅ Call API directly, don't dispatch it
    const response = await requestLicenseAPI(contentId);

    // ✅ Dispatch a thunk or action afterwards
    await dispatch(getLicenseStatus()); // this is a valid thunk

    return response; // optional return if you want to unwrap in component
  } catch (error: any) {
    throw error.response?.data?.message || 'Failed to request license';
  }
};
// export const requestLicense = (contentId: string) => async (dispatch: AppDispatch) => {
//   try {
//     dispatch(setLoading(true));
//     const response = await requestLicenseAPI(contentId);
//     dispatch(addLicense(response.license)); // Assuming response.license contains the new license
//     dispatch(setLoading(false));
//     // Optionally, refetch license statuses to ensure consistency
//     dispatch(fetchLicenseStatuses());
//   } catch (error: any) {
//     dispatch(setError(error.response?.data?.message || 'Failed to request license'));
//     dispatch(setLoading(false));
//   }
// };
