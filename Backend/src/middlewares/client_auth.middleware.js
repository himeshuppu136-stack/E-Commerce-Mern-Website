import { User } from "../models/user.model.js";
import { apiError } from "../utils/apiError.js";
import { asyncHandeler } from "../utils/asyncHandeler.js";
import jwt from "jsonwebtoken"

const verifyClientJWT = asyncHandeler(async(req,res,next) => {
    const token = req.cookies?.accessToken;
    if(!token) throw new apiError(401,"Unauthorized error")
    const decodedtoken = jwt.verify(token,process.env.ACCESS_TOKEN_SECRET)
    const user = await User.findById(decodedtoken._id).select("-password -refreshToken")
    if(!user){
        throw new apiError(401,"Unauthorized error")
    }
    req.user = user;
    next();
})

export {verifyClientJWT}