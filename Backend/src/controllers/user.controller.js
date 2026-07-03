import { User } from "../models/user.model.js";
import { apiError } from "../utils/apiError.js";
import { apiResponse } from "../utils/apiResponse.js";
import { asyncHandeler } from "../utils/asyncHandeler.js";

const generateTokens = async(userId) => {
    const user = await User.findById(userId);
    const accessToken = await user.generateAccessToken();
    const refreshToken = await user.generateRefreshToken();
    user.refreshToken = refreshToken;

    await user.save({validateBeforeSave : false});

    return {accessToken,refreshToken}
}

const registerUser = asyncHandeler(async(req,res)=>{
    const {username,email,password,phoneno} = req.body;
    if([username,email,password,phoneno].some((feild) => feild?.trim()=="")){
        throw new apiError(400,"All feilds required")
    }
    const userexists = await User.findOne({
        $or : [{username},{email}]
    })
    if(userexists) throw new apiError(400,"User already exists")
    const user = await User.create({
        email : email,
        password : password,
        username : username,
        phoneno : phoneno,
    })
    
    const createdUser = await User.findById(user._id).select(
        "-password -refreshToken"
    )
    if(!createdUser) throw new apiError(500,"error in user registration")
    return res.status(200).json(
        new apiResponse(200,createdUser,"user created")
    )
})

const login = asyncHandeler(async(req,res)=>{
    const {email,password} = req.body;
    if(!(email.trim())||!(password.trim())) throw new apiError(400,"enter all feilds");
    const user = await User.findOne({
        email: email
    })
    if(!user) throw new apiError(404,"user not found, please register")
    const passwordCheck = await user.isPasswordCorrect(password);
    if(!passwordCheck) throw new apiError(400,"password incorrect")
    const {accessToken} = await generateTokens(user._id)
    const loggedinUser = await User.findById(user._id).select("-password -refreshToken");
    return res.cookie("accessToken",accessToken,{
        httpOnly: true,
        secure: true
    })
    .status(200)
    .json(
        new apiResponse(200,loggedinUser,"User loged in")
    )
})

const logOut = asyncHandeler(async(req,res) => {
    const user = await User.findByIdAndUpdate(
        req.user?._id,
        {
            $unset : {
                refreshToken: 1
            }
        },
        {
            new: true
        }
    ).select("-password -refreshToken")
    return res.clearCookie("accessToken")
    .status(200)
    .json(
        new apiResponse(200,user,"User logged out")
    )
})

const setAddress = asyncHandeler(async(req,res) => {
    const {address} = req.body;
    const user = await User.findByIdAndUpdate(
        req.user?._id,
        {
            $set : {
                address : address
            }
        },
        {
            new : true
        }
    )
    if(!user) throw new apiError(500,"error while setting address")
    return res.status(200).json(
        new apiResponse(200,{},"address set")
    )
})

const setPhoneNumber = asyncHandeler(async(req,res) => {
    const {phoneno} = req.body;
    const user = await User.findByIdAndUpdate(
        req.user?._id,
        {
            $set : {
                phoneno : phoneno
            }
        },
        {
            new : true
        }
    )
    if(!user) throw new apiError(500,"error while setting phone no")
    return res.status(200).json(
        new apiResponse(200,{},"phone no set")
    )
})

const changePassword = asyncHandeler(async(req,res) => {
    const {oldPassword,newPassword} = req.body;
    if(oldPassword==newPassword) throw new apiError(400,"please enter a new password")
    const user = await User.findById(req.user?._id)
    const verifyPassword = await user.isPasswordCorrect(oldPassword)
    if(!verifyPassword) throw new apiError(400,"password incorrect")
    user.password = newPassword;
    await user.save({validateBeforeSave : false})
    return res.status(200).json(
        new apiResponse(200,user,"password changed")
    )
})

const getUser = asyncHandeler(async(req,res) => {
    const user = await User.findById(req.user?._id)
    if(!user) throw new apiError(500,"Unable to fetch user")
    return res.status(200).json(
        new apiResponse(200,user,"User fetched")
    )
})

export {
    registerUser,
    login,
    logOut,
    setAddress,
    setPhoneNumber,
    changePassword,
    getUser
}