import User from "../models/usser.model.js"
import { gentoken } from "../utils/cookie.utils.js"
import { comparePassword, hashPassword } from "../utils/hashPassword.utils.js"
import dotenv from 'dotenv'
import cloudinary from "../config/cloudinary.config.js"
dotenv.config()


export const SignIn = async(req,res)=>{
    const {fullName,email,password} = req.body
    try {
        // Check for Validation
        if(!fullName || !email || !password){
            return  res.status(400).json({success:false,message:"All fields are required..."})
        }
        if(password.length<6){
            return res.status(400).json({success:false,message:"Password must have 6 character.."})
        }

        // Checking For User Allready exist or Not...
        const user = await User.findOne({email})
        if(user){
            return res.status(400).json({success:false,message:"User allready exist Log-in Now..."})
        }

        // hasing the Password
        const hash = await hashPassword(password)

        // creating user in DataBase
        const newUser = await User.create({
            email,
            fullName,
            password:hash
        })

        // creating cookie
         gentoken(newUser._id,res) 


        res.status(201).json({success:true,message:"User Created Successfully...",newUser})
    } catch (error) {
        console.log("Error in Sign-in Controller Function ",error.message)
        res.status(400).json({success:false,message:"Some Thing went wronge in Sign-in function..."})
    }
}

export const LogIn = async(req,res)=>{
    const {email,password} = req.body
    try {
        // Check for Validation
        if(!email || !password){
            return  res.status(400).json({success:false,message:"All fields are required..."})
        }

        // Checking For User Allready exist or Not...
        const user = await User.findOne({email})
        if(!user){
            return res.status(400).json({success:false,message:"Wronge Credintials..."})
        }

        // hasing the Password

        // checking the password is Correct or not
        const isMatch = await comparePassword(password,user.password)

        if(!isMatch){
            return res.status(400).json({success:false,message:"Wronge Credintials..."})
        }

        // creating cookie
         gentoken(user._id,res)

        res.status(201).json({success:true,message:`Welcome ${user.fullName}...`})



    } catch (error) {
        console.log("Error in Log-in Controller Function ",error.message)
        res.status(400).json({success:false,message:"Some Thing went wronge in login function..."})
    }
    
    
}


export const LogOut = (req,res)=>{
    try {
        res.cookie("token","",{maxAge:0})
        res.status(200).json({success:true,message:"Logout successfully..."})
    } catch (error) {
        console.log("Error in LogOut function ",error.message)
        res.status(500).json({message:"Internal server Error"})
    }
}


export const updateProfile = async(req,res)=>{
    
    try {
        const {profile} = req.body;
        const userId = req.user._id;
        if(!profile){
            return res.status(400).json({success:false,message:"Profile in required..."})
        } 
        const uploadResponse = await cloudinary.uploader.upload(profile)
        const updatedUser = await User.findByIdAndUpdate(userId,{profile:uploadResponse.secure_url},{new:true})
        res.status(200).json({success:true,message:'Profile Uploaded Successfully..',updatedUser})
    } catch (error) {
        console.log("Error In UpdateProfile function in userAuth.controller ",error.message)
        res.status(400).json({success:false,message:"Error In UpdateProfile function in userAuth.controller "})
    }

}

export const checkAuth = async(req,res)=>{
    try {
        const user = req.user 
        
        res.status(200).json(user)
    } catch (error) {
        console.log("Error in CkechAuth function in userAuthController..")
        res.status(400).json({message:"Error in CkechAuth function in userAuthController.."})
    }
}