import mongoose from 'mongoose'
export const dataBaseConnection = async(db_url)=>{
    try {
        mongoose.connect(db_url)
        console.log('DataBase Connected Successfully....')
    } catch (error) {
        console.log("Error in connecting DataBase... ",error)
    }
}