import { Link, Outlet } from "react-router-dom";
import Logo from "../components/ui/Logo";
const Layout = () => {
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
            <li className="ml-5 px-2 py-1"> <Link to={'/'}>Home page</Link> </li>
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

export default Layout