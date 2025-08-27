import mongoose from "mongoose";
export const connectDB = () =>{
    mongoose.connect(process.env.MONGO_URI ,{
        dbName: "mern_stack_library_management_system"
    }).then(()=>{
        console.log('Database connected successfully');
    }).catch((err)=>{
        console.log("Error",err);
    });
};