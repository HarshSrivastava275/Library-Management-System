import { catchAsyncError } from "./catchAsyncError.js";
import ErrorHandler from "./erroeMiddlewares.js";
import jwt from "jsonwebtoken";
import {User} from "../models/userModel.js"

export const isAuthenticated = catchAsyncError(async(req, res, next)=>{
    const { token } = req.cookies;
    if(!token){
        return next(new ErrorHandler("User is not authenticated.", 400));
    }

    const decode = jwt.verify(token, process.env.JWT_SECRET_KEY);
    console.log(decode);
    req.user = await User.findById(decode.id);
    next();
});

export const isAuthorized = (...roles)=>{
    return(req, res, next)=>{
        if(!roles.includes(req.user.role)){
            return next(new ErrorHandler(`User with this role ${req.user.role} not allowed to access this resource.`, 400));
        }
        next();
    };
};