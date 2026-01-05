"use client";
import Link from "next/link";
import React, { useEffect } from "react";
import {useRouter} from "next/navigation";
import axios from "axios";
import toast from "react-hot-toast";
import { set } from "mongoose";

export default function LoginPage() {
  const router = useRouter();
  const [user,setUser] = React.useState({
    email:"",
    password:""
  })

  const [buttonDisabled,setButtonDisabled] = React.useState(false)
  const [loading,setLoading] = React.useState(false)

  const onLogin = async()=>{
    try {
      setLoading(true) 
      const response = await axios.post("/api/users/login",user)
      console.log("Login success",response.data)
      toast.success("Login successful")
      router.push("/profile")

    } catch (error : any ) {
      log("Login failed",error.message)
      toast.error("Something went wrong")
    }finally{
      setLoading(false)
    }
  }

  useEffect(()=>{
    if(user.email.length>0 && user.password.length>0){
      setButtonDisabled(false) 
    }else{
      setButtonDisabled(true)
    }
  },[user])

  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2">
      <h1 className="">{loading ? "Processing" : "Login"}</h1>
      <hr/>
      <hr/>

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
      onClick={onLogin}>
        Login here
      </button>

      <Link href="/signup">Visit Signup page</Link>
    </div>
  );
}