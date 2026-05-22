import express from 'express'
import {PORT} from './configs/env.js'
import authRouter from './routes/auth.routes.js'
import subRouter from './routes/subscription.routes.js'
import userRouter from './routes/user.routes.js'
import connectToDatabase from './database/mongoose.js'


const app = express()

// this means that you can get /api/v1/auth/sign-up
app.use('/api/v1/auth', authRouter)
app.use('/api/v1/users', userRouter)
app.use('/api/v1/subscription', subRouter)

app.get('/', (req, res)=>{
    res.send('Welcome to the')
})

app.listen(PORT,async()=>{
    console.log(`Subscription Tracker API is running on http://localhost:${PORT}`);
    await connectToDatabase();
})


export default app