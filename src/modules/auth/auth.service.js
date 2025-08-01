import UserModel from "../../DB/models/User.model.js";
import NoteModel from "../../DB/models/note.model.js";

export const signup = async (req, res, next) => {
  try {
    const user = new UserModel(req.body);
    await user.save();
    return res.json({ message: "Done", user });
  } catch (error) {
    return res.status(500).json({
      message: "server error",
      error,
      info: error.message,
      stack: error.stack,
    });
  }
};

export const createNote = async (req, res) => {
  try {
    const note = new NoteModel(req.body);
    await note.save();
    return res.status(201).json({ message: "Done", note });
  } catch (error) {
    return res.status(500).json({
      message: "server error",
      error,
      info: error.message,
      stack: error.stack,
    });
  }
};
