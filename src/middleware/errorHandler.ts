import type { NextFunction, Request, Response } from "express";
import { ServerError, type ApiResponse } from "../types/index.js";
import {ZodError} from 'zod'

export const errorHandler=(error:Error,req:Request,res:Response,next:NextFunction)=>{
    if(error instanceof ServerError){
        const response:ApiResponse={
            success:false,
            error:error.message
        }
        return res.status(error.statusCode).json(response)
    }else if (error instanceof ZodError){
        const response:ApiResponse={
            success:false,
            error:"Validation failed",
            data:error.cause
        }
        return res.status(404).json(response)
    }
      const response: ApiResponse = {
    success: false,
    error: "Internal server error"
  };

  return res.status(500).json(response);
}