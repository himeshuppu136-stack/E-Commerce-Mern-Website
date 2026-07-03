import mongoose from "mongoose";

const orderSchema = mongoose.Schema({
    user : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "users"
    },
    item : [
        {
           product : {
                type : mongoose.Schema.Types.ObjectId,
                ref : "products"
           },
           quantity: {
                type : Number,
                required : true,
                default : 1
           },
           price: {
                type : Number,
                required : true
           },
           orderTime : {
                type: Date,
                default: Date.now
            }
        }
    ],
    
})

export const Order = mongoose.model("orders",orderSchema)