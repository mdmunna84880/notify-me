import mongoose from 'mongoose';

export const connectToDB = async (url)=>{
    try{
        const result = await mongoose.connect(url);
        console.log(`Connected to MongoDB: ${result.connection.host}`);
    }catch(err){
        console.log(err);
    }
}