import axios from "axios";
import { USER_URI } from "../utils/constants.js";

export const checkEmailExist = (email) => {
  return axios.get(`${USER_URI}/get/check-email`, {
    params: {
      email: email,
    },
  });
};

export const register = (request) => {
  return axios.post(`${USER_URI}/register`, request);
};

export const login = (request) => {
  return axios.post(`${USER_URI}/login`, request);
};

export const getAllUsers = () => {
  return axios.get(`${USER_URI}/get/all`);
};

export const getUserById = (userId) => {
  return axios.get(`${USER_URI}/get/${userId}`);
};
export const getUserbyEmail = (email) => {
  return axios.get(`${USER_URI}/get/email/${email}`);
};

export const getUsersByRole= (role)=>{
     return axios.get(`${USER_URI}/get/role`,{
        params : {
            role : role,
        }
     });
}
export const getUsersByStatus= (status)=>{
     return axios.get(`${USER_URI}/get/status`,{
        params : {
            status : status,
        }
     });
}


export const updateUser = (userId, request) => {
  return axios.put(`${USER_URI}/update/${userId}`, request);
};

export const deleteUser = (userId) => {
  return axios.delete(`${USER_URI}/delete/${userId}`);
};