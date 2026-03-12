import type { NextFunction, Request, Response } from "express";
import type { ZodTypeAny } from "zod";

export default function validate(schema:ZodTypeAny){
    return (req:Request,res:Response,next:NextFunction)=>{
        try {
            schema.parse(req.body)
            next()
        } catch (error) {
            next(error)
        }
    }
}