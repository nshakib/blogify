import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();

const connectMongoDB = async()=>{
    try {
        await mongoose.connect(process.env.MONGO_URL || "");
        console.log("Connection created successfully")
    } catch (error) {
        console.error("Connection failed", error.message);
        process.exit(1);
    }
}

export default connectMongoDB;