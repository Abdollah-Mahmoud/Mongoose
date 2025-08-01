import { Router } from "express";
import * as noteService from "./note.service.js";
import authMiddleware from "../../middleware/auth.middleware.js";

const router = Router();

router.post("/", authMiddleware, noteService.createNote);
router.patch("/noted/:id", authMiddleware, noteService.updateNote);
router.put("/replace/noted/:id", authMiddleware, noteService.replaceNote);
router.patch("/all", authMiddleware, noteService.updateAllTitles);
router.delete("/noted/:id", authMiddleware, noteService.deleteNote);
router.get("/", authMiddleware, noteService.getUserNotes);
router.get("/:id", authMiddleware, noteService.getNoteById); 
router.get("/note-by-content", authMiddleware, noteService.getNoteByContent); 
router.get("/note-with-user", authMiddleware, noteService.getNotesWithUser); 
router.get("/aggregate", authMiddleware, noteService.aggregateNotes); 
router.delete("/", authMiddleware, noteService.deleteAllNotes); 


export default router;
