import {Router} from "express";
import {Product,StockMovement,ActivityLog} from "../models/index.js";
import {protect,allow} from "../middleware/auth.js";
const r=Router();r.use(protect);
r.get("/",async(req,res,next)=>{try{const products=await Product.find().sort({name:1});res.json(products.map(p=>({...p.toObject(),stockStatus:p.stock===0?"Out of stock":p.stock<=p.reorderLevel?"Low stock":"In stock"})))}catch(e){next(e)}});
r.get("/movements",async(req,res,next)=>{try{res.json(await StockMovement.find().sort({createdAt:-1}).limit(100))}catch(e){next(e)}});
r.patch("/:id",allow("admin","inventory_manager"),async(req,res,next)=>{try{const {quantity,reason="Manual adjustment"}=req.body;if(!Number.isInteger(quantity)||quantity<0)return res.status(400).json({message:"Quantity must be a non-negative integer"});const p=await Product.findById(req.params.id);if(!p)return res.status(404).json({message:"Product not found"});const change=quantity-p.stock;p.stock=quantity;await p.save();await StockMovement.create({product:p._id,sku:p.sku,change,reason,performedBy:req.user.email});await ActivityLog.create({actor:req.user.email,action:"inventory.updated",details:{sku:p.sku,quantity}});res.json(p)}catch(e){next(e)}});
export default r;
