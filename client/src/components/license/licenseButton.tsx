// /src/components/License/LicenseButton.tsx
import React, { useEffect, useMemo} from "react";
import { useAppDispatch, useAppSelector } from '../../hooks';
import { getLicenseStatus, requestLicense } from "../../redux/licenseThunks";
import { LicenseStatus } from "../../redux/licenseSlice";
// import { LicenseStatus } from "../../redux/licenseSlice";

interface LicenseButtonProps {
  contentId: string;
  licenses : LicenseStatus[]
}

const LicenseButton: React.FC<LicenseButtonProps> = ({ contentId, licenses }) => {
  const dispatch = useAppDispatch()
  const { loading, error } = useAppSelector((state) => state.license);

  // Find the license for this contentId
 
  console.log(contentId);

   useEffect(() => {
      dispatch(getLicenseStatus());
    }, [dispatch, contentId]);
   

  const license = useMemo(() => {
    if(licenses){
      return licenses.find((lic) => lic?.contentId && lic.contentId._id === contentId);
    }
    
  }, [licenses, contentId]);

  const buttonText = license
    ? license.licenseStatus === "pending"
      ? "Pending"
      : license.licenseStatus === "granted"
      ? "See License PDF"
      : "Request License"
    : "Request License";

  const disabled = license?.licenseStatus === "pending";

  console.log(licenses);

  const handleClick = async () => {
    if (license) {
      if (license.licenseStatus === "pending") {
        alert("Your license request is pending.");
      } else if (license.licenseStatus === "granted") {
        // Implement navigation or viewing of License PDF
        alert("License granted! Redirecting to PDF...");
        // Example: window.open(`/license/${license._id}/pdf`, '_blank');
      }
      return;
    }
    // Dispatch requestLicense action
    try {
      await dispatch(requestLicense(contentId)).unwrap(); // unwrap to catch errors
      await dispatch(getLicenseStatus()); // refresh list
      // alert('License request submitted.');
    } catch (err: any) {
      console.error('Error requesting license:', err);
      alert(err || 'Error requesting license. Please try again.');
    }
  };

  return (
    <div>
      <button onClick={handleClick} disabled={disabled || loading}>
        {loading ? "Processing..." : buttonText}
      </button>
      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  );
};

export default LicenseButton;
