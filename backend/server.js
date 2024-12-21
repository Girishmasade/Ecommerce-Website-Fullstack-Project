import dotenv from 'dotenv';
import connectDB from './src/database/db.js';
import { app } from './app.js';
import connectCloudinary from './src/config/cloudinary.js';

dotenv.config({
  path: './.env'
});

connectDB()
connectCloudinary()
  .then(() => {
    const port = process.env.PORT || 4000;
    app.listen(port, () => {
      console.log(`Server is listening on port: ${port}`);
    });
  })
  .catch((err) => {
    console.log(`MongoDB connection error: ${err}`);
    process.exit(1);
  });
