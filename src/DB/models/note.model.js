import { Schema, model } from "mongoose";

const noteSchema = new Schema(
  {
    title: {
      type: String,
      required: true,
      validate: {
        validator: (val) => val !== val.toUpperCase(),
        message: "Title must not be entirely uppercase",
      },
    },
    content: { type: String, required: true },
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
  },
  { timestamps: true }
);

const NoteModel = model("Note", noteSchema);
export default NoteModel;
