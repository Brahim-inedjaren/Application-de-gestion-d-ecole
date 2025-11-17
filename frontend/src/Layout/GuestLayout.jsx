import { Loader } from "lucide-react";
import { useEffect } from "react";
import { Link, Outlet, useNavigate } from "react-router-dom";
import Logo from "../components/ui/Logo";
import { useUserContext } from "../context/studentContextProv";
import { ADMIN_DASHBOARD_ROUTE, STUDENT_DASHBOARD_ROUTE, TEACHER_DASHBOARD_ROUTE } from "../router/RouteConstants";

const GuestLayout = () => {
  const navigate = useNavigate();

//destructuring things we need from context .
const {authenticated,user} = useUserContext();



// const {role} = user ;
// const role = user.role;
  useEffect( () => {
    console.log("authenticated:", authenticated);
      
   if (authenticated) {
    
// StudentApi.getUser().then(({data})=>{setUser(data)}).catch(()=>{console.log('error getting user data')});  
 
    
  
      switch (user.role){
           case "student":
           navigate(STUDENT_DASHBOARD_ROUTE);
           break;
           case "admin":
           navigate(ADMIN_DASHBOARD_ROUTE);
           break;
           case "teacher":
           navigate(TEACHER_DASHBOARD_ROUTE);
           break;
          }
        }
   
   // eslint-disable-next-line react-hooks/exhaustive-deps    
  },[user,authenticated])

 if(authenticated && !user.role) {
    return  <div className="flex justify-center items-center h-screen"> Loading ... <Loader className="animate-spin justify-center" /> </div> ; 
  }


  return (
    <>
     <header>
     
     <div
       className="items-center justify-between flex bg-gray-800 bg-opacity-90 px-12 py-1 mb-4 mx-auto shadow-2xl">
        <div className="text-2xl text-white font-semibold inline-flex items-center">
         <Logo/>
        </div>
        
        <div>
          <ul className="flex text-white">
            {/* <li className="ml-5 px-2 py-1"> <Link to={'/'}>Home page</Link> </li> */}
            <li className="ml-5 px-2 py-1"> <Link  to={'/login'}>login</Link> </li>
            {/* <li className="ml-5 px-2 py-1"> <Link  to={'/register'}>Register</Link></li>
            <li className="ml-5 px-2 py-1"> <Link  to={'/users'}>Users</Link></li> */}
            <li className="ml-5 px-2 py-1"> Dark mode</li>
          </ul>
        </div>
      </div>
    </header>
      
       <main  className="
    mx-auto
    w-full
    max-w-full
    sm:max-w-screen-sm
    md:max-w-screen-md
    lg:max-w-screen-lg
    xl:max-w-screen-xl
    2xl:max-w-screen-2xl
    px-4
  ">
    
      <Outlet/>
    </main>
     
    </>
    
  )
}

export default GuestLayout