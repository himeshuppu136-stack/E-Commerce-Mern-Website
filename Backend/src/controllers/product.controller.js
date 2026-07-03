import { Product } from "../models/products.model.js";
import { apiError } from "../utils/apiError.js";
import { apiResponse } from "../utils/apiResponse.js";
import { asyncHandeler } from "../utils/asyncHandeler.js";
import { uploadCloundinary } from "../utils/cloudinary.js";

const addProduct = asyncHandeler(async(req,res) => {
    const {name,description,category,gender,price,stockCount,status} = req.body;
    if([name,description,category,price,stockCount,status].some((field) => field.trim()==="")) throw new apiError(400,"enter all feilds")
    const imagePath = req.file?.path
    if(!imagePath) throw new apiError(400,"image missing")
    const image = await uploadCloundinary(imagePath)
    const product = await Product.create({
        name : name,
        description : description,
        category : category,
        gender : gender,
        price : price,
        stockCount : stockCount,
        image : image.url,
        status : status
    })
    const createdProduct = await Product.findById(product._id)
    if(!createdProduct) throw new apiError(500,"error in product creation")
    return res.status(200).json(
        new apiResponse(200,createdProduct,"Product created")
    )
})

const removeProduct = asyncHandeler(async(req,res) => {
    const {productId} = req.body;
    const product = await Product.findByIdAndUpdate(
        productId,
        {
            $set : {status : "inactive"}
        },
        {
            new : true
        }
    )
    if(!product) throw new apiError(500,"error in product inactivation")
    return res.status(200).json(
        new apiResponse(200,product,"Product inactivated")
    )
})

const updateProductDetails = asyncHandeler(async(req,res) => {
    const {name,description,category,gender,price,stockCount,status,productId} = req.body;
    if([name,description,category,price,stockCount,status].some((field) => field.trim()==="")) throw new apiError(400,"enter all feilds")
    const product = await Product.findByIdAndUpdate(
        productId,
        {
            $set : {
                name : name,
                description : description,
                category : category,
                gender : gender,
                price : price,
                stockCount : stockCount,
                status : status
            }
        },
        {
            new : true
        }
    )
    if(!product) throw new apiError(500,"error in product detail updation")
    return res.status(200).json(
        new apiResponse(200,product,"product details updated")
    )
})

const changeImage = asyncHandeler(async(req,res) => {
    const {productId} = req.body
    const imagePath = req.file?.path
    if(!imagePath) throw new apiError(400,"please give an image")
    const image = await uploadCloundinary(imagePath);
    const product = await Product.findByIdAndUpdate(
        productId,
        {
            $set : {image : image.url}
        },
        {
            new : true
        }
    )
    if(!product) throw new apiError(500,"error in image updation");
    return res.status(200).json(
        new apiResponse(200,product,"image updated")
    )
})

const getProduct = asyncHandeler(async(req,res) => {
    const page = parseInt(req.params.page) || 1;
    const gender = req.params.gender || "men";
    const options = {
        page : page,
        limit : 10,
        sort : { createdAt : -1 }
    }
    const products = await Product.paginate({ gender : gender, status : "active" }, options);
    return res.status(200).json(
        new apiResponse(200,products,"Products fetched")
    )
})

export {
    addProduct,
    removeProduct,
    updateProductDetails,
    changeImage,
    getProduct
}