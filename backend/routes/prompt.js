import {Router} from "express";
import {protect,allow} from "../middleware/auth.js";
import {Product,Sale,ActivityLog} from "../models/index.js";
const r=Router();r.use(protect);
r.post("/",async(req,res,next)=>{try{
 const prompt=String(req.body.prompt||"").trim();if(!prompt)return res.status(400).json({message:"Enter a prompt"});
 const lower=prompt.toLowerCase();let result;
 if(/low stock|below \d+|stock under/.test(lower)){const limit=Number(lower.match(/\d+/)?.[0]||10);result=await Product.find({stock:{$lt:limit}});return res.json({type:"table",message:`Found ${result.length} products below ${limit} units.`,data:result})}
 if(/inventory value|stock value/.test(lower)){const items=await Product.find();const value=items.reduce((s,p)=>s+p.price*p.stock,0);return res.json({type:"metric",message:"Total inventory value calculated from current product stock.",data:{inventoryValue:value,products:items.length}})}
 if(/top \d+ selling|top selling/.test(lower)){const limit=Number(lower.match(/top (\d+)/)?.[1]||5);result=await Sale.aggregate([{$group:{_id:"$productName",units:{$sum:"$quantity"},revenue:{$sum:"$total"}}},{$sort:{units:-1}},{$limit:limit}]);return res.json({type:"table",message:`Top ${limit} products by units sold.`,data:result})}
 const add=lower.match(/add (?:a )?(.+?) with sku ([a-z0-9_-]+),? price ([\d.]+) and stock (\d+)/i);
 if(add){if(!["admin","inventory_manager"].includes(req.user.role))return res.status(403).json({message:"Your role cannot add products"});const draft={name:add[1],sku:add[2].toUpperCase(),price:Number(add[3]),stock:Number(add[4]),category:"General"};return res.json({type:"confirmation",message:"Review this product and confirm creation in the Products page.",data:draft})}
 const upd=lower.match(/update the stock of product ([a-z0-9_-]+) to (\d+)/i);
 if(upd){if(!["admin","inventory_manager"].includes(req.user.role))return res.status(403).json({message:"Your role cannot update inventory"});const p=await Product.findOne({sku:upd[1].toUpperCase()});if(!p)return res.status(404).json({message:"SKU not found"});return res.json({type:"confirmation",message:"Stock change requires confirmation. Use Inventory to apply it.",data:{id:p._id,sku:p.sku,current:p.stock,requested:Number(upd[2])}})}
 if(/sales|revenue/.test(lower)){const sales=await Sale.find();return res.json({type:"metric",message:"Sales summary.",data:{orders:sales.length,revenue:sales.reduce((s,x)=>s+x.total,0)}})}
 res.json({type:"help",message:"I can query low stock, inventory value, sales totals and top-selling products. Product creation and stock changes are prepared for review, not silently executed.",data:null});
 }catch(e){next(e)}});
export default r;
