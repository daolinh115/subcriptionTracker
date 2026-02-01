import express from 'express'
import {PORT} from './configs/env.js'
import authRouter from './routes/auth.routes.js'
import subRouter from './routes/subsription.routes.js'
import userRouter from './routes/user.routes.js'


const app = express()

app.get('/', (req, res)=>{
    res.send('Welcome to the Subscription Tracker API')
})

app.listen(PORT,()=>{
    console.log(`Subscription Tracker API is running on http://localhost:${PORT}`)
})


export default app