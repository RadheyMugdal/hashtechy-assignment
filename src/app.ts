import express, { type Request, type Response } from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import swaggerUi from 'swagger-ui-express'
import YAML from 'yamljs'
import path from 'path'

import { errorHandler } from './middleware/errorHandler.js'
import type { ApiResponse } from './types/index.js'
import authRouter from './routers/user.route.js'
import blogRouter from './routers/blog.router.js'

dotenv.config()

const app = express()

app.use(express.json())
app.use(
  cors({
    credentials: true,
    origin: '*', 
  })
)

const swaggerPath = path.join(process.cwd(), 'config', 'swagger.yml')
const swaggerSpec = YAML.load(swaggerPath)

app.get('/health', (_req: Request, res: Response) => {
  const response:ApiResponse={
    success:true,
    message:"Api server is running"
  }
  res.status(200).json(response)
})

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec))

app.use(errorHandler)
app.use("/auth",authRouter)
app.use("/blog",blogRouter)


const PORT = process.env.PORT || 3000
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
  console.log(`Swagger docs available at http://localhost:${PORT}/api-docs`)
})