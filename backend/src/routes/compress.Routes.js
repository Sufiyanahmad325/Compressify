import express from "express";
import { upload } from "../middleware/multer.js";
import { compressImage } from "../controllers/compress.controller.js";

const router = express.Router();

router.post("/compress", upload.single("image"), compressImage);

export default router;