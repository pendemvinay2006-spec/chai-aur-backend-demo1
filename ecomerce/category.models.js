import mongoose from "mongoose";
const catSchema=mongoose.model("category",new mongoose.Schema({
    name:{
        type:String,
        required:true,
        unique:true,
        lowercase:true,
    },
  
    
timestamps:true}))
const Category=mongoose.model("Category",catSchema)