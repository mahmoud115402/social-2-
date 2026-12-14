import type { Response ,Request, NextFunction} from "express";


export const successResponse =(fn:Function)=>{
    return async(req:Request, res:Response, next :NextFunction)=>{
   const {message= "done",status= 200 ,data= undefined, meta= undefined }= await fn(req,res,next)
   if(res.headersSent)return
   return res.status(status).json({message,data,meta})
    }
}