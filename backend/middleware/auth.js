import jwt from "jsonwebtoken";
import {Agent} from "../models/index.js";
export function protect(req,res,next){
 const token=(req.headers.authorization||"").replace(/^Bearer\s+/,"");
 if(!token)return res.status(401).json({message:"Authentication required"});
 try{req.user=jwt.verify(token,process.env.JWT_SECRET||"dev-secret-change-me");next()}catch{return res.status(401).json({message:"Invalid or expired token"})}
}
export const allow=(...roles)=>(req,res,next)=>roles.includes(req.user?.role)?next():res.status(403).json({message:"Your role cannot perform this action"});
export async function agentAuth(req,res,next){
 try{const key=req.headers["x-api-key"];const agent=await Agent.findOne({apiKey:key,active:true});if(!agent)return res.status(401).json({message:"Invalid agent credentials"});req.agent=agent;next()}catch(e){next(e)}
}
export const agentAllow=(permission)=>(req,res,next)=>req.agent.permissions.includes(permission)?next():res.status(403).json({message:"Agent permission denied"});
