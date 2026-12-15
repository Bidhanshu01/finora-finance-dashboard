import {Router} from "express";
import {Product,StockMovement,ActivityLog} from "../models/index.js";
import {protect,allow} from "../middleware/auth.js";
const r=Router();r.use(protect);
r.get("/",async(req,res,next)=>{try{const {q,category,stock}=req.query;const filter={};if(q)filter.$or=[{name:new RegExp(q,"i")},{sku:new RegExp(q,"i")}];if(category)filter.category=category;if(stock==="low")filter.$expr={ $lte:["$stock","$reorderLevel"]};res.json(await Product.find(filter).sort({updatedAt:-1}))}catch(e){next(e)}});
r.post("/",allow("admin","inventory_manager"),async(req,res,next)=>{try{const p=await Product.create(req.body);await ActivityLog.create({actor:req.user.email,action:"product.created",details:{sku:p.sku}});res.status(201).json(p)}catch(e){next(e)}});
r.patch("/:id",allow("admin","inventory_manager"),async(req,res,next)=>{try{const p=await Product.findByIdAndUpdate(req.params.id,req.body,{new:true,runValidators:true});if(!p)return res.status(404).json({message:"Product not found"});res.json(p)}catch(e){next(e)}});
r.delete("/:id",allow("admin"),async(req,res,next)=>{try{const p=await Product.findByIdAndDelete(req.params.id);if(!p)return res.status(404).json({message:"Product not found"});res.json({message:"Product deleted"})}catch(e){next(e)}});
export default r;
