import type { NextFunction, Request, Response } from "express"
import type { ApiResponse } from "../types/index.js"
import User from "../models/user.model.js"
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'

export const signUpUser=async (req:Request,res:Response,next:NextFunction)=>{
    try {
        const {name,email,password}=req.body
    const existingUser=await User.findOne({email})
    if(existingUser){
        const response:ApiResponse={
            success:false,
            error:"User with given email already exists"
        }
        return res.status(404).json(response)
    }
    const hashedPassword=await bcrypt.hash(password,process.env.BCRYPT_SECRET_KEY!)
    const  user=await User.create({
        name,
        email,
        password:hashedPassword
    })
    const response:ApiResponse={
        success:true,
        message:"User created successfully"
    }
    return res.status(200).json(response)
    } catch (error) {
        next(error)
    }
}

export const loginUser=async (req:Request,res:Response,next:NextFunction)=>{
    try {
        const {email,password}=req.body
    const existingUser=await User.findOne({email})
    if(!existingUser){
        const response:ApiResponse={
            success:false,
            error:"User with given email doesn't exists"
        }
        return res.status(404).json(response)
    }
    const hashedPassword=await bcrypt.compare(password,existingUser.password)
    if(!hashedPassword){
        const response:ApiResponse={
            success:false,
            error:"Invalid password"
        }
        return res.status(404).json(response)
    }
    const token=await jwt.sign({
        name:existingUser.name,
        email:existingUser.email
    },process.env.JWT_SECRET!)
   
    const response:ApiResponse={
        success:true,
        message:"User Logged in successfully",
        data:{
            token
        }
    }
    return res.status(200).json(response)
    } catch (error) {
        next(error)
    }
}