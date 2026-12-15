import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import rateLimit from "express-rate-limit";
import authRoutes from "./routes/auth.js";
import productRoutes from "./routes/products.js";
import inventoryRoutes from "./routes/inventory.js";
import salesRoutes from "./routes/sales.js";
import agentRoutes from "./routes/agent.js";
import promptRoutes from "./routes/prompt.js";
import { errorHandler } from "./middleware/error.js";
dotenv.config();
const app = express();
app.use(cors({ origin: process.env.CLIENT_URL || "http://localhost:5173" }));
app.use(express.json({limit:"2mb"}));
app.use("/api/auth", rateLimit({windowMs:15*60*1000,max:30}), authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/inventory", inventoryRoutes);
app.use("/api/sales", salesRoutes);
app.use("/api/agent", agentRoutes);
app.use("/api/assistant", rateLimit({windowMs:60*1000,max:20}), promptRoutes);
app.get("/api/health", (_,res)=>res.json({success:true,service:"UrbanCart API",time:new Date().toISOString()}));
app.use(errorHandler);
const port=process.env.PORT || 5000;
mongoose.connect(process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/urbancart")
 .then(()=>app.listen(port,()=>console.log(`UrbanCart API running on ${port}`)))
 .catch(err=>{console.error("MongoDB connection failed:",err.message);process.exit(1)});
