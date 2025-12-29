import express from 'express'
import {getUserMessages, getUsersForSidebar, sendMessage} from '../controllers/userMessage.controller.js'
import { protectRoute } from '../middlewares/auth.middleware.js'
const messageRouter = express.Router()

messageRouter.get('/users',protectRoute,getUsersForSidebar)
messageRouter.get('/:id',protectRoute,getUserMessages)
messageRouter.post('/send/:id',protectRoute,sendMessage)
export default messageRouter
