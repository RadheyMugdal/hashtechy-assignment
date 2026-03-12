import mongoose, { type InferSchemaType } from 'mongoose'
const BlogModel=new mongoose.Schema({
    title:{
        type:String,
        required:true
    },
    content:{
        type:String,
        required:true
    },
    tags:{
        type:[String]
    },
    user:{
        type:mongoose.Schema.ObjectId,
        ref:"User"
    }

},{
    timestamps:true
})


type BlogModel=InferSchemaType<typeof BlogModel>

const Blog=mongoose.model<BlogModel>('Blog',BlogModel)

export default Blog
