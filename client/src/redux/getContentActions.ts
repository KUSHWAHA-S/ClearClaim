import { setContent, setLoading, setMyContent } from './getContentSlice';
import { getAllContent, getUserOwnedContent } from '../services/getContentService';  // Import the service function
import { AppDispatch } from './store';

export const fetchAllContent = () => async (dispatch: AppDispatch) => {
  try {
    dispatch(setLoading(true));
    const content = await getAllContent();  // Use the service function to fetch content
    dispatch(setContent(content));  // Dispatch content to Redux store
    dispatch(setLoading(false));
  } catch (error) {
    console.error('Error fetching content:', error);
    dispatch(setLoading(false));
  }
};

export const fetchMyContent = () => async (dispatch: AppDispatch) => {
    try {
      dispatch(setLoading(true));
      const content = await getUserOwnedContent();
      dispatch(setMyContent(content));
      dispatch(setLoading(false));
    } catch (error) {
      console.error('Error fetching my content:', error);
      dispatch(setLoading(false));
    }
  };