import mongoose from "mongoose";
import paginate from "mongoose-paginate-v2"

const productSchema = mongoose.Schema({
    name : {
        type: String,
        required: true,
        trim: true,
    },
    description: {
        type: String,
        trim: true,
    },
    category: {
        type: String,
        required: true,
        trim: true,
    },
    gender : {
        type : String,
        enum : ["men","women"],
        required : true,
        trim : true
    }, 
    price: {
        type: Number,
        required: true,
    },
    stockCount: {
        type: Number,
        required: true,
    },
    image: { 
        type: String, 
        required: true, 
        trim: true 
    },
    status : {
        type : String,
        enum : ["active","inactive"],
        default : "active"
    }
},
{
    timestamps : true
}
)

productSchema.plugin(paginate)

export const Product = mongoose.model("products",productSchema)