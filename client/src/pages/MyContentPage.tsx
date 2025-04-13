// /src/components/Content/MyContentList.tsx
import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchMyContent } from '../redux/getContentActions';
import { RootState } from '../redux/store';

const MyContentList: React.FC = () => {
  const dispatch = useDispatch();
  const { myContent, loading } = useSelector((state: RootState) => state.getContent);

  useEffect(() => {
    dispatch(fetchMyContent()); // Fetch the user’s own content
  }, [dispatch]);

  return (
    <div>
      <h2>My Content</h2>
      {loading ? <p>Loading...</p> : (
        <table>
          <thead>
            <tr>
              <th>Title</th>
              <th>Description</th>
              <th>Tags</th>
            </tr>
          </thead>
          <tbody>
            {myContent.map((item) => (
              <tr key={item._id}>
                <td>{item.title}</td>
                <td>{item.description}</td>
                <td>{item.tags.join(', ')}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default MyContentList;
