import {Router} from "express";
import {Sale,Product} from "../models/index.js";
import {protect} from "../middleware/auth.js";
const r=Router();r.use(protect);
r.get("/",async(req,res,next)=>{try{res.json(await Sale.find().sort({soldAt:-1}).limit(200))}catch(e){next(e)}});
r.get("/summary",async(req,res,next)=>{try{const sales=await Sale.find();const revenue=sales.reduce((s,x)=>s+x.total,0);const units=sales.reduce((s,x)=>s+x.quantity,0);const top=await Sale.aggregate([{$group:{_id:"$productName",units:{$sum:"$quantity"},revenue:{$sum:"$total"}}},{$sort:{revenue:-1}},{$limit:5}]);res.json({revenue,units,orders:sales.length,topProducts:top})}catch(e){next(e)}});
export default r;
