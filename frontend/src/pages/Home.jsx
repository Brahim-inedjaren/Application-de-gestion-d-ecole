import { Button } from "@/components/ui/button";
import { useUserContext } from "../context/studentContextProv";
// import { useContext } from "react";
// import { UserStateContext } from '../context/studentContextProv';
const Home = () => {

    // const context =  useContext (UserStateContext)
    const context = useUserContext() ;
  
  return (<>

     {context.user.name} 
    <div className="flex min-h-svh flex-col items-center justify-center">
    <Button>Click me</Button>
    </div>
  </>
 
  )
}

export default Home
