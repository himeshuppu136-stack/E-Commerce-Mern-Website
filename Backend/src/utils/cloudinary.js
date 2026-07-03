import { v2 as cloudinary } from 'cloudinary';
import dotenv from "dotenv"
import fs from "fs"

dotenv.config()

cloudinary.config({ 
        cloud_name: process.env.CLOUD_NAME,
        api_key: process.env.CLOUDINARY_API_KEY, 
        api_secret: process.env.CLOUDINARY_API_SECRET
});

const uploadCloundinary = async (localFile) => {
    try {
        if(!localFile) return null;
        const res = await cloudinary.uploader.upload(localFile,{resource_type : "auto"})
        fs.unlinkSync(localFile)
        return res
    } catch (error) {
        fs.unlinkSync(localFile);
        return null;
    }
}

export {uploadCloundinary}