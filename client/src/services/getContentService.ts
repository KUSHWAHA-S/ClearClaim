// /src/redux/contentActions.ts
import axios from 'axios';

// Fetch content uploaded by a specific user
// export const fetchUserContent = (userId: string) => async (dispatch: any) => {
//   try {
//     dispatch(setLoading(true));
//     const response = await axios.get(`/api/content/user/${userId}/content`);
//     dispatch(setContent(response.data.content));
//     console.log(response.data)
//     dispatch(setLoading(false));
//   } catch (error) {
//     console.error('Error fetching user content:', error);
//     dispatch(setLoading(false));
//   }
// };

// Fetch all content uploaded by any user


// export const getAllContent = async () => {
//   try {
//     const response = await axios.get('http://localhost:5000/api/all-content');
//     return response.data.content;  // Return the content data
//   } catch (error) {
//     console.error('Error fetching content:', error);
//     throw error;  // Propagate error
//   }
// };
export const getAllContent = async () => {
  const response = await axios.get('http://localhost:5000/api/all-content', {
    headers: {
      'Authorization': `Bearer ${localStorage.getItem('token')}`,
    },
  });
  console.log(response);
  return response.data.content;
};

// 2. Fetch content owned by the logged-in user
export const getUserOwnedContent = async () => {
  const response = await axios.get('http://localhost:5000/api/my-content', {
    headers: {
      'Authorization': `Bearer ${localStorage.getItem('token')}`,
    },
  });
  return response.data.content;
};