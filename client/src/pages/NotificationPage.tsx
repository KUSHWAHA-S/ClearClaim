// /components/NotificationPage.tsx
import React, { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../hooks';
import { fetchNotifications } from '../redux/notificationThunks';

const NotificationPage: React.FC = () => {
  const dispatch = useAppDispatch();
  const { list, loading, error } = useAppSelector(state => state.notifications);

  useEffect(() => {
    dispatch(fetchNotifications());
  }, [dispatch]);
  console.log(list)

  return (
    <div>
      <h2>Notifications</h2>
      {loading && <p>Loading...</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <ul>
        {list.map(notif => (
          <li key={notif._id}>
            <strong>{notif.fromUser.name}</strong> {notif.message}
            <small> ({new Date(notif.createdAt).toLocaleString()})</small>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default NotificationPage;
