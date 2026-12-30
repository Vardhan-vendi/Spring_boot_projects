import axios from "axios";
import { TaskURI } from "../utils/Constants.js"

export const createTask = async (task,createdBy)=>{
   const response = await axios.post(`${TaskURI}/newtask`,task,{
    params:{
        createdBy : createdBy
    }
   });
   return response.data
}


export const getAllTasks = async()=>{
    const res = await axios.get(`${TaskURI}/alltasks`);
    return res.data;
}