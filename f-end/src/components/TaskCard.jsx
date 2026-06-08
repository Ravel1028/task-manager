//import React from 'react'
//import { FaArrowRight } from "react-icons/fa"
import {useEffect, useState } from "react";
import Aos from "aos";
import { animations, taskCategories } from "../utils/constant";
import TaskViewModel from "./TaskViewModel";

const TaskCard = ({data}) => {

       const category = data.category;
       const categoryClasses = taskCategories[category];
                const [animation] = useState(() => Math.floor(Math.random() * animations.length));

                  useEffect(()=>{
                          Aos.init();
                          Aos.refresh
                     },[])

  return (
     <>
         <div className="w-full bg-white rounded shadow py-3 px-3" data-aos={animations[animation]}>
        
        <p className="text-3xl font-bold capitalize">{data.title}</p>
      
         <p className="font-semibold text-normal text-zinc-400 py-2 bg-gray-100
          rounded-2xl px-3 "> {data.description}</p>

        <div className="py-3 flex justify-between  items-center ">
           <span className={`${categoryClasses} capitalize`}>{category}</span>
             
             <TaskViewModel id ={data._id}/>
              
           </div>
           
        </div> 
     </>
  )
}

export default TaskCard