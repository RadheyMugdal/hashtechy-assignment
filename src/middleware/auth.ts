import type { NextFunction, Request, Response } from "express";
import { ServerError, type ApiResponse, type AuthRequest, type JWTPayload } from "../types/index.js";
import jwt from 'jsonwebtoken'

export const authenticate=(req:AuthRequest,res:Response,next:NextFunction)=>{
    try {
        const token=req.headers.authorization?.split(' ')[1]
        if(!token){
            const response:ApiResponse={
                success:false,
                error:"No token provided"
            }
            res.status(401).json(response)
            return
        }
        const payload=jwt.verify(token,process.env.JWT_SECRET!) as JWTPayload
        if(!payload.user){
           return next(new ServerError(401,"Unauthorized user"))
        }
        req.user={
            id:payload.user.id,
            email:payload.user.email,
            name:payload.user.name
        }
        next()
    } catch (error) {
        next(new ServerError(401,"Invalid or expired token"))
    }
}

