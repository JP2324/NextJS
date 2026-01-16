"use client"
import axios from "axios";
import Link from "next/link";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import React,{useState} from "react";
import { link } from "fs";

export default function ProfilePage() {
  const router = useRouter();
  const [data, setData] = useState("nothing");

  const logout = async () => {
    try {
      await axios.get("/api/users/logout")
      toast.success("Logged out successfully");
      router.push("/login");


    } catch (error) {
      console.error("Logout failed:", error);
      toast.error("Logout failed. Please try again.");
    }
  }

  const getUserDetails = async () => {
    const res = await axios.get("/api/users/me");
    console.log(res.data);
    setData(res.data.data._id)
  }


  return (
    <div>
      <h1>User Profile</h1>
      <p>This is the profile page.</p>

      <h2>{data==="nothing" ? "Nothing" : <Link href={`/profile/${data}`}>{data}</Link>}
      </h2>

      <hr />
      <button
      className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700m mt-4"
      onClick={logout}
      >Logout </button>

      <hr />
      <button
      className="bg-green-600 text-white px-4 py-2 rounded hover:bg-blue-700m mt-4"
      onClick={getUserDetails}
      >User Data </button>

      
    </div>
  );
}
