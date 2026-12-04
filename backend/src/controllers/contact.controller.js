import Contact from "../models/contact.models.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const contact = asyncHandler(async (req, res) => {
    const { name, email, subject, message } = req.body;

    if ([name, email, subject, message].some(field => !field?.trim())) {
        return res.status(400).json({
            success: false,
            message: "All fields are required"
        })
    }

    const user = await Contact.create({
        name,
        email,
        subject,
        message
    });
    
    console.log(user)

    if (!user) {
        return res.status(500).json({
            success: false,
            message: "Failed to save contact information"
        })
    }

    return res.status(201).json({
        success: true,
        message: "Contact information saved successfully"
    })


})
