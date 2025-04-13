// /src/components/Content/ContentList.tsx
import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchAllContent } from '../../redux/getContentActions';
import { RootState } from '../../redux/store';
import ContentItem from './contentItem';
import { ContentItemResponse } from '../../types/contentTypes';
import { getLicenseStatus } from '../../redux/licenseThunks';
import { useAppDispatch, useAppSelector } from '../../hooks';
const ContentList: React.FC = () => {
  const dispatch = useDispatch();
   const Adispatch = useAppDispatch()
  const { content, loading } = useSelector((state: RootState) => state.getContent);
  const userId = localStorage.getItem('userId') || '';  // Assuming userId is stored in localStorage
const { licenses } = useAppSelector((state) => state.license);
  useEffect(() => {
    dispatch(fetchAllContent()); // Fetch content when the component mounts
  }, [dispatch]);
  useEffect(() => {
    Adispatch(getLicenseStatus());
  }, [Adispatch]);
 
console.log(content)
  return (
    <div>
      <h2>All Content</h2>
      {loading ? <p>Loading...</p> : (
        <table>
          <thead>
            <tr>
              <th>Title</th>
              <th>Description</th>
              <th>Tags</th>
              <th>Uploaded By</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {content.map((item: ContentItemResponse ) => {
                 if (item.userId._id === userId) return null; // Skip user's own content
                return (
              <ContentItem
                key={item._id}
                contentId={String(item._id)}
                title={item.title}
                description={item.description}
                tags={item.tags}
                username={item.userId.username}
                userId={userId}
                licenses={licenses}
              />
            )})}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default ContentList;
