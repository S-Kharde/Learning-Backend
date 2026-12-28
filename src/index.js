//old syntax
//require('dontenv').config({path :" ./env"})

import 'dotenv/config';
import express from 'express'
import connectDB from "./db/index.js";

// dotenv.config({ path: '.env' });

connectDB()















/*
import express from "express"
const app = express()
// this is a iffy function , the ";" in the start beacause some time the last statement not having 
; (async () => {
    try {   
        await mongoose.connect(`${process.env.MONGODB_URI}/{DB_NAME}`)
        application.on("error",(error)=>{
            console.log("Application is not able to talk to database ",error);
            throw error;
        })
 
        application.listen(process.env.PORT, ()=>{
            console.log(`app is listening on port ${process.env.PORT}`)
        })
    }catch (error){
        console.error("ERROR: ",error)
        throw error
    }
})()

// this is a approach to connect the DB in index file itself

*/







