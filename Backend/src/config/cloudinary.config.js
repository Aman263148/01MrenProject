import {v2 as cloudinary} from 'cloudinary'
import {config} from 'dotenv'
config()

cloudinary.config({
    cloud_name:process.env.COULD_NAME,
    api_key:process.env.COULD_API_KEY,
    api_secret:process.env.COULD_API_SECRET
});
export default cloudinary;