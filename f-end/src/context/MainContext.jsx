//import React from 'react'

import { createContext,useContext } from "react"
import { useState } from "react";
import { axiosClient } from "../utils/axiosClient";
import { useEffect } from "react";
import LoaderComponent from "../components/LoaderComponent";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
//import { fetchProfile } from "./MainContext";


export const mainContext =createContext()
export const useMainContext = ()=> useContext(mainContext)


export const MainContextProvider = ({children}) => {

   const [user,setUser] = useState(null)
   const [loading,setLoading] = useState(true)
   const [task,setTask] = useState([])
   const navigate = useNavigate()
  
   const fetchAllTasks = async () => {
      try {
         
       const response = await axiosClient.get("/all-tasks",{
          headers: {
            user: localStorage.getItem("user") ||''
          }
        })
  
        const data = await response.data
        setTask(data)
       }catch (error) {
         toast.error(error?.response?.data?.error||error.message)
      }
  
    }
   const logoutHandler = () => {
    localStorage.removeItem("user")
    toast.success("Logout Successfully")
    navigate("/login")
    setUser(null)
   }

   const fetchProfile = async () => {
  try {
    setLoading(true);

    const token = localStorage.getItem("user");

    if (!token) {
  setUser(null);   // <-- add this
  setLoading(false);
  return;
}

    const response = await axiosClient.get("/profile", {
      headers: {
        user: token,
      },
    });

    setUser(response.data);
    console.log("Profile Data:", response.data);

    await fetchAllTasks()
  } catch (error) {
    console.log(error);
  } finally {
    setLoading(false);
  }
};

  useEffect(() => {
    fetchProfile()

}, []);

 if(loading){
  return <div className="min-h-screen flex items-center justify-center">
     
         <LoaderComponent />
    </div>
 }

 console.log("User State:", user);
   console.log("Tasks State:", task); 

  return (
     <mainContext.Provider value={{ user,logoutHandler,fetchProfile,fetchAllTasks,task}}>{children}</mainContext.Provider>
  )
}
  