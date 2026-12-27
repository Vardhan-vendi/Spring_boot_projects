import axios from "axios";
import { UserURI } from "../utils/Constants.js";

export const checkEmailAlreadyExists = async (email) => {
    const response = await axios.get(`${UserURI}/checkemail`, {
        params: {
            email: email
        }
    });

    return response.data;
};

export const registerUser = async (userInfo) => {
    const response = await axios.post(
        `${UserURI}/register`,
        userInfo
    );

    return response.data;
};
export const loginUser = async (userInfo) => {
    const response = await axios.post(
        `${UserURI}/login`,
        userInfo
    );

    return response.data;
};

export const getAllUsers = async ()=>{
    const response = await axios.get( `${UserURI}/allusers`);
    return response.data;

}

