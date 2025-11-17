"use client"
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader } from "lucide-react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { z } from "zod";

import { useUserContext } from "../../context/studentContextProv";
import { ADMIN_DASHBOARD_ROUTE, STUDENT_DASHBOARD_ROUTE, TEACHER_DASHBOARD_ROUTE } from "../../router/RouteConstants";
import { Button } from "../ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage
} from "../ui/form";
import { Input } from "../ui/input";


//from schema 
const formSchema = z.object({
  email: z.email("email invalid").min(2).max(50),
  password: z.string().min(8).max(20)
})



const UserLogin = () => {


//destructuring from Student Context
  const {login,setauthenticated,setUser,setToken} = useUserContext();

 //useNavigate
  const navigate = useNavigate() ;

   
    // 1. Define your form.
  const form = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      password:""
    },
  })


     //destructuring //////////////////////
    const {setError, formState:{isSubmitting}} = form 
   



  // 2. Define a submit handler.
   const onSubmit = async (values) => { 
      
     await login(values).then(
      ({status,data}) => {
      
       if(status === 204 || status === 200)//here we get 200 because we're using creatToken() in the auth controller 
        {
        // window.localStorage.setItem('ACCESS_TOKEN', 'test'); we don't need this anymore  
        setToken(data.token); //set the token in local storage
        setauthenticated(true)
        setUser(data.user);
        

     const { role } = data.user; 
     
     switch (role){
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

        // navigate(STUDENT_DASHBOARD_ROUTE);

       }
      })
     .catch( ({response}) => {
        
        //this sets the error in the field name , in here it is the email .
        setError('email',{
         message: response.data.errors.email.join()
        })

         

         })

   
  
  }



  return (
     
     <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email</FormLabel>
              <FormControl>
                <Input placeholder="Email" {...field} />
              </FormControl>
             
              <FormMessage />
            </FormItem>
        
          )}
        />
        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Password</FormLabel>
              <FormControl>
                <Input type={'password'} placeholder="Password" {...field} />
              </FormControl>
              
              <FormMessage />
            </FormItem>
        
          )}
        />
        <Button type="submit" disabled ={isSubmitting} >
          {isSubmitting && <Loader className="mx-2 my-2 animate-spin" />} Login
        </Button>
      </form>
    </Form>
  )
  


}

export default UserLogin