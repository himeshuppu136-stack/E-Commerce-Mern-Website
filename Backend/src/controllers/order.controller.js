import { Order } from "../models/orders.model.js";
import { apiError } from "../utils/apiError.js";
import { apiResponse } from "../utils/apiResponse.js";
import { asyncHandeler } from "../utils/asyncHandeler.js";

const placeOrder = asyncHandeler(async(req,res) => {
    const {productId,price,quantity = 1}  = req.body;
    const newItem = {
        product : productId,
        quantity : quantity,
        price : price*quantity,
        orderTime : Date.now()
    }
    const order = await Order.findOneAndUpdate(
        {
            user : req.user?._id
        },
        {
            $push : {
                item : newItem
            }
        },
        {
            new : true,
            upsert : true
        }
    )
    if(!order) throw new apiError(500,"error in ordering item")
    return res.status(200).json(
        new apiResponse(200,order,"item ordered")
    )
})
const cancelOrder = asyncHandeler(async(req,res) => {
    const {productId} = req.body;
    const order = await Order.findOneAndUpdate(
        {
            user : req.user?._id
        },
        {
            $pull : {
                item : {
                    product : productId
                }
            }
        },
        {
            new : true
        }
    )
    if(!order) throw new apiError(500,"error in product deletion in orders")
    return res.status(200).json(
        new apiResponse(200,order,"product removed from orders")
    )
})

export { 
    placeOrder,
    cancelOrder
}