import TaskCard from "../components/TaskCard"
import { CiSearch } from "react-icons/ci"
//import { toast } from "react-toastify"
//import { axiosClient } from "../utils/axiosClient"
//import { useState } from "react"
//import { useEffect } from "react"
import { useMainContext } from "../context/MainContext"
import { useState } from "react"

const Dashboard = () => {
  
  const { task } = useMainContext()
 
           const [search, setSearch] = useState('');

const filterResults =
  search.length > 0
    ? task.filter((cur) => {
        const x = search.trim().toLowerCase();
        const y = cur.title.trim().toLowerCase();
        const z = cur.description.trim().toLowerCase();

        return (
          y.includes(x) ||
          y.startsWith(x) ||
          y.endsWith(x) ||
          z.includes(x) ||
          z.startsWith(x) ||
          z.endsWith(x)
        );
      })
    : task;
  return (
 <>

      <div className="mb-3 flex item-center justify-center bg-white hover:shadow
      outline-none px-10">
        <CiSearch className="text-2xl "/><input onChange ={(e)=> setSearch(e.target.value)} value ={search} type="text" className="w-full py-3
        outline-none px-4" placeholder="Search tasks..." />
      </div>

       <div className="grid grid-cols-3 gap-4 w-[80%] mx-auto py-8">

        {
              filterResults.length > 0? filterResults.map((cur, i) => {
             return <TaskCard data={cur} key={i} />;
            }):
             <>
                 <div className="col-span-3 text-center">
                 <h1 className="text-center text-3xl font-black">
                No Tasks Found
        </h1>
      </div>
      </>
    
}
       </div>
  </>
  )
}

export default Dashboard