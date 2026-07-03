import axios from "axios";
import { createContext, useEffect, useState } from "react";

axios.defaults.withCredentials = true;
axios.defaults.baseURL = 'http://localhost:3000'
export const AuthContext = createContext();

export const AuthProvider = ({children}) => {
    const [user,setUser] = useState(null);
    const [loading,setLoading] = useState(true);

    useEffect(()=>{
        const checkAuth = async () => {
            try {
                const res = await axios.get('/user/getUser');
                if(res.data?.success){
                    setUser(res.data.data);
                }
            } catch (error) {
                setUser(null);
            }finally{
                setLoading(false);
            }
        }
        checkAuth();
    },[]);

    const signup = async (username,email,password,phoneno) =>{
        try {
            const res = await axios.post('/user/register',{username,email,password,phoneno});
            if(res.data?.success){
                return {success:true}
            }
        } catch (error) {
            return {
                success : false,
                message : error.response?.data?.message || "sign up failed"
            }
        }
    }

    const login = async (email,password) => {
        try {
            const res = await axios.post('/user/login',{email,password});
            if(res.data?.success){
                setUser(res.data.data);
                return {success:true}
            }
        } catch (error) {
            return {
                success : false,
                message : error?.response?.data?.message || "login failed"
            }
        }
    }

    const logout = async () => {
        try {
            const res = await axios.post('/user/logout');
            setUser(null);
        } catch (error) {
            console.error("logout failed",error);
        }
    }
    return(
        <AuthContext.Provider value = {{user,loading,login,signup,logout}}>
            {children}
        </AuthContext.Provider>
    )
}