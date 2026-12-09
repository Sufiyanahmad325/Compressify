import sharp from "sharp";
import fs from "fs/promises";
import { asyncHandler } from "../utils/asyncHandler.js";
import Compression from "../models/compression.model.js";



const ALLOWED_FORMATS = ["jpeg", "png", "webp"];

export const compressImage = asyncHandler(async (req, res) => {
    const image = req.file;

    try {
        // 1. Check uploaded file
        if (!image) {
            return res.status(400).json({
                success: false,
                message: "Please upload an image."
            });
        }

        // 2. Get and validate user's target size in KB
        const { targetSize } = req.body;
        const targetKB = Number(targetSize);

        if (!Number.isFinite(targetKB) || targetKB <= 0) {
            return res.status(400).json({
                success: false,
                message: "Please enter a valid target size in KB."
            });
        }

        const targetBytes = Math.floor(targetKB * 1024);

        // 3. Read image metadata and validate format
        const metadata = await sharp(image.path).metadata();

        if (
            !ALLOWED_FORMATS.includes(metadata.format) ||
            !metadata.width ||
            !metadata.height
        ) {
            return res.status(400).json({
                success: false,
                message: "Only valid JPG, PNG, and WebP images are allowed."
            });
        }

        let quality = 80;
        let width = metadata.width;
        let height = metadata.height;
        let buffer;

        // 4. First reduce WebP quality to reach target size
        while (quality >= 20) {
            buffer = await sharp(image.path)
                .rotate()
                .webp({ quality })
                .toBuffer();

            if (buffer.length <= targetBytes) {
                break;
            }

            quality -= 10;
        }

        // 5. If still larger than target size, reduce dimensions
        while (buffer.length > targetBytes && width > 150 && height > 150) {
            width = Math.max(150, Math.round(width * 0.85));
            height = Math.max(150, Math.round(height * 0.85));

            buffer = await sharp(image.path)
                .rotate()
                .resize({
                    width,
                    height,
                    fit: "inside",
                    withoutEnlargement: true
                })
                .webp({ quality: 20 })
                .toBuffer();
        }

        const compressedSize = buffer.length;
        const targetAchieved = compressedSize <= targetBytes;

        // 6. Save compression record to MongoDB
        await Compression.create({
            originalSize: image.size,
            compressedSize,
            format: metadata.format,
            targetSize: targetKB,
            status: "success"
        });

        // 7. Set response headers and send compressed image
        res.set({
            "Content-Type": "image/webp",
            "Content-Disposition": 'attachment; filename="compressed.webp"',
            "Access-Control-Expose-Headers":
                "X-Original-Size, X-Compressed-Size, X-Target-Size, X-Target-Achieved",
            "X-Original-Size": String(image.size),
            "X-Compressed-Size": String(compressedSize),
            "X-Target-Size": String(targetBytes),
            "X-Target-Achieved": String(targetAchieved)
        });

        return res.send(buffer);

    } finally {
        // 8. Always delete temporary uploaded file
        if (image?.path) {
            await fs.unlink(image.path).catch(() => { });
        }
    }
});
