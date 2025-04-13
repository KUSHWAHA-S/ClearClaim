// /src/components/License/LicenseItem.tsx
import React from 'react';
import { LicenseItemProps } from '../../types/licenseTypes';

const LicenseItem: React.FC<LicenseItemProps> = ({ license }) => {
  const handleAction = () => {
    if (license.licenseStatus === 'granted') {
      // Handle viewing license PDF
      alert(`Viewing license for "${license.contentIdObj.title}"`);
      // Example: window.open(`/license/${license._id}/pdf`, '_blank');
    } else if (license.licenseStatus === 'pending') {
      alert('Your license request is pending.');
    }
  };

  return (
    <tr>
      <td>{license.contentIdObj.title}</td>
      <td>{license.licenseStatus.charAt(0).toUpperCase() + license.licenseStatus.slice(1)}</td>
      <td>{new Date(license.requestDate).toLocaleDateString()}</td>
      <td>
        <button onClick={handleAction} disabled={license.licenseStatus === 'pending'}>
          {license.licenseStatus === 'granted' ? 'View License PDF' : 'Pending'}
        </button>
      </td>
    </tr>
  );
};

export default LicenseItem;
