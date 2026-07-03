import mongoose from "mongoose";

async function Connection() {
    try {
        await mongoose.connect(process.env.MONGODB_URL)
        console.log("MongoDB connected successfully")
    } catch (error) {
        console.log("Error while connecting to MongoDB database",error)
        process.exit(1);
    }
}

export default Connection