import mongoose from "mongoose";
const Schema=mongoose.model('doctor',new mongoose.Schema({
    name:{
        type:String,
        required:true,},
        salary:{
        type:Number,
        required:true,},
        qualification:{
        type:String,
        required:true,},
        experience:{
        type:Number,
        required:true,},
        worksIn:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Hospital",
        required:true,},
},{timestamps:true}))
export const Doctor=mongoose.model("Doctor",Schema)