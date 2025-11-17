import { createContext, useContext } from "react";

export const UserStateContext = createContext({
     user: {},
     authenticated: false,
     setauthenticated: ()=>{},
     setUser: () => {},
     login:  () => {},
     logout:  () => {},
     setToken: () => {},
})

 


export const useUserContext = () => useContext(UserStateContext);







