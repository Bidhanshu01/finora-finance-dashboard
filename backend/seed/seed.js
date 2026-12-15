import mongoose from "mongoose";import bcrypt from "bcryptjs";import dotenv from "dotenv";
import {User,Product,Sale,Agent} from "../models/index.js";dotenv.config();
await mongoose.connect(process.env.MONGODB_URI||"mongodb://127.0.0.1:27017/urbancart");
await Promise.all([User.deleteMany({}),Product.deleteMany({}),Sale.deleteMany({}),Agent.deleteMany({})]);
const hash=await bcrypt.hash("UrbanCart123!",12);
await User.insertMany([{name:"Aarav Admin",email:"admin@urbancart.demo",password:hash,role:"admin"},{name:"Maya Manager",email:"manager@urbancart.demo",password:hash,role:"inventory_manager"},{name:"Riya Analyst",email:"analyst@urbancart.demo",password:hash,role:"analyst"}]);
const rows=[
["Velocity Running Shoes","UC-RUN-001","Footwear",4499,32,"M","Black"],["Core Training Tee","UC-TEE-002","Apparel",899,7,"L","Navy"],["Flex Gym Leggings","UC-LEG-003","Apparel",1599,18,"M","Charcoal"],["Sprint Shorts","UC-SHO-004","Apparel",1199,0,"L","Black"],["Trail Runner Pro","UC-RUN-005","Footwear",5299,14,"9","Grey"],["Urban Duffel Bag","UC-BAG-006","Accessories",1899,5,"One Size","Olive"],["Performance Hoodie","UC-HOO-007","Apparel",2799,26,"L","Stone"],["Everyday Cap","UC-CAP-008","Accessories",699,41,"One Size","White"],["Court Sneakers","UC-SNK-009","Footwear",3899,9,"8","White"],["Quick Dry Socks","UC-SOC-010","Accessories",399,80,"M","White"]];
const products=await Product.insertMany(rows.map(([name,sku,category,price,stock,size,color])=>({name,sku,category,price,stock,size,color,reorderLevel:10,description:`${name} from the UrbanCart sample collection.`})));
const sales=[];for(let i=0;i<28;i++){const p=products[i%products.length],quantity=(i%4)+1; sales.push({orderId:`UC-${1001+i}`,product:p._id,sku:p.sku,productName:p.name,quantity,unitPrice:p.price,total:p.price*quantity,soldAt:new Date(Date.now()-i*86400000)})}await Sale.insertMany(sales);
await Agent.create({name:"Demo read-only agent",apiKey:process.env.AGENT_API_KEY||"demo-agent-key-change-me",permissions:["products:read","inventory:read","sales:read"],active:true});
console.log("Seed complete");await mongoose.disconnect();
