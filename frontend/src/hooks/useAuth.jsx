import {create} from "zustand"
import {toast} from "react-hot-toast"
import { axiosInstance } from "../config/axiosInstance"
export const useAuth=create((set,get)=>({
    isLogin:false,
    isRegister:false,
    isFetching:false,
    isPredicting:false,
    isLogout:false,
    user:null,
    result:null,
    login:async(email,password,navigater)=>{
        try{
            set({isLogin:true});
            if(!email || !password)return toast.error("all field are required")
            let res=await axiosInstance.post("/auth/login",{email,password});
            localStorage.setItem("accessToken",res?.data?.access)    
            localStorage.setItem("refreshToken",res?.data?.refresh)
            toast.success("login successfully")
            navigater("/")
        }catch(err){
            toast.error(err?.response?.data?.message||err?.message||"something went wrong")
        }finally{
            set({isLogin:false})
        }
    },
    register:async(name,email,password)=>{
        try{
            set({isRegister:true})
            if(!name || !email || !password)return toast.error("All fields are required")
            let res=await axiosInstance.post("/auth/register",{email,password,name})
            toast.success("register successfully")
        }catch(err){
            toast.error(err?.response?.data?.message||err?.message||"something went wrong")
        }finally{
            set({isRegister:false})
        }
    },
    logout:async(navigater)=>{
        try{
            set({isLogout:true})
            let refresh=localStorage.getItem("refreshToken")
            let res=await axiosInstance.post("/auth/logout",{refresh})
            localStorage.clear()
            navigater("/login")
            set({user:null})
            toast.success("logout successfully")
        }catch(err){
            toast.error(err?.response?.data?.message||err?.message||"logout successfully")
        }finally{
            set({isLogout:false})
        }
    },
    getProfile:async()=>{
        try{
            set({isFetching:true})
            let res=await axiosInstance.get("/auth/get-me");
            set({user:res?.data?.user})
        }catch(err){
            toast.error(err?.response?.data?.message||err?.message||"something goes wrong")
        }finally{
            set({isFetching:false})
        }
    },
    predict:async(Pregnancies,BloodPresure,Glucose,skin_thickness,Insulin,BMI,diabetes_pedigree_func,age)=>{
        try{
            set({isPredicting:true})
            if(!BloodPresure || !Pregnancies || !Glucose || !skin_thickness || !Insulin || !BMI || !diabetes_pedigree_func || !age){
                return toast.error("all fields are required")
            }
            let res=await axiosInstance.post("/user/predict",{
                Pregnancies,BloodPresure,Glucose,skin_thickness,Insulin,BMI,diabetes_pedigree_func,age
            })
            console.log(res?.data)
            set({result:res?.data?.result})
        }catch(err){
            toast.error(err?.response?.data?.message||err?.message||"something goes wrong")
        }finally{
            set({isPredicting:false})
        }
    }
}))