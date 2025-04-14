import axios from 'axios';

export const getNotifications = async () => {
  const token = localStorage.getItem('token');
  const response = await axios.get('http://localhost:5000/api/notification', {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.data;
};

export const markNotificationAsRead = async (id: string) => {
    const token = localStorage.getItem('token');
    const response = await axios.patch(
      `http://localhost:5000/api/notification/read/${id}`,
      {},
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );
    return response.data;
  };