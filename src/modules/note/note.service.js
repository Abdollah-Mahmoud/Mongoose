import NoteModel from "../../DB/models/note.model.js";
import UserModel from "../../DB/models/User.model.js";

// 1
export const createNote = async (req, res) => {
  try {
    const note = new NoteModel({
      ...req.body,
      userId: req.userId,
    });
    await note.save();
    res.status(201).json({ message: "Note created", note });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// 2
export const updateNote = async (req, res) => {
  const note = await NoteModel.findById(req.params.id);
  if (!note) return res.json({ message: "Note not found" });
  if (note.userId.toString() !== req.userId)
    return res.json({ message: "You are not the owner" });

  const updatedNote = await NoteModel.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json({ message: "updated", note: updatedNote });
};

// 3
export const replaceNote = async (req, res) => {
  const existingNote = await NoteModel.findById(req.params.id);
  if (!existingNote) return res.json({ message: "Note not found" });
  if (existingNote.userId.toString() !== req.userId)
    return res.json({ message: "You are not the owner" });

  const replaced = await NoteModel.findOneAndReplace(
    { _id: req.params.id },
    { ...req.body },
    { new: true }
  );
  res.json(replaced);
};

// 4
export const updateAllTitles = async (req, res) => {
  const { title } = req.body;
  const updated = await NoteModel.updateMany({ userId: req.userId }, { title });
  if (updated.modifiedCount === 0)
    return res.json({ message: "No note found" });

  res.json({ message: "All notes updated" });
};

// 5
export const deleteNote = async (req, res) => {
  const note = await NoteModel.findById(req.params.id);
  if (!note) return res.json({ message: "Note not found" });
  if (note.userId.toString() !== req.userId)
    return res.json({ message: "You are not the owner" });

  await NoteModel.findByIdAndDelete(req.params.id);
  res.json({ message: "deleted", note });
};

// 6
export const getUserNotes = async (req, res) => {
  const { page = 1, limit = 5 } = req.query;

  const notes = await NoteModel.find({ userId: req.userId })
    .sort({ createdAt: -1 })
    .skip((page - 1) * limit)
    .limit(Number(limit));

  res.json(notes);
};

// 7
export const getNoteById = async (req, res) => {
  const note = await NoteModel.findById(req.params.id);
  if (!note) return res.json({ message: "Note not found" });
  if (note.userId.toString() !== req.userId)
    return res.json({ message: "You are not the owner" });
  res.json(note);
};

// 8
export const getNoteByContent = async (req, res) => {
  const { content } = req.query;
  const note = await NoteModel.findOne({ content, userId: req.userId });
  if (!note) return res.json({ message: "No matching note" });
  res.json(note);
};

// 9
export const getNotesWithUser = async (req, res) => {
  const notes = await NoteModel.find({ userId: req.userId })
    .select("title userId createdAt")
    .populate("userId", "email");
  res.json(notes);
};

// 10
export const aggregateNotes = async (req, res) => {
  const { title } = req.query;

  const pipeline = [
    { $match: { userId: req.userId } },
    {
      $lookup: {
        from: "users",
        localField: "userId",
        foreignField: "_id",
        as: "user",
      },
    },
    { $unwind: "$user" },
    {
      $project: {
        title: 1,
        content: 1,
        createdAt: 1,
        "user.name": 1,
        "user.email": 1,
      },
    },
  ];

  if (title) {
    pipeline.unshift({
      $match: {
        userId: req.userId,
        title: { $regex: title, $options: "i" },
      },
    });
  }

  const notes = await NoteModel.aggregate(pipeline);
  res.json(notes);
};

// 11
export const deleteAllNotes = async (req, res) => {
  const deleted = await NoteModel.deleteMany({ userId: req.userId });
  res.json({ message: `Deleted ${deleted.deletedCount} notes` });
};
