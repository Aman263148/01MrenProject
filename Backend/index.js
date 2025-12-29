import bodyParser from 'body-parser'
import { app, server } from './src/config/socket.io.js'
import dotenv from 'dotenv'
import cookieParser from 'cookie-parser'
import cors from 'cors'
import { dataBaseConnection } from './src/connection/db.connection.js'
import authRouter from './src/routers/userAuth.route.js'
import messageRouter from './src/routers/userMessage.route.js'
import path from 'path'


dotenv.config()



app.use(bodyParser.json({ limit: "10mb" }))
app.use(bodyParser.urlencoded({ extended: true, limit: "10mb" }));
app.use(cookieParser())
const PORT = process.env.PORT || 5051
const db_url = process.env.db_url
const __dirname = path.resolve()
dataBaseConnection(db_url)
app.use(cors({
    origin: "http://localhost:5173",
    credentials:true
}))
app.use('/api/auth',authRouter)
app.use('/api/message',messageRouter)

if(process.env.Node_env==="production"){
    app.use(express.static(path.join(__dirname,"../frontend/dist")))

    app.get("*",(req,res)=>{
        res.sendFile(path.join(__dirname,"../frontend","/dist","index.html"))
    })
}
server.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`)
})