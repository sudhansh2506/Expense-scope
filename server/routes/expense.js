import express from "express";
import { createExpense, getExpenses, updateExpense, deleteExpense, getSummary } from "../Controllers/expenseControllers.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

// All routes are protected
router.use(authMiddleware);

router.post("/", createExpense);
router.get("/", getExpenses);
router.get("/summary", getSummary);
router.put("/:id", updateExpense);
router.delete("/:id", deleteExpense);

export default router;
