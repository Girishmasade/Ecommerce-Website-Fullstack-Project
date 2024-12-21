import mongoose from "mongoose";
import {DB_NAME} from '../../constant.js'

const connectDB = async() => {
  try {
    const DatabaseConnection = await mongoose.connect(`${process.env.MONGODB_URI}/${DB_NAME}`)
    console.log(`Database connected successfully: ${DatabaseConnection.connection.host}`);
    
  } catch (error) {
    console.log(`Database is not connected:${error}`);
    process.exit(1)
  }
}

export default connectDB