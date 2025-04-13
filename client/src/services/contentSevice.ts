import axios from "axios";
import CryptoJS from "crypto-js";
// Function to generate hash from file
export const generateHash = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    
    reader.onloadend = () => {
      const fileBuffer = reader.result as ArrayBuffer;
      const hash = CryptoJS.SHA256(CryptoJS.lib.WordArray.create(fileBuffer));
      resolve(hash.toString(CryptoJS.enc.Base64)); // Return the hash as Base64 string
    };

    reader.onerror = () => reject('Failed to read the file');
    reader.readAsArrayBuffer(file);});
 
  
};

const API_URL = "http://localhost:5000/api";

export const checkContentUnique = async (fileHash: string): Promise<boolean> => {
    // Simulate checking if content is unique using hash comparison
    // In a real application, you would send the file hash to the backend to check uniqueness
    const response = await fetch(`${API_URL}/check-unique?hash=${fileHash}`);
    const data = await response.json();
    return data.isUnique;  // Assume response contains { isUnique: boolean }
  };

export const contentUpload = async (formData: FormData) => {
    for (const [key, value] of formData.entries()) {
      console.log(key, value);  // Logs file, title, description, tags
    }
    try {
      const response = await axios.post('http://localhost:5000/api/upload-content', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
      });
      return response.data; // Return backend response
    } catch (error) {
      console.error('Error uploading content:', error);
      throw error;
    }
};

// Request a license for the content
export const requestLicense = async (contentId: string) => {
  const response = await axios.post('/api/license/request-license', { contentId }, {
    headers: {
      'Authorization': `Bearer ${localStorage.getItem('token')}`,
    },
  });
  return response.data;
};
  
  // export const contentUpload = async (file: File, title: string, description: string, tags: string[]) => {
  //   const formData = new FormData();
  //   formData.append("file", file);
  //   formData.append("title", title);
  //   formData.append("description", description);
  //   formData.append("tags", tags.join(','));
  //   console.log(title);
  //   for (const [key, value] of formData.entries()) {
  //     console.log(key, value); // Logs the form fields and values
  //   }
  //   try {
  //     // Sending the POST request with the FormData (file, metadata)
  //     const response = await axios.post(`${API_URL}/upload-content`, formData, {
  //       headers: {
  //         'Content-Type': 'multipart/form-data',  // Required for file upload
  //       },
  //     });
  // console.log(response.data)
  //     // Assuming the backend returns a success message or content data
  //     return response.data;
  //   } catch (error) {
  //     console.error('Error uploading content:', error);
  //     throw error;
  //   }
  // };



 // const hash = await new Promise<string>((resolve, reject) => {
  //   const reader = new FileReader();
  //   reader.onload = () => {
  //     const arrayBuffer = reader.result as ArrayBuffer;
  //     const buffer = new Uint8Array(arrayBuffer);
  //     const hashBuffer = crypto.subtle.digest('SHA-256', buffer); // Generate hash using SHA-256
  //     hashBuffer.then((hash) => {
  //       const hashArray = Array.from(new Uint8Array(hash)); // Convert buffer to array
  //       const hashHex = hashArray.map((byte) => byte.toString(16).padStart(2, '0')).join(''); // Convert to hex
  //       resolve(hashHex);
  //     });
  //   };
  //   reader.onerror = reject;
  //   reader.readAsArrayBuffer(file);
  // });

  // return hash;