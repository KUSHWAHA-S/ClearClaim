export interface License {
    _id: string;
    userId: string;
    contentId: string;
    licenseStatus: 'pending' | 'granted';
    requestDate: string;
    contentIdObj: {
      _id: string;
      title: string;
    };
  }
  
 export interface LicenseItemProps {
    license: License;
  }