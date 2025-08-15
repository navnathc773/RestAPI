import mongoose from "mongoose";

try{
    await mongoose.connect("mongodb://localhost:27017/narsimha");
    mongoose.set("debug",true);
}
catch(error){
    console.error(error);
    process.exit();
}


const productSchema=new mongoose.Schema({
    name:{
        type:String,
        required:true,
    },
    price:{
        type:Number,
        required:[true,"price must be provided"]
    },
    featured:{
        type:Boolean,
        default:false,
    },
    rating:{
        type:Number,
        default:4.9,
    },
    createdAt:{
        type:Date,
        default:Date.now(),
    },
    company:{
        type:String,
        enum:{
            values:["apple","samsung","dell","mi"],
            message:`{VALUE} is not supported`,
        }
    }

})

    const users=mongoose.model('krishna',productSchema);

    console.log("schema created successfully");

    // await users.create({name:"thapa",price:30,featured:true,rating:9.1,company:"apple"});

    // await mongoose.connection.close();

    export default users;



