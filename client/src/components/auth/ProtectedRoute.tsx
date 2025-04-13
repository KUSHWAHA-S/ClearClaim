import React, { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { RootState } from '../../redux/store';

interface Props {
  children: JSX.Element;
}

const ProtectedRoute: React.FC<Props> = ({ children }) => {
  const token = useSelector((state: RootState) => state.auth.token);
    const navigate = useNavigate();
  
    useEffect(() =>{ 
        if (!token) {
            // Redirect to Login if the user is not authenticated
            console.log('gfdgkj')
            navigate("/login");
            
          }
          
    },[token, navigate]);
   
    if (!token) {
        return <div>Loading...</div>;
      }
    return children;
  };


export default ProtectedRoute;
