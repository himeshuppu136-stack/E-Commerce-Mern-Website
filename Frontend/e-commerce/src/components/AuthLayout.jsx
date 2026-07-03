import { useContext, useEffect } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Protected({children,authentication = false}){
    const {loading,user} = useContext(AuthContext);
    const navigate = useNavigate();
    const authStatus = user?true:false;
    useEffect(()=>{
        if(loading) return;
        if(authentication&&authStatus!=authentication){
            navigate("/login");
        }else if(!authentication&&authStatus){
            navigate("/")
        }
    },[authStatus,navigate,authentication,loading])
    return loading ? <h1>Loading....</h1> : <>{children}</>
}