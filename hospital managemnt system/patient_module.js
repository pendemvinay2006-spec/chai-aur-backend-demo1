import mongoose from "mongoose";
const Schema=mongoose.model('patient',new mongoose.Schema({bloodgroup:{
    type:String,
    required:true,
},
age:{
    type:Number,
    required:true,
},
gender:{
    type:String,
    enum:["M","F","Other"],
    required:true,
},
admittedIn:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"Hospital",
    required:true,
}},{timestamps:true}))
export const Patient=mongoose.model("Patient",Schema)


export const Patient=mongoose.model("Patient",Schema)