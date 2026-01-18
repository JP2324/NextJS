"use client"
import axios from "axios"
import { set } from "mongoose"
import Link from "next/link"
import React , {use, useEffect, useState} from "react"

export default function VerifyEmailPage() {
    const [token,setToken] = useState("")
    const [verified, setVerified] = useState(false)
    const [error,setError] = useState(false)

    const verifyUserEmail = async()=>{
        try {
            await axios.post('/api/users/verifyemail',{token})
            setVerified(true)

        } catch (error:any) {
            setError(true)
            console.log("Email verification failed",error)
        }
    }

    useEffect(()=>{
        const urlToken = window.location.search.split("=")[1]
        setToken(urlToken || "")
    },[])

    useEffect(()=>{
        if(token.length > 0){
            verifyUserEmail()
        }
    },[token])

    return( // ai suggestion , dont know what does it do 
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
            <h1>verify email</h1>
            <h2>
                {token ? `${token}` : "No token found in URL"}
            </h2>
            {verified && (
                <div className="p-6 bg-white rounded shadow-md">
                    <h2 className="text-2xl font-bold mb-4 text-green-600">Email Verified Successfully!</h2>
                    <p className="mb-4">Your email has been verified. You can now log in to your account.</p>
                    <Link href="/login" className="text-blue-500 underline">Go to Login</Link>
                </div>
            )}
            {error && (
                <div className="p-6 bg-white rounded shadow-md">
                    <h2 className="text-2xl font-bold mb-4 text-red-600">Email Verification Failed</h2>
                </div>
            )}
        </div>  
    )
}