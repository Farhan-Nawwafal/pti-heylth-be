import { Router } from "express";
import { verifyToken } from "../middleware/authMiddleware.js";
import {
  getAllJournalController,
  addJournalController,
  updateJournalController,
  deleteJournalController,
} from "../controllers/journalController.js";
import validateMiddleware from "../middleware/validateMiddleware.js";
import { addJournalSchema } from "../validations/journalTrackerValidation.js";

const router = Router();

router.use(verifyToken);
router.get("/", getAllJournalController);
router.post("/", validateMiddleware(addJournalSchema), addJournalController);
router.put("/:id", updateJournalController);
router.delete('/:id', deleteJournalController);
export default router;
