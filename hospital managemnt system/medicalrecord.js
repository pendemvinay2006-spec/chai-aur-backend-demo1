import mongoose from "mongoose";
const Schema=mongoose.model('medicalrecord',new mongoose.Schema({},{timestamps:true}))
export const MedicalRecord=mongoose.model("MedicalRecord",Schema)