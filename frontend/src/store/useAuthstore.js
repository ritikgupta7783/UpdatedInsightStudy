import {create} from "zustand";
import axiosInstance from "../lib/axios.js";
import toast from "react-hot-toast";
// import transporter from "../../../backend/src/lib/emailService.js";


export const useAuthStore = create((set,get) => ({
    authUser:null,
    isSigningUp:false,
    isLoggingIn:false,
    isCheckingAuth:true,
    isSendotp:false,
    isVerifyingOtp:false,
    ishandlingContactUs:false,

    checkauth: async ()=>{
        try {
            const res=await axiosInstance.get("/auth/check");
            set({authUser:res.data})
        } catch (error) {
            console.log("error in useAuthStore.js/checkauth",error);
            set({authUser:null})
        } finally{
            set({isCheckingAuth:false})
        }
    },

    signup:async(data)=>{
        set({isSigningUp:true})
        try {
            const res=await axiosInstance.post("/auth/signup",data);
            // set({authUser:res.data})
            toast.success("otp sent to your email id")
            //del later
            console.log("signup response",res.data);
            return true;
        } catch (error) {
            console.log("error in useAuthStore.js/signup",error);
            toast.error(error.response.data.message);
        }finally{
            set({isSigningUp:false})
        }
    },

    login:async(data)=>{
        set({isLoggingIn:true})
        try {
            const res=await axiosInstance.post("/auth/login",data);
            set({authUser:res.data})
            toast.success("login successful")
            //del later
            console.log("login response",res.data);
            
        } catch (error) {
            console.log("error in useAuthStore.js/login",error);
            set({authUser:null})
            toast.error(error.response.data.message);
        }finally{
            set({isLoggingIn:false})
        }
    },

    logout:async()=>{
        try {
            await axiosInstance.post("/auth/logout");
            set({authUser:null})
            toast.success("logout successful")
        } catch (error) {
            console.log("error in useAuthStore.js/logout",error);
            toast.error("error in logging out")
        }
    },

    sendotp:async()=>{
        set({isSendotp:true})
        try {
            await axiosInstance.post("/auth/signup/request-otp");
            toast.success("otp sent to your email id")
            set({isSendotp:true})
        } catch (error) {
            console.log("error in useAuthStore.js/sendotp",error);
            toast.error("error in sending otp")
        }
        finally{
            set({isSendotp:false})
        }
    },

    verifyotp:async(data)=>{
        set({isVerifyingOtp:true})
        try {
            console.log(typeof(data));
            const res=await axiosInstance.post("/auth/signup/verify-otp",data);
            set({authUser:res.data})
            toast.success("email verified sucessfully")
        } catch (error) {
            console.log("error in useAuthStore.js/verifyotp",error);
            toast.error("error in verifying otp")
        }
        finally{
            set({isVerifyingOtp:false})
        }
    },
    
    handlecontactus:async(data)=>{
        console
        set({ishandlingContactUs:true})
        try{
            const res=await axiosInstance.post("/auth/contact",data);
            toast.success("email sent successfully")
            return res.data;
        }catch(error){
            console.log("error in useAuthStore.js/handlecontactus",error);
            toast.error("error in sending email")
        }finally{
            set({ishandlingContactUs:false})
        }
    }

}));



