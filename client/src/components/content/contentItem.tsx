// /src/components/Content/ContentItem.tsx
import React from 'react';
import LicenseButton from '../license/licenseButton';
import { LicenseStatus } from '../../redux/licenseSlice';

export interface ContentItemProps {
  contentId: string;
  title: string;
  description: string;
  tags: string[];
  username: string;
  userId: string;
  licenses: LicenseStatus[]
}

const ContentItem: React.FC<ContentItemProps> = ({ contentId, title, description, tags, username, licenses }) => {
//   const isLicensed = licenseRequests.some((request) => request.userId === userId);

  return (
    <tr key={contentId}>
      <td>{title}</td>
      <td>{description}</td>
      <td>{tags.join(', ')}</td>
      <td>{username}</td>
      <td>
        <LicenseButton licenses={licenses} contentId={contentId} />
      </td>
    </tr>
  );
};

export default ContentItem;
