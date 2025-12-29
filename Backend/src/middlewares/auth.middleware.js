import jwt from "jsonwebtoken";
import User from "../models/usser.model.js";

export const protectRoute = async(req,res,next)=>{
    try {
        const token = req.cookies.token;
        if(!token){
            return res.status(401).json({message:"Unauthorized - No Token Provided"})
        }
        const decoded = jwt.verify(token, process.env.jwt_secret);

        if(!decoded){
            return res.status(401).json({message:"Unauthorized - Invelid Token"})
        }
        const user = await User.findById(decoded.userId)

        if(!user){
            return res.status(404).json({message:"User Not Found..."})
        }
        
        req.user = user
      
        next()
    } catch (error) {
        console.log("Error in Pretected Route (auth.middleware function) ",error.message)
        res.status(500).json({message:"Internal server Error"})
    }
    
}