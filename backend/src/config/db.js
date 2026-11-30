import {connect} from "mongoose"
import { DB_NAME } from "../constants.js"

const connectDB = async()=>{
   try {
     const mongooseInstance = await connect(`${process.env.MONGODB_URI}/${DB_NAME}`);
     if(!mongooseInstance){
        console.log("Error Connecting to database");
     }
     console.log(mongooseInstance.connections[0]?._connectionString)
   } catch (error) {
    console.log("Error while connecting to mongoDB",error)
    process.exit(1);
   }
}

export default connectDB;