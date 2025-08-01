import { Schema, model, mongoose } from "mongoose";
const userSchema = new Schema({
  name: { type: String, required: true },
  email: { type: String, unique: true, required: true },
  password: { type: String, required: true },
  phone: { type: String, required: true },
  age: {
    type: Number,
    min: [18, "Age must be at least 18"],
    max: [60, "Age must be at most 60"],
  },
});

const UserModel = mongoose.models.User || model("User", userSchema);

export default UserModel;
