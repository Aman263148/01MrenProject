import {create} from 'zustand'
import { axiosInstance } from '../lib/axios.js'
import toast from 'react-hot-toast'
import {io} from 'socket.io-client'
const baseUrl = import.meta.env.MODE === "development"?"http://localhost:5000/":"/"
export const useAuthStore = create((set,get)=>({
    authUser:null,
    isSigningUp:false,
    isLoggingIn:false,
    isUpdatingProfile:false,
    onlineUsers:[],
    isCheckingAuth:true,
    socket:null,
    checkAuth: async () => {
    try {
        const res = await axiosInstance.get("/auth/check")
        set({ authUser: res.data })
         get().connectSocket()
    } catch (error) {
        console.log(
            "Auth check failed:",
            error.response?.data?.message || error.message
        )
        set({ authUser: null })
    } finally {
        set({ isCheckingAuth: false })
    }
},

    singup: async(data) => {
        set({isSigningUp:true})
        try {
            
            const res = await axiosInstance.post('/auth/sign-in',data)
            
            set({authUser:res.data})
            toast.success(res.data.message)
             get().connectSocket()
            
        } catch (error) {
            toast.error(error.message)
            console.log("error in signup function in useAuthStore")
        }finally{
            set({isSigningUp:false})
        }
    },
    LogIn: async(data) => {
        set({isSigningUp:true})
        try {
            
            const res = await axiosInstance.post('/auth/log-in',data)
            console.log(res)
            set({authUser:res.data})
            toast.success(res.data.message)
            get().connectSocket()
        } catch (error) {
            toast.error(error.message)
            console.log("error in logIn function in useAuthStore")
        }finally{
            set({isSigningUp:false})
        }
    },
    LogOut: async() => {
        set({isSigningUp:true})
        try {
            
            const res = await axiosInstance.post('/auth/log-out')
            console.log(res)
            set({authUser:null})
            toast.success(res.data.message)
            get().disConnectSocket()
            
        } catch (error) {
            toast.error(error.message)
            console.log("error in logIn function in useAuthStore")
        }finally{
            set({isSigningUp:false})
        }
    },
    updateProfile: async(data)=>{
        set({isUpdatingProfile:true})
        try {
            console.log(data)
            const res = await axiosInstance.post('/auth/update-profile',data)
            console.log("AMAN",res)
            set({authUser:res.data})
            toast.success(res.data.message)
        } catch (error) {
            toast.error(error.message)
            console.log("error in updateProfile function in useAuthStore")
        }finally{
            set({isUpdatingProfile:false})
        }
    },
    connectSocket:()=>{
        const {authUser} = get()
        if(!authUser || get().socket?.connected) return;
        const socket  = io(baseUrl,{
            query:{
                userId:authUser._id,
            }
        })
        socket.connect()
        set({socket:socket})
        socket.on("getOnlineUsers",(usersIds)=>{
            set({onlineUsers:usersIds})
        })
    },
    disConnectSocket:()=>{
        if(get().socket?.connect) get().socket.disconnect()
    }

}))