import mongoose from "mongoose";
import { DB_URI, NODE_ENV } from "../configs/env.js";

if(!DB_URI){
    throw new Error('Please define the MONGODB_URI environment inside env.local')
}

const connectToDatabase = async()=> {
    try{
        await mongoose.connect(DB_URI)
        console.log(`Connected to database in ${NODE_ENV} mode `)
    }catch(error){
        console.log('Error connecting to Database:', error)
        process.exit(1)
    }
    
}

export default connectToDatabase