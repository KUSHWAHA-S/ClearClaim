import axios from 'axios';
import { LicenseStatus } from '../redux/licenseSlice';

// Fetch all license statuses for the logged-in user
export const fetchLicenseStatus = async (): Promise<LicenseStatus[]> => {
  const token = localStorage.getItem('token');
  if (!token) throw new Error('No authentication token found');

  const response = await axios.get('http://localhost:5000/api/license/license-status', {
    headers: { Authorization: `Bearer ${token}` },
  });

  return response.data.licenseStatuses;
};
// export const getLicenseStatus = async () => {
//   const token = localStorage.getItem('token');
//   if (!token) throw new Error('No authentication token found');
  
//   const response = await axios.get('http://localhost:5000/api/license/license-status', {
//     headers: {
//       'Authorization': `Bearer ${token}`,
//     },
//   });
//   return response.data.licenseStatuses;
// };

// Request a license for specific content
export const requestLicenseAPI = async (contentId: string) => {
  const token = localStorage.getItem('token');
  if (!token) throw new Error('No authentication token found');

  const res = await axios.post(
    'http://localhost:5000/api/license/request-license',
    { contentId },
    { headers: { Authorization: `Bearer ${token}` } }
  );

  return res.data; // contains .license probably
};
// export const requestLicense = async (contentId: string) => {
//   const token = localStorage.getItem('token');
//   if (!token) throw new Error('No authentication token found');
// try {
//   const response = await axios.post('http://localhost:5000/api/license/request-license', { contentId }, {
//     headers: {
//       'Authorization': `Bearer ${token}`,
//     },
//   });
//   return response.data;
// } catch (error) {
//   console.log(error)
// }
  
// };
