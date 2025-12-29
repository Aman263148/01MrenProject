import express from 'express'
import { LogIn, LogOut, SignIn, updateProfile,checkAuth } from '../controllers/userAuth.controller.js'
import { protectRoute } from '../middlewares/auth.middleware.js'
const authRouter = express.Router()
authRouter.post('/sign-in',SignIn)
authRouter.post('/log-in',LogIn)
authRouter.post('/log-out',LogOut)

authRouter.post('/update-profile',protectRoute,updateProfile)
authRouter.get('/check',protectRoute,checkAuth)
export default authRouter