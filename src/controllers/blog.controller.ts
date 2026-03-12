import Blog from "../models/blog.model.js"
import { type ApiResponse, type AuthRequest } from "../types/index.js"
import { type NextFunction, type Response } from 'express'


export const createBlogPost = async     (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
        const { title, content, tags } = req.body
        const blog =await Blog.create({
            title,
            content,
            tags,
            user: req.user?.id!
        })
        const response: ApiResponse = {
            success: true,
            message: "Blog created Successfully",
            data: blog
        }
        return res.status(200).json(response)
    } catch (error) {
        next(error)
    }
}

export const getBlogPostById=async (req:AuthRequest,res:Response,next:NextFunction)=>{
    try {
        const {id}= req.params
        const blog=await Blog.findById(id)
        
        if(!blog){
            const response:ApiResponse={
                success:false,
                error:"Blog with given id not found"
            }
            return res.status(404).json(response)
        }
        const response:ApiResponse={
            success:true,
            data:blog
        }
        return res.status(200).json(response)
        
    } catch (error) {
        next(error)
    }
}


export const deleteBlogPostById=async (req:AuthRequest,res:Response,next:NextFunction)=>{
    try {
        const {id}= req.params
        const blog=await Blog.findById(id)
        
        if(!blog){
            const response:ApiResponse={
                success:false,
                error:"Blog with given id not found"
            }
            return res.status(404).json(response)
        }
        if(!blog.user || blog.user.toString() !== req.user?.id){
            const response:ApiResponse={
                success:false,
                error:"Only Author of blog can delete"
            }
            return res.status(404).json(response)
        }
        await blog.deleteOne()
        const response:ApiResponse={
            success:true,
                message:"Blog deleted successfully"
        }
        return res.status(200).json(response)
        
    } catch (error) {
        next(error)
    }
}

export const updateBlogPostById=async (req:AuthRequest,res:Response,next:NextFunction)=>{
    try {
        const {id}= req.params
        const blog=await Blog.findById(id)
        
        if(!blog){
            const response:ApiResponse={
                success:false,
                error:"Blog with given id not found"
            }
            return res.status(404).json(response)
        }
         if(!blog.user || blog.user.toString() !== req.user?.id){
            const response:ApiResponse={
                success:false,
                error:"Only Author of blog can update"
            }
            return res.status(404).json(response)
        }
        blog.set(req.body)
        const updatedBlog=await blog.save()
        const response:ApiResponse={
            success:true,
            message:"Blog updated successfully",
            data:updatedBlog
        }
        return res.status(200).json(response)
        
    } catch (error) {
        next(error)
    }
}



export const getBlogPosts=async (req:AuthRequest,res:Response,next:NextFunction)=>{
    try {
        const page=parseInt(req.params.page as string,10) || 0
        const limit=parseInt(req.params.limit as string,10) || 10

        const blog=await Blog.find().limit(limit).skip(page*limit)

        const response:ApiResponse={
            success:true,
            data:blog
        }
        return res.status(200).json(response)
        
       
    } catch (error) {
        next(error)
    }
}

