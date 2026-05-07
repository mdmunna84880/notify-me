import dotenv from 'dotenv';
dotenv.config();
import { connectToDB } from './config/db.js';
import app from './app.js';

const PORT = process.env.PORT || 5000;

connectToDB(process.env.MONGO_URI);

const server = app.listen(PORT, ()=>{
    console.log(`Server is running on port ${PORT}`);
});