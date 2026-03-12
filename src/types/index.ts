import type { Request } from 'express'
import type {JwtPayload} from 'jsonwebtoken'


export interface ApiResponse <T=any>{
    success:boolean,
    message?:string,
    data?:T,
    error?:string
}

export interface JWTPayload extends JwtPayload{
    user?:{
        email:string,
        name:string,
        id:string
    }
}

export class ServerError extends Error{
    statusCode:number
    constructor(statusCode:number,message:string){
        super(message)
        this.statusCode=statusCode
    }
}


export interface AuthRequest extends Request{
    user?:{
        id:string,
        email:string,
        name:string
    }
}