import { create } from "zustand";
import toast from "react-hot-toast";
import { axiosInstance } from "../lib/axios";
import { useAuthStore } from "./useAuthStore";

export const useChatStore = create((set,get)=>({
    messages :[],
    Users:[],
    selectedUser:null,
    isUserLoading:false,
    isMessagesLoading:false,

    getUsers:async()=>{
        set({isUserLoading:true})
        try {
            const res = await axiosInstance.get('/message/users')
           set({Users:res.data.filteredUsers}) 
            
        } catch (error) {
            console.log("Error in getUsers function in the userChatStore.",error.message)
            toast.error(error.message)
        }finally{
            set({isUserLoading:false})
        }
    },





    getMessages:async(userId)=>{
        
        set({isMessagesLoading:true})
        
        try {
            const res = await axiosInstance.get(`/message/${userId}`)
            
            set({messages:res.data.messages}) 
            
            
        } catch (error) {
            console.log("Error in getMessages function in the userChatStore.",error.message)
            toast.error(error.message)
        }finally{
            
            set({isMessagesLoading:false})
        }
    },


    setSelectedUser:(user)=>{
        set({selectedUser:user})
        
    },
    closeSelectedUser:()=>{
        set({selectedUser:null})
        
    },
    sendMessage: async(data)=>{
        set({isMessagesLoading:true})
        const {selectedUser,messages} = get()
        try {
            const res = await axiosInstance.post(`/message/send/${selectedUser._id}`,data)
           
            set({messages:[...messages,res.data]})

        } catch (error) {
            console.log("Error in sendMessages function in the userChatStore.",error.message)
            toast.error(error.message)
        }finally{
            set({isMessagesLoading:false})
        }
    },

    subscribeToMessage: ()=>{
        const {selectedUser} = get()

        if(!selectedUser){
            return;
        }
        const socket = useAuthStore.getState().socket

        socket.on("newMessage",(newMessage)=>{
            if(newMessage.senderId!==selectedUser._id) return;
            set({
                messages:[...get().messages,newMessage]
            })
        })
    },

    unsubscribeFromMessage: ()=>{
        const socket = useAuthStore.getState().socket
        socket.off("newMessage")
    }

}))