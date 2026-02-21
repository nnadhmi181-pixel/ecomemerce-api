import express from 'express'
import ENV from './config/index.js'
import { logger } from './middleware/logger.js'
import { errorHandler } from './middleware/errorHandler.js'
import productsRouter from './routes/products.js'


const app = express()

// middleware
app.use(express.json())
app.use(logger)

app.get('/', (req,res) => {
    return res.status(200).json({message : "E-commerce API"})
})

app.use('/products', productsRouter)


// Error Handler middleware
app.use(errorHandler)
app.listen(ENV.port, () => {
    console.log(`server is running on http://localhost:${ENV.port}`);
})