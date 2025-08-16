import expresse from "express";
import { getAll, deleteBooks, create } from "./bookController.js";

const router = expresse.Router();

router.get("/books",getAll);
router.delete("/delete-books/:id", deleteBooks);
router.post("/create", create)

export default router;