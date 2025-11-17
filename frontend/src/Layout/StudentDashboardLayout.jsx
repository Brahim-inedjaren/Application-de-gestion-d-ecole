import { Gauge, User, UserPlus } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, Outlet, useNavigate } from "react-router-dom";

import Logo from "../components/ui/Logo";
import { Separator } from "../components/ui/separator";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger
} from "../components/ui/sidebar";
import { useUserContext } from "../context/studentContextProv";
import StudentAdministrationSideBar from "../Layout/administration/StudentAdministrationSideBar";
import StudentDropDownMenu from "../Layout/StudentDropDownMenu";
import { LOGIN_ROUTE, STUDENT_DASHBOARD_ROUTE } from "../router/RouteConstants";
import StudentApi from "../services/api/student/StudentApi";


const StudentDashboardLayout = () => {
  
//destructuring things we need from context .
const {setUser,logout:contextLogout,authenticated} = useUserContext();

const [isLoading, setIsLoading] = useState(true);
 // console.log(typeof authenticated);
  
 const navigate = useNavigate() ;


 
  

  //authentication
  useEffect( 
      () => {
    
  if(!authenticated)
    {
       navigate(LOGIN_ROUTE);
     }
     
     else{
      setIsLoading(false);
//  getting user data from api 
   StudentApi.getUser()
   .then(({data})=>{
    // console.log(data)
   setUser(data)
  //  setauthenticated()
     })
   .catch(()=>{
      contextLogout();
      // navigate(LOGIN_ROUTE); we removed this becaused we are listening to authenticated changes in useEffect.
     })
     }
  
  
     
// eslint-disable-next-line react-hooks/exhaustive-deps
}, [authenticated,navigate] )

// i don't need this beacause i moved it to drop down 
// //logout function
// const logout = async()=>{
// StudentApi.logout().then(()=>{
//   contextLogout();
//   navigate(LOGIN_ROUTE);
// }
// )
// }

//to avoid showing the oage if user is not authenticated . 
if(isLoading){
  return <></>;
}
      return (
    
      
    <>
    {/* {JSON.stringify(user)} */}
     <SidebarProvider >
     <StudentAdministrationSideBar className="hidden md:block"/>
      <SidebarInset>
     <header  className="h-[100px]">
     <div
       className="items-center justify-between flex flex-wrap bg-gray-800  bg-opacity-90 px-12 py-1 mb-4 mx-auto shadow-2xl">
        <SidebarTrigger className="text-white p-2"/>
        <Separator orientation="vertical" className="mr-2 h-4" />
        <div className="flex-1 text-2xl text-white font-semibold inline-flex items-center">
         <Logo/>
        </div>
        
        <div>
          <div className="hidden lg:block">
            <ul className=" flex items-center flex-wrap gap-x-4 text-white ">
            <li className=" ml-5 px-2 py-1 "> <Link className="flex" to={STUDENT_DASHBOARD_ROUTE}> <Gauge/> Dashboard </Link>  </li>
            
            <li className="ml-5 px-2 py-1 "> <Link  to={'/register'}>Register</Link></li>
            <li className="ml-5 px-2 py-1 "> <Link  to={'/users'}>user</Link></li>
            <li className="ml-5 px-2 py-1 "> <StudentDropDownMenu/>   </li> 
           
          </ul>
          {/* small screens */}
          </div>
          <div className="block lg:hidden">
            <ul className=" flex items-center flex-wrap gap-x-4 text-white ">
            <li className=" ml-5 px-2 py-1 "> <Link className="flex" to={STUDENT_DASHBOARD_ROUTE}> <Gauge/> </Link>  </li>
            
            <li className="ml-5 px-2 py-1 "> <Link  to={'/register'}><UserPlus/></Link></li>
            <li className="ml-5 px-2 py-1 "> <Link  to={'/users'}><User/></Link></li> 
            <li className="ml-5 px-2 py-1 "> <StudentDropDownMenu/></li>
            </ul>
          </div>

        </div>
      </div>
    </header>
      
       <main className="flex flex-1 flex-col  items-center p-5 " >
    <div className=" w-full max-w-screen-xl mx-auto overflow-x-auto border border-gray-200">
      <Outlet />
    </div>
  
    </main>
   </SidebarInset>
    </SidebarProvider>  


    
    </>
    
  )
}

export default StudentDashboardLayout









