import mongoose from "mongoose";


async function connectDB()
{
    try
    {
        await mongoose.connect(process.env.atlasURL);
        console.log('MongoDb connected successfully..✅');
    }
    catch(error)
    {
        console.log("MongoDB connection failure..");
    }
}

export default connectDB;