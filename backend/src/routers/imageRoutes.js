
import express from "express";
import { upload } from "../middleware/uploadMiddleware.js";

const router = express.Router();

router.post("/upload", upload.single("image"), (req, res) => {

    if (!req.file) {
        return res.status(400).json({
            success: false,
            message: "Please upload an image"
        });
    }

    res.status(200).json({
        success: true,
        message: "Image uploaded successfully",
        file: req.file
    });

});

export default router;
