import { catchAsyncError } from "../middlewares/catchAsyncError.js";
import ErrorHandler from "../middlewares/erroeMiddlewares.js";
import { User } from "../models/userModel.js";
import bcrypt from "bcrypt";
import {v2 as cloudinary} from "cloudinary";

export const getAllUsers = catchAsyncError(async(req, res, next)=>{
    const users = await User.find({accountVarified: true});
    res.status(200).json({
        success: true,
        users,
    });
});

export const registerNewAdmin = catchAsyncError(async(req, res, next)=>{
    if(!req.files || Object.keys(req.files).length === 0){
        return next(new ErrorHandler("Admin avatar is required.", 400));
    }
    const { name, email, password } = req.body || {};
    if(!name || !email || !password){
        return next(new ErrorHandler("Please fill all the fields.", 400));
    }
    const isRegister = await User.findOne({email, accountVarified: true});
    if(isRegister){
        return next(new ErrorHandler("User already Register.", 400));
    }
    if(password.length < 8 || password.length > 16){
        return next(new ErrorHandler("Password must be between 8 and 16 characters.", 400));
    }
    const {avatar} = req.files;
    const allowedFormats = ["image/png", "image/jpeg", "image/webp"];
    if(!allowedFormats.includes(avatar.mimetype)){
        return next(new ErrorHandler("File format not supported.", 400));
    }

    const hashPassword = await bcrypt.hash(password, 10);
    const cloudinaryResponse = await cloudinary.uploader.upload(
        avatar.tempFilePath, {
            folder: "LIBRARY_MANAGEMENT_SYSTEM_ADMIN_AVATARS"
        }
    );
    if(!cloudinaryResponse || cloudinaryResponse.error){
        console.error("Cloudinary error", cloudinaryResponse.error || "Unknown cloudinary error.");
        return next(new ErrorHandler("Failed to upload avatar image to cloudinary.", 500));
    }
    const admin = await User.create({
        name,
        email,
        password: hashPassword,
        role: "Admin",
        accountVarified: true,
        avatar: {
            public_id: cloudinaryResponse.public_id,
            url: cloudinaryResponse.secure_url,
        }
    });
    res.status(201).json({
        success: true,
        message: "Admin registered successfully.",
        admin,
    });
});