
import connectData from "./db/connect.js";
import connectDB from "./Models/auth.model.js";
import dotenv from "dotenv";
import Productjson from "./products.json" assert { type: "json" };
dotenv.config();


const start=async()=>{
    try{
        await connectData("mongodb://localhost:27017/narsimha");
        await connectDB.deleteMany();
        
        connectDB.create(Productjson);
        console.log("success");
    }
    catch(error){
        console.log(error);
    }
}

start();
