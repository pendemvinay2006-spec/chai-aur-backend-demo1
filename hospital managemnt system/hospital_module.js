import mongoose from "mongoose";
const Schema=mongoose.model('hospital',new mongoose.Schema({
    name:{
        type:String,
        required:true,},
    addressLine1:{
        type:String,
        required:true,},
    addressLine2:{
        type:String,
        required:true,},
    city:{
        type:String,
        required:true,},
    pincode:{
        type:Number,
        required:true,},
    specialization:[{
        type:String,
        required:true,
    }],
},{timestamps:true}))
export const Hospital=mongoose.model("Hospital",Schema)