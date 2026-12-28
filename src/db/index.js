import mongoose from "mongoose"
import { DB_NAME } from "../constants.js";


//this was added because the netorks in indai fail dns lookups some times thats why we use our own dns lookup library
import dns from "node:dns";
dns.setServers(["1.1.1.1", "8.8.8.8"]);



const connectDB = async() => {
    try{
        const connectionInstance = await mongoose.connect(`${process.env.MONGODB_URI}/${DB_NAME}`)
        console.log(`\n MongoDB connected !! DB HOST ${connectionInstance.connection.host}`)
    } catch (error){

        console.log("MONGODB CONNECTION FAILED", error);
        process.exit(1)

        //here we could have either used process.exit(1) or throw error to exitt he process
    }
}



export default connectDB;