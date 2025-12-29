import cloudinary from "../config/cloudinary.config.js"
import { getReceiverSocketId, io } from "../config/socket.io.js"
import Message from "../models/message.model.js"
import User from "../models/usser.model.js"

export const getUsersForSidebar = async(req,res)=>{
   try {
     const loggedInUserId = req.user._id
     const filteredUsers = await User.find({_id:{$ne:loggedInUserId}}).select("-password")
     
     res.status(200).json({success:true,message:`Hello ${loggedInUserId}, Send Message Now...`,filteredUsers})
   } catch (error) {
    res.status(400).json({success:false,message:`internat error... ${error.message}`})
    console.log("error in the GetUsersForSidebar Fuction in userMessage.controller file")
   }
} 

export const getUserMessages = async(req,res)=>{
    try {
        const {id:userToChatId} = req.params
        const myId = req.user._id
        const messages = await Message.find({
            $or:[
                {senderId:myId, receiverId:userToChatId},
                {senderId:userToChatId, receiverId:myId}
            ]
        })
        
        res.status(200).json({success:true,message:`your all Messages here...`,messages})
    } catch (error) {
        res.status(400).json({success:false,message:`internat error... ${error.message}`})
        console.log("error in the getUserMessages Fuction in userMessage.controller file")
    }
}


export const sendMessage = async(req,res)=>{
    try {
        const {text,image}=req.body
        const senderId = req.user._id
        
        const {id:receiverId} = req.params
        let imageUrl;
        if(image){
            // sendinging image 
            const uploadResponse = await cloudinary.uploader.upload(image)
            imageUrl=uploadResponse.secure_url;
        }

        const newMessage = new Message({
            senderId,
            receiverId,
            text,
            image:imageUrl
        })
        await newMessage.save()

        const receiverSocketId = getReceiverSocketId(receiverId)
        if(receiverSocketId){
            io.to(receiverSocketId).emit("newMessage",newMessage)
        }

        // const senderSocketId = getReceiverSocketId(senderId)
        // if(senderSocketId){
        //     io.to(senderSocketId).emit("newMessage",newMessage)
        // }
        res.status(200).json({success:true,message:`your sended Message here...`,newMessage})

    } catch (error) {
        res.status(400).json({success:false,message:`internat error... ${error.message}`})
        console.log("error in the sendMessage Fuction in userMessage.controller file",error)
    }
}

