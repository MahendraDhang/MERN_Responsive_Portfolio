
const express = require("express");
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const crypto = require("crypto");

const Contact = require("../models/Contact");

const router = express.Router();

const uploadDir = path.join(__dirname, "..", "uploads");

if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
}

// Allowed file types
const allowedTypes = {
    ".pdf": ["application/pdf"],
    ".doc": ["application/msword"],
    ".docx": [
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
    ],
    ".jpg": ["image/jpeg"],
    ".jpeg": ["image/jpeg"],
    ".png": ["image/png"]
};

// Multer storage configuration
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, uploadDir);
    },

    filename: (req, file, cb) => {
        const ext = path.extname(file.originalname).toLowerCase();
        const filename = `${Date.now()}-${crypto.randomUUID()}${ext}`;
        cb(null, filename);
    }
});

// File validation
const fileFilter = (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    const validMimes = allowedTypes[ext];

    if (!validMimes || !validMimes.includes(file.mimetype)) {
        return cb(
            new Error("Only PDF, DOC, DOCX, JPG and PNG files are allowed.")
        );
    }

    cb(null, true);
};

const upload = multer({
    storage,
    fileFilter,
    limits: {
        fileSize: 5 * 1024 * 1024
    }
});

// POST: Save contact message
router.post("/", (req, res, next) => {
    upload.single("attachment")(req, res, (err) => {
        if (err) {
            const message =
                err.code === "LIMIT_FILE_SIZE"
                    ? "File size must not exceed 5 MB."
                    : err.message;

            return res.status(400).json({
                success: false,
                message
            });
        }

        next();
    });
}, async (req, res) => {
    try {
        const { name, email, subject, message } = req.body;

        if (
            !name?.trim() ||
            !email?.trim() ||
            !subject?.trim() ||
            !message?.trim()
        ) {
            if (req.file) fs.unlinkSync(req.file.path);

            return res.status(400).json({
                success: false,
                message: "All contact fields are required."
            });
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email.trim())) {
            if (req.file) fs.unlinkSync(req.file.path);

            return res.status(400).json({
                success: false,
                message: "Please enter a valid email address."
            });
        }

        if (
            name.length > 100 ||
            email.length > 150 ||
            subject.length > 200 ||
            message.length > 5000
        ) {
            if (req.file) fs.unlinkSync(req.file.path);

            return res.status(400).json({
                success: false,
                message: "One or more fields exceed the allowed length."
            });
        }

        const attachment = req.file
            ? {
                originalName: path.basename(req.file.originalname),
                filename: req.file.filename,
                mimetype: req.file.mimetype,
                size: req.file.size
            }
            : undefined;

        const newContact = await Contact.create({
            name: name.trim(),
            email: email.trim(),
            subject: subject.trim(),
            message: message.trim(),
            attachment
        });

        return res.status(201).json({
            success: true,
            message: "Your message has been submitted successfully!",
            contactId: newContact._id,
            attachment: attachment
                ? {
                    originalName: attachment.originalName,
                    size: attachment.size
                }
                : null
        });

    } catch (error) {
        if (req.file && fs.existsSync(req.file.path)) {
            fs.unlinkSync(req.file.path);
        }

        console.error("Contact submission error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to submit your message. Please try again."
        });
    }
});

module.exports = router;
