import express from "express";
import cors from "cors";
import connectMongoDB from "./config/connection";
import authRoutes from "./routes/authRoutes";


const app = express();
app.use(cors({
      origin: 'http://localhost:5173', // or your frontend URL
      credentials: true
}));
app.use(express.json());
app.use("/api/auth", authRoutes);




app.listen(process.env.PORT || 5002, ()=>{
      connectMongoDB();
      console.log("Server is running on http://localhost:5002");
})