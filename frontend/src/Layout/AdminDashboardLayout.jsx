import { Gauge, Loader, User, UserPlus } from "lucide-react";
// import { useState } from "react";
import { Link, Outlet } from "react-router-dom";

import Logo from "../components/ui/Logo";
import { Separator } from "../components/ui/separator";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger
} from "../components/ui/sidebar";
import { useUserContext } from "../context/studentContextProv";
import { ADMIN_DASHBOARD_ROUTE } from "../router/RouteConstants";
import AdminAdministrationSideBar from "./administration/AdminAdministrationSideBar";
import StudentDropDownMenu from "./StudentDropDownMenu";


const AdminDashboardLayout = () => {
  
//destructuring things we need from context .
const {user} = useUserContext();

// const [isLoading, setIsLoading] = useState(true);
 // console.log(typeof authenticated);
  
//  const navigate = useNavigate() ;
  
  
  //authentication
//   useEffect( 
//       () => {
        
    
//   if(!authenticated)
//     {
//        navigate(LOGIN_ROUTE);
//      }
     
//      else{
//       //if authenticated is true then we will fetch user data from api.
//       setIsLoading(false);
// //  getting user data from api 
//    StudentApi.getUser()
//    .then(({data})=>{
//     // console.log(data)
//    setUser(data)
//   //  setauthenticated()
//      })
//    .catch(()=>{
//       contextLogout();
//       // navigate(LOGIN_ROUTE); we removed this becaused we are listening to authenticated changes in useEffect.
//      })
     
//      switch (user.role){
//                 case "student":
//                 navigate(STUDENT_DASHBOARD_ROUTE);
//                 break;
//                 case "admin":
//                 navigate(ADMIN_DASHBOARD_ROUTE);
//                 break;
//                 case "teacher":
//                 navigate(TEACHER_DASHBOARD_ROUTE);
//                 break;
//                }

//      }

     
// // eslint-disable-next-line react-hooks/exhaustive-deps
// }, [user.role] )

// // i don't need this beacause i moved it to drop down 
// // //logout function
// // const logout = async()=>{
// // StudentApi.logout().then(()=>{
// //   contextLogout();
// //   navigate(LOGIN_ROUTE);
// // }
// // )
// // }

//to avoid showing the page if user is not authenticated or Role not found.
if(!user) {
  return <> <Loader className="animate-spin justify-center" /> </>;
}
      return (
    
      
    <>
    
     <SidebarProvider >
     <AdminAdministrationSideBar className="hidden md:block"/>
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
            <li className=" ml-5 px-2 py-1 "> <Link className="flex" to={ADMIN_DASHBOARD_ROUTE}> <Gauge/> Dashboard </Link>  </li>
            
            <li className="ml-5 px-2 py-1 "> <Link  to={'/register'}>Register</Link></li>
            <li className="ml-5 px-2 py-1 "> <Link  to={'/users'}>user</Link></li>
            <li className="ml-5 px-2 py-1 "> <StudentDropDownMenu/>   </li> 
           
          </ul>
          {/* small screens */}
          </div>
          <div className="block lg:hidden">
            <ul className=" flex items-center flex-wrap gap-x-4 text-white ">
            <li className=" ml-5 px-2 py-1 "> <Link className="flex" to={ADMIN_DASHBOARD_ROUTE}> <Gauge/> </Link>  </li>
            
            <li className="ml-5 px-2 py-1 "> <Link  to={'/register'}><UserPlus/></Link></li>
            <li className="ml-5 px-2 py-1 "> <Link  to={'/users'}><User/></Link></li> 
            <li className="ml-5 px-2 py-1 "> <StudentDropDownMenu/></li>
            </ul>
          </div>

        </div>
      </div>
    </header>


       <main className="flex flex-1 flex-col  items-center p-5 " >
    <div className=" w-full
    max-w-[1500px]
    mx-auto
    border
    border-gray-200
    overflow-x-hidden
    box-border
    break-words
    whitespace-normal">
      <Outlet />
    </div>
  
    </main>
   </SidebarInset>
    </SidebarProvider>  


    
    </>
    
  )
}

export default AdminDashboardLayout









