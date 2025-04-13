// /src/components/License/LicenseList.tsx
import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../redux/store';
import { fetchLicenseStatuses } from '../../redux/licenseActions';
import LicenseItem from './licenseItem';
import { License } from '../../types/licenseTypes';

const LicenseList: React.FC = () => {
  const dispatch = useDispatch();
  const { licenses, loading, error } = useSelector((state: RootState) => state.licenses);

  useEffect(() => {
    dispatch(fetchLicenseStatuses());
  }, [dispatch]);

  return (
    <div>
      <h2>My License Requests</h2>
      {loading ? (
        <p>Loading...</p>
      ) : error ? (
        <p style={{ color: 'red' }}>{error}</p>
      ) : licenses.length === 0 ? (
        <p>You have not requested any licenses yet.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Content Title</th>
              <th>Status</th>
              <th>Request Date</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {licenses.map((license: License) => (
              <LicenseItem key={license._id} license={license} />
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default LicenseList;
