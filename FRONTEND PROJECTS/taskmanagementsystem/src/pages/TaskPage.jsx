import { Plus, Search } from "lucide-react"
import CreateTask from "../components/CreateTask"
import { useEffect, useState } from "react"
import {Link} from 'react-router-dom'
import { getAllTasks } from "../service/TaskController";

const TaskPage = () => {
  const [tasks,setTasks] = useState([]);
  const [error,setError] = useState("")

  const fetchAllTasks = async()=>{
   try{
      setError("");
      let res = await getAllTasks();
      setTasks(res);
      console.log(tasks)

   }catch(err){
      setError(err)
   }

  
  }
  useEffect(()=>{
    fetchAllTasks();
  },[]);
  return (
    <div className="p-5 w-full h-full min-h-0 overflow-hidden flex flex-col gap-1">
      <div className="h-12 flex justify-between items center">
       <div className=" flex-1 flex justify-center items-center  gap-x-3">
         <input type="text" className="w-[70%] border-2 border-white rounded-4xl h-full pl-4 "/>
        <Search className="cursor-pointer "/>
       </div>
      <Link to='../create' className="w-fit border-2 rounded-3xl bg-blue-500 px-9 py-2 flex justify-center items-center gap-2 cursor-pointer ">
        <Plus />
         <button className=" font-[5px]">New</button>

      </Link>
      </div>
    <div className="flex-1 flex flex-col  overflow-scroll scrollbar-none gap-3 mt-5 ml-24 ">
      {
          tasks && (
            tasks.map(task => (
              <li 
                key={task.taskId}
               className="border flex items-center justify-start gap-3 w-[70%] p-3 rounded-2xl border-orange-100 hover:bg-gray-600 cursor-pointer">
                      <p>{task.taskId}</p>
                      <p>{task.title}</p>
                </li>
            ))
          )
      }
    </div>

    </div>
  )
}

export default TaskPage