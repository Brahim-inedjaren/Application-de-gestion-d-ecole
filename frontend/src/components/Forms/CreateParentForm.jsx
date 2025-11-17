"use client"
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader } from "lucide-react";
import { useForm } from "react-hook-form";
// import { useNavigate } from "react-router-dom";
import { z } from "zod";

import ParentApi from "../../services/Parent"; // Import the Parent API service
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
import { RadioGroup, RadioGroupItem } from "../ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
// import { Toaster } from "../ui/sonner";
import { toast } from "sonner";
import { Textarea } from "../ui/textarea";
//from schema 
const formSchema = z.object({
 firstname: z.string().max(50),
  lastname: z.string().max(50),
  date_of_birth: z.string(),
  gender: z.string().max(1),
  blood_type: z.string(),
  address: z.string().max(255),
  phone: z.string().max(10),
  email: z.string().max(30),
  password: z.string().max(30),
})



const CreateParentForm = () => {


//destructuring from Student Context
  

 //useNavigate
  // const navigate = useNavigate() ;

   
    // 1. Define your form.
  const form = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: { 
firstname: '',
  lastname: '',
  date_of_birth: '',
  gender: '',
  blood_type: '',
  address: '',
  phone: '',
  email: '',
  password: ''

    }, //fill it with default values  
  })


     //destructuring //////////////////////
    const { formState:{isSubmitting},reset,setError } = form



  // 2. Define a submit handler.
   const onSubmit = async (values) => { 
      //  console.log('hi', values);
      
  

     await ParentApi.Create(values)
     .then((res) => {
       
      if(res.status === 200 || res.status === 201) //here we get 200 because we're using creatToken() in the auth controller
      {
        // console.log(res.data,"created successfully");

        // Reset the form after successful submission
         toast.success("Parent created successfully");
         reset(); 
        
        // console.log("created successfully" , data);
      }
    })
    .catch((error) => {
console.log(error);
        Object.entries(error.response.data.errors).forEach((res) => {

          const [field, messages] = res; 

        setError(field,{
         message: messages.join()
        })
        }
      )
        // this sets the error in the field name , in here it is the email .
         
         }
        )

   }



  return (
     <>
    {/* // firstname */}
     <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        
        <FormField
          control={form.control}
          name="firstname"
          render={({ field }) => (
            <FormItem>
              <FormLabel>First Name</FormLabel>
              <FormControl>
                <Input placeholder="First Name" {...field} />
              </FormControl>
             
              <FormMessage />
            </FormItem>
        
          )}
        />

        {/* lastname */}
        <FormField
          control={form.control}
          name="lastname"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Last Name</FormLabel>
              <FormControl>
                <Input  placeholder="Last Name" {...field} />
              </FormControl>
              
              <FormMessage />
            </FormItem>
        
          )}
        />
        {/* date of birth  */}

        <FormField
          control={form.control}
          name="date_of_birth"
          render={({field}) => (
            <FormItem>
              <FormLabel>Date of birth</FormLabel>
              <FormControl>
                <Input type={'date'} placeholder="Date of birth" {...field} />
              </FormControl>
              <FormMessage/>
            </FormItem>
          )}
        />

        {/* gender */}
        <FormField
          control={form.control}
          name="gender"
          render={({field}) => (
            <FormItem className="space-y-3">
              <FormLabel>Gender</FormLabel>
              <FormControl>
                <RadioGroup
                  onValueChange={field.onChange}
                  defaultValue={field.value}
                  className="flex flex-col space-y-1"
                >
                  <FormItem className="flex items-center space-x-3 space-y-0">
                    <FormControl>
                      <RadioGroupItem value="m"/>
                    </FormControl>
                    <FormLabel className="font-normal">
                      Male
                    </FormLabel>
                  </FormItem>
                  <FormItem className="flex items-center space-x-3 space-y-0">
                    <FormControl>
                      <RadioGroupItem value="f"/>
                    </FormControl>
                    <FormLabel className="font-normal">
                      Female
                    </FormLabel>
                  </FormItem>
                </RadioGroup>
              </FormControl>
              <FormMessage/>
            </FormItem>
          )}
        />
      
        
        {/* blood_type */}
        <FormField
          control={form.control}
          name="blood_type"
          render={({field}) => (
            <FormItem>
              <FormLabel>Blood Type</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Select Blood Type"/>
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {['O-', 'O+', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-'].map((bloodType, key) =>
                    <SelectItem key={key} value={bloodType}>{bloodType}</SelectItem>)
                  }
                </SelectContent>
              </Select>
              <FormMessage/>
            </FormItem>
          )}
        />

        {/* address */}
          <FormField
          control={form.control}
          name="address"
          render={({field}) => (
            <FormItem>
              <FormLabel>Address</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="Address"
                  className="resize-none"
                  {...field}
                />
              </FormControl>
              <FormMessage/>
            </FormItem>
          )}
        />

        {/* phone */}
        <FormField
          control={form.control}
          name="phone"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Phone</FormLabel>
              <FormControl>
                <Input  placeholder="Phone" {...field} />
              </FormControl>

              <FormMessage />
              </FormItem>

          )}
        />
        {/* email */}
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
        <Input type="password" placeholder="Password" {...field} />
      </FormControl>
      <FormMessage />
    </FormItem>
  )}
/>
        <Button type="submit"  >
          {isSubmitting && <Loader className="mx-2 my-2 animate-spin" />} Create
        </Button>
      </form>
    </Form>
   </> 
  )
  


}

export default CreateParentForm;



