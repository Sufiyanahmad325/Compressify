import cookieParser from "cookie-parser";
import express from "express";
import cors from "cors";
import compressRoutes from "./src/routes/compress.Routes.js";
import contactRoutes from "./src/routes/contact.routes..js";

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));
app.use(cookieParser());
app.use(cors({
    origin: "https://compressor-gold.vercel.app",
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
    credentials: true
}));

app.get("/", (req, res) => {
    res.send("Hello sir");
});

app.use("/api", compressRoutes);
app.use("/api", contactRoutes);

// Global error handler
app.use((err, req, res, next) => {
    const statusCode = err.statusCode || 500;
    res.status(statusCode).json({
        success: false,
        message: err.message || "Internal Server Error"
    });
});

export default app;