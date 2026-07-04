import mongoose from"mongoose";
const orderitemsSchema=mongoose.model("order",new mongoose.Schema({
    product:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Product",
    },
    quantity:{
        type:Number,
        required:true,
    },
}))
const orderSchema=mongoose.model("order",new mongoose.Schema({
    Orderprice:{
        type:Number,
        required:true,
    },
    Customer:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
    },
    orderItems:[orderitemSchema],
    adress:{
        type:String,
        required:true,
    },
    status:{
        type:String,
        enum:["pending","shipped","delivered"],
        default:"pending",
    },
    
    
},{timestamps:true}))
export const Order=mongoose.model("Order",orderSchema)