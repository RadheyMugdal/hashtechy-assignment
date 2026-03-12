import mongoose, { type InferSchemaType, Schema } from 'mongoose'

const UserModel=new Schema({
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    password:{
        type:String,
        required:true
    }
},{
    timestamps:true
})

type UserModel=InferSchemaType<typeof UserModel>
const User= mongoose.model<UserModel>('User',UserModel)

export default User