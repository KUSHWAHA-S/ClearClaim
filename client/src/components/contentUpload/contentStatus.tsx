import React from 'react';

interface ContentStatusProps {
  isUnique: boolean | null;
}

export const ContentStatus: React.FC<ContentStatusProps> = ({ isUnique }) => {
  if (isUnique === null) return null;

  return (
    <div className="content-status">
      {isUnique ? (
        <p className="success-message">This content is unique! You are now the owner.</p>
      ) : (
        <p className="error-message">This content already exists. You can request a license.</p>
      )}
    </div>
  );
};