import { User } from "../models/user.model.js";
import { apiError } from "../utils/apiError.js";
import { apiResponse } from "../utils/apiResponse.js";
import { asyncHandeler } from "../utils/asyncHandeler.js";

const addToCart = asyncHandeler(async(req,res) => {
    const {productId,quantity = 1} = req.body;
    const newItem = {
        product : productId,
        quantity : quantity
    }
    const user = await User.findByIdAndUpdate(
        req.user?._id,
        {
            $push : {
                cart : newItem
            }
        },
        {
            new : true
        }
    )
    if(!user) throw new apiError(500,"error in cart addition")
    return res.status(200).json(
        new apiResponse(200,user,"cart updated")
    )
})

const updateProductQuantity = asyncHandeler(async(req,res) => {
    const {productId,quantity = 1} = req.body;
    const user = await User.findOneAndUpdate(
        {
            _id : req.user?._id,
            "cart.product" : productId
        },
        {
            $set: { "cart.$.quantity": quantity }
        },
        {
            new : true
        }
    )
    if(!user) throw new apiError(500,"error in quantity updation in cart")
    return res.status(200).json(
        new apiResponse(200,user,"quantity updated in cart")
    )
})

const removeFromCart = asyncHandeler(async(req,res) => {
    const {productId} = req.body;
    const user = await User.findByIdAndUpdate(
        req.user?._id,
        {
            $pull : {
                cart : {
                    product : productId
                }
            }
        },
        {
            new : true
        }
    )
    if(!user) throw new apiError(500,"error in product deletion in cart")
    return res.status(200).json(
        new apiResponse(200,user,"product removed from cart")
    )
})

const emptyCart = asyncHandeler(async(req,res) => {
    const user = await User.findByIdAndUpdate(
        req.user?._id,
        {
            $set : { cart : [] }
        },
        {
            new : true
        }
    )
    return res.status(200).json(
        new apiResponse(200,user,"cart emptied")
    )
})

export {
    addToCart,
    updateProductQuantity,
    removeFromCart,
    emptyCart
}