
import { RouterProvider } from "react-router-dom";
import StudentContext from "../src/context/StudentContext";
import './App.css';
import { Toaster } from "./components/ui/sonner";
import { router } from "./router/index.jsx";

function App() {
  

  return (
    <>
    
    <StudentContext> 
      <RouterProvider router={router} />
     
    </StudentContext>
      <Toaster/>
   </>
      
  )
}

export default App
