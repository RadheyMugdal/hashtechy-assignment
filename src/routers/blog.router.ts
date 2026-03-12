import {Router} from 'express'
import { authenticate } from '../middleware/auth.js'
import { createBlogPost, deleteBlogPostById, getBlogPostById, updateBlogPostById } from '../controllers/blog.controller.js'
import z from 'zod'
import validate from '../middleware/validate.js'
const blogRouter=Router()

blogRouter.use(authenticate)



const createBlogPostSchema=z.object({
    body:z.object({
        title:z.string(),
        content:z.string(),
        tags:z.array(z.string())
    })
})

blogRouter.post('/create', validate(createBlogPostSchema),createBlogPost)

const getBlogPostByIdSchema=z.object({
    param:z.object({
        id:z.string()
    })
})
blogRouter.get('/:id',validate(getBlogPostByIdSchema),getBlogPostById)

const deleteBlogPostByIdSchema=z.object({
    param:z.object({
        id:z.string()
    })
})

blogRouter.delete('/delete/:id',validate(deleteBlogPostByIdSchema),deleteBlogPostById)

const updateBlogPostByIdSchema=z.object({
    param:z.object({
        id:z.string
    }),
    body:z.object({
        title:z.string().optional(),
        content:z.string().optional(),
        tags:z.array(z.string()).optional()
    })
})

blogRouter.post('/update/:id',validate(updateBlogPostByIdSchema),updateBlogPostById)

const getBlogPostsSchema=z.object({
    query:z.object({
        page:z.number().optional().default(0)   ,
        limit:z.number().optional().default(10)
    })
})

blogRouter.get('',validate(getBlogPostsSchema),)

export default blogRouter