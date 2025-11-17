import { useState } from "react";

import { useEffect } from "react";
import StudentApi from "../services/api/student/StudentApi";
import { UserStateContext } from "./studentContextProv";


 const StudentContext = ({children}) => {
 
   



// states that are passes through context
const [user, setUser] = useState({}) 
//  const [authenticated, _setauthenticated] = useState( () => JSON.parse(window.localStorage.getItem('AUTHENTICATED') || "false")) ;// we store a boolean
const [authenticated, _setauthenticated] = useState( 'true' === window.localStorage.getItem('AUTHENTICATED') );// we store a boolean

const [loading, setLoading] = useState(true);


 //login function
 const login =  async (values) => {
  //  await StudentApi.getCsrf();//first call to csrf
   return StudentApi.login(values)//second call to send login data
 };
 
 
//logout function 
const logout =   () => {
       localStorage.removeItem('token');
        localStorage.removeItem('AUTHENTICATED');
       setUser({});
       console.log('herroo');
       setauthenticated(false);

};

 //setauth
 const setauthenticated = (isauthenticated)=>{
   _setauthenticated(isauthenticated);
  //  window.localStorage.setItem('AUTHENTICATED', JSON.stringify(isauthenticated));
   window.localStorage.setItem('AUTHENTICATED', isauthenticated);
 }

 const setToken = (token) => {
   window.localStorage.setItem('token', token);
 };

 // Fetch user automatically when app starts
  useEffect(() => {
    if (authenticated) {
      StudentApi.getUser()
        .then(({ data }) => {
          setUser(data);
        })
        .catch(() => {
          logout();
        })
        .finally(() => {
          setLoading(false);
        });
    } else {
      setLoading(false);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [authenticated]);

  return (
    <UserStateContext.Provider value={{
        user,
        authenticated, 
        setauthenticated,
        setUser,
        login,
        logout,
        setToken,
        loading,
        
    }}>
        
        {children}
     </UserStateContext.Provider>
  )
}



export default StudentContext ;



