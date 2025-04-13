import React from 'react';
import { ContentUploadForm } from '../components/contentUpload/contentUploadForm';
import { contentUpload} from '../services/contentSevice'; // API calls
import { useNavigate } from 'react-router-dom';

const ContentUploadPage: React.FC = () => {
 
  const navigate = useNavigate();
    // Handle content upload
    
    const handleUpload = async (formData: FormData,file :File) => {
        formData.append('file', file);
        try {
            const response = await contentUpload(formData); // Axios request to upload
            console.log('Upload successful:', response);
            navigate('/dashboard')
            if(response.status === 401){
                console.log('File is not unique');
            }
          } catch (error) {
            console.error('Error uploading content', error);
          }
        
    };
  
    return (
      <div className="content-upload-page">
        <h2>Upload New Content</h2>
        <ContentUploadForm 
           onUpload={handleUpload}
        />
      </div>
    );
  };
  
  export default ContentUploadPage;