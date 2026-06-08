// 
//import React from 'react'
import  { useEffect } from 'react'
import { BrowserRouter, Routes, Route } from "react-router-dom"
import Dashboard from './pages/Dashboard'
import LoginPage from './pages/LoginPage'
import Register from './pages/Register'
import Navbar from './components/Navbar'
import Footer from "./components/Footer"
import ErrorPage from "./pages/ErrorPage"
import { MainContextProvider } from "./context/MainContext"
import { ToastContainer } from "react-toastify";
import ProtectedLayout from "./layout/protectedLayout";
import AddTaskPage from "./pages/AddTaskPage";
import Aos from 'aos'
import 'aos/dist/aos.css';

const App=()=> {

    useEffect(()=>{
         Aos.init();
         Aos.refresh
    },[])
    
  return (
    <>
    <BrowserRouter>
    <MainContextProvider>
      <ToastContainer/> 
   <div className="min-h-screen flex flex-col">
  <Navbar />

  <main >
    <Routes>
      <Route element={<ProtectedLayout />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/add-task" element={<AddTaskPage />} />
      </Route>

      <Route path="/register" element={<Register />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="*" element={<ErrorPage />} />
    </Routes>
  </main>

  <Footer />
</div>
  </MainContextProvider>
</BrowserRouter>
    </>
  )
}

export default App