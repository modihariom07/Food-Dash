import mongoose from "mongoose"

async function connectDB()
{
        try{
                await mongoose.connect(process.env.MONGODB_URI)
                console.log("connected to DB")
        }
        catch(error){
                   console.error("Database Connect error",error)
        }
}

export {connectDB}