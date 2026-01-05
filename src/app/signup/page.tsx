"use client";
import Link from "next/link";
import React, { useEffect } from "react";
import {useRouter} from "next/navigation";
import axios from "axios";
import { set } from "mongoose";
import { toast } from "react-hot-toast";

export default function SignupPage() {
  const router = useRouter();
  const [user,setUser] = React.useState({
    email:"",
    password:"",
    name:""
  })

  const [buttonDisabled,setButtonDisabled] = React.useState(false)

  const [loading,setLoading] = React.useState(false)

  const onSignup = async()=>{
     try {
      setLoading(true)
      const response = await axios.post("/api/users/signup",user);
      console.log("Signup success",response.data);
      router.push("/login")

     } catch (error:any) {
        console.log("Signup failed",error.message);
        toast.error("Something went wrong")
     }finally{
      setLoading(false)
     }
  }

  useEffect(()=>{ // to enable button only when all fields are filled
    if(user.email.length>0 && user.password.length>0 && user.name.length>0){
      setButtonDisabled(false) 
    }else{
      setButtonDisabled(true)
    }
  },[user])

  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2">
      <h1 className="">{loading ? "Processing" : "Signup"}</h1>
      <hr/>
      <hr/>

      <label htmlFor="username">Username</label>
      <input 
      className="bg-amber-50 text-black rounded-lg focus:outline-none p-1.5" 
      type="text" 
      id="username"
      value={user.name}
      onChange={(e) => setUser({...user,name:e.target.value})}
      placeholder="username"
      />

      <label htmlFor="email">Email</label>
      <input 
      className="bg-amber-50 text-black rounded-lg focus:outline-none p-1.5" 
      type="email" 
      id="email"
      value={user.email}
      onChange={(e) => setUser({...user,email:e.target.value})}
      placeholder="email"
      />
      
      <label htmlFor="password">Password</label>
      <input 
      className="bg-amber-50 text-black rounded-lg focus:outline-none p-1.5" 
      type="password" 
      id="password"
      value={user.password}
      onChange={(e) => setUser({...user,password:e.target.value})}
      placeholder="password"
      />

      <button
      className="bg-blue-500 text-white rounded-lg px-4 py-2 mt-4 hover:bg-blue-600"
      onClick={onSignup}>
        {buttonDisabled ? "Fill all the fields" : "Signup"}
      </button>

      <Link href="/login">Visit login page</Link>
    </div>
  );
}