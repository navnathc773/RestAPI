import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

    const connectDB=()=>{
        return  mongoose.connect("mongodb://localhost:27017/narsimha");
   } 

   export default connectDB;
    // mongoose.set("debug",true);

