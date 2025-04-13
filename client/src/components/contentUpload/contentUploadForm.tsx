import React, { useState } from 'react';
import { FormInput } from '../auth/FormInput';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../redux/store';
import { setFileMetadata, setTitle, setDescription, setTags, setIsUnique} from '../../redux/contentSlice';
import { checkContentUnique, generateHash } from '../../services/contentSevice';
import { ContentStatus } from './contentStatus';
import { getdecodeJWT } from '../../utils/decodeJwt';

interface ContentUploadFormProps {
    onUpload: (formData: FormData, file:File) => void;
     }
  
  export const ContentUploadForm: React.FC<ContentUploadFormProps> = ({onUpload}) => {
    const dispatch = useDispatch();
    const { fileName, fileSize, fileHash, title, description, tags, isUnique } = useSelector((state: RootState) => state.content);
    const [file, setFile] = useState<File>();

    const token = getdecodeJWT();
    const userId = token?.userId;
    console.log(userId);
    
    const onFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files) {
            const selectedFile = e.target.files[0];
            setFile(selectedFile);
            console.log(selectedFile);
            
                const hash = await generateHash(selectedFile);
                dispatch(setFileMetadata({
                    fileName: selectedFile.name,
                    fileSize: selectedFile.size,
                    fileHash: hash
                  }));
            
            

            // Generate file hash
            
          }
      };
    
      const onTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        
        dispatch(setTitle(e.target.value));
        console.log(title)
      };
      const onDescriptionChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        dispatch(setDescription(e.target.value));
      };
      const onTagsChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        dispatch(setTags(e.target.value));
      };
    
    
      const handleUpload = async () => {
        
          if(file){
            console.log(fileName)

            if ( !userId || !fileName || !fileSize || !fileHash|| !title || !description || !tags) {
                console.error('All fields are required');
                return;
              }

      // Store the file hash in the Redux state
      
            // Check if the content is unique
            const isContentUnique = await checkContentUnique(fileHash);
            dispatch(setIsUnique(isContentUnique)); // Update uniqueness status
          if (isUnique) {
            const formData = new FormData();
            formData.append('fileHash', fileHash);
            formData.append('title', title);
            formData.append('description', description);
            formData.append('tags', tags);
            formData.append('userId', userId);
            console.log(formData);
            
                onUpload(formData,file);
            
            
          } else {
            console.log('Content is not unique. Requesting a license...');
            // Handle license request logic here
          }
        }
        }
    
    return (<>
    
    <ContentStatus isUnique={isUnique} />
    <div>
      <FormInput
        label="Title"
        type="text"
        value={title}
        onChange={onTitleChange}
      />
      <FormInput
        label="Description"
        type="textarea"
        value={description}
        onChange={onDescriptionChange}
        placeholder="Enter description"
      />
      <FormInput
        label="Tags"
        type="text"
        value={tags}
        onChange={onTagsChange}
        placeholder="Enter tags (comma separated)"
      />
      <FormInput
        label="Select File"
        type="file"
        value={fileName || ''}
        onChange={onFileChange}
      />
      <button onClick={handleUpload }>Upload</button> {/* Upload button */}
    </div>
    </>
         
    );
  };