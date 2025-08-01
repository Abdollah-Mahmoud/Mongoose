import userController from "./modules/user/user.controller.js";
import authController from "./modules/auth/auth.controller.js";
import noteController from "./modules/note/note.controller.js";

import connectDB from "./DB/connection.db.js";
import express from "express";

const bootstrap = async () => {
  const app = express();
  const port = 3000;
  // DB
  await connectDB();
  // CONVERT BUFFER DATA
  app.use(express.json());
  // APP-ROUTING
  app.get("/", (req, res) => res.json({ message: "welcome to app" }));
  app.use("/auth", authController);
  app.use("/user", userController);
  app.use("/note", noteController);

  app.all("{/*dummy}", (req, res) =>
    res.status(404).json({ message: "not found" })
  );
  app.listen(port, () => console.log(`App running on ======= ${port}`));
};

export default bootstrap;
