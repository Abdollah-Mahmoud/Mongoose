import mongoose from "mongoose";
const connectDB = async () => {
  try {
    const uri =
      "mongodb+srv://abdollah:abdollah19@cluster0.nj6sg3h.mongodb.net/task8";
    const result = await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 5000,
    });
    console.log(result.models);
    console.log("DB connected");
  } catch (error) {
    console.log("failed to connect to DB", error);
  }
};
export default connectDB;
