import {jwtDecode} from "jwt-decode";

export const getdecodeJWT = () => {
    try {
        const token = localStorage.getItem('token')
        if(token){
            const decoded = jwtDecode(token);
            return decoded;
        }
    
    } catch (error) {
      console.error('Error decoding JWT:', error);
      return null;
    }
  };

  export const getToken=()=>{
    const token = localStorage.getItem('token');

    return token;
  }

  export const setToken=(data : string)=>{
    localStorage.setItem('token',data);
  }

  export const removeToken=()=>{
    localStorage.removeItem('token')
  }